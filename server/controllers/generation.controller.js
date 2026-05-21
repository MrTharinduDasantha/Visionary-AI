// Text-to-image generation flow:
//   1. creditCheck middleware confirms balance
//   2. Create Generation record (status: processing)
//   3. Atomically deduct credits
//   4. Call OpenAI → upload each image to Cloudinary → create Image records
//   5. On error: refund credits, mark generation failed

import Generation from "../models/generation.model.js";
import Image from "../models/image.model.js";
import AiConfig from "../models/aiConfig.model.js";

import { generateImage, enhancePrompt } from "../utils/openai.util.js";
import { uploadFromUrlOrBase64 } from "../utils/cloudinary.util.js";
import { generateCustomId } from "../utils/generationId.util.js";
import { deductCredits, refundCredits } from "../utils/credit.util.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// Map aspect ratio name → OpenAI size string + dimension metadata
const ASPECT_RATIOS = {
  square: { size: "1024x1024", width: 1024, height: 1024 },
  portrait: { size: "1024x1536", width: 1024, height: 1536 },
  landscape: { size: "1536x1024", width: 1536, height: 1024 },
};

// ────────────────────────────────────────────────────────────
// POST /api/generation
// body: { prompt, aspectRatio, count, enhance }
// ────────────────────────────────────────────────────────────
export const createGeneration = async (req, res, next) => {
  let generation = null;
  let creditsCharged = 0;

  try {
    const {
      prompt: rawPrompt,
      aspectRatio = "square",
      count = 1,
      enhance = false,
    } = req.body;

    if (!rawPrompt || rawPrompt.trim().length === 0) {
      return errorResponse(res, 400, "Prompt is required.");
    }
    if (!ASPECT_RATIOS[aspectRatio]) {
      return errorResponse(res, 400, "Invalid aspect ratio.");
    }

    const dims = ASPECT_RATIOS[aspectRatio];
    const n = Math.max(1, Math.min(4, Number(count) || 1));

    // Load AI config (singleton) for default model
    const aiConfig = await AiConfig.getSingleton();
    const model = aiConfig.defaultImageModel;

    // 1. Optionally enhance the prompt with gpt-5.5
    let promptUsed = rawPrompt.trim();
    let promptEnhanced = "";
    if (enhance) {
      try {
        promptEnhanced = await enhancePrompt(rawPrompt);
        promptUsed = promptEnhanced;
      } catch (err) {
        console.warn(
          "Prompt enhancement failed — falling back to raw prompt:",
          err.message,
        );
      }
    }

    // 2. Create the Generation record
    generation = await Generation.create({
      user: req.user._id,
      generationId: generateCustomId("VAI"),
      type: "text-to-image",
      promptOriginal: rawPrompt.trim(),
      promptEnhanced,
      enhanced: Boolean(promptEnhanced),
      model,
      dimensions: { width: dims.width, height: dims.height, aspectRatio },
      count: n,
      cost: req.creditCost, // set by creditCheck middleware
      status: "processing",
    });

    // 3. Deduct credits atomically
    await deductCredits(
      req.user._id,
      req.creditCost,
      `Image generation (${n} × ${aspectRatio})`,
      { generationId: generation.generationId },
    );
    creditsCharged = req.creditCost;

    // 4. Call OpenAI
    const b64Images = await generateImage({
      prompt: promptUsed,
      size: dims.size,
      n,
      quality: aiConfig.defaultQuality,
    });

    // 5. Upload each image to Cloudinary and create Image records
    const imageDocs = [];
    for (const b64 of b64Images) {
      const dataUri = `data:image/png;base64,${b64}`;
      const uploaded = await uploadFromUrlOrBase64(
        dataUri,
        "visionary/generations",
      );

      const imgDoc = await Image.create({
        user: req.user._id,
        generation: generation._id,
        prompt: promptUsed,
        type: "text-to-image",
        model,
        dimensions: {
          width: dims.width,
          height: dims.height,
          aspectRatio,
        },
        cloudinary: {
          url: uploaded.secure_url,
          publicId: uploaded.public_id,
        },
        cost: req.unitCost, // per-image cost from creditCheck middleware
      });
      imageDocs.push(imgDoc);
    }

    // 6. Mark the generation as completed
    generation.images = imageDocs.map((i) => i._id);
    generation.status = "completed";
    await generation.save();

    return successResponse(res, 201, "Images generated successfully.", {
      generation,
      images: imageDocs,
    });
  } catch (err) {
    // Refund + mark generation failed
    console.error("Generation error:", err);

    if (generation) {
      generation.status = "failed";
      generation.error = err.message;
      await generation.save();
    }
    if (creditsCharged > 0) {
      try {
        await refundCredits(
          req.user._id,
          creditsCharged,
          "Refund for failed generation",
          { generationId: generation?.generationId },
        );
      } catch (refundErr) {
        console.error("Refund failed:", refundErr);
      }
    }

    return errorResponse(
      res,
      500,
      "Image generation failed. Your credits have been refunded.",
    );
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/generation/:id — fetch a single generation (must own it)
// ────────────────────────────────────────────────────────────
export const getGeneration = async (req, res, next) => {
  try {
    const gen = await Generation.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate("images");

    if (!gen) return errorResponse(res, 404, "Generation not found.");
    return successResponse(res, 200, "Generation fetched.", {
      generation: gen,
    });
  } catch (err) {
    next(err);
  }
};
