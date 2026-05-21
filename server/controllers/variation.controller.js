// Generate stylistic variations of an existing image OR an uploaded photo.

import axios from "axios";
import Generation from "../models/generation.model.js";
import Image from "../models/image.model.js";
import AiConfig from "../models/aiConfig.model.js";

import { generateVariations } from "../utils/openai.util.js";
import { uploadFromUrlOrBase64 } from "../utils/cloudinary.util.js";
import { generateCustomId } from "../utils/generationId.util.js";
import { deductCredits, refundCredits } from "../utils/credit.util.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// POST /api/variation
// Two modes:
//   A) JSON body { sourceImageId, count }      — use an existing Image
//   B) multipart with referenceImage + count   — use an uploaded photo
// ────────────────────────────────────────────────────────────
export const createVariation = async (req, res, next) => {
  let generation = null;
  let creditsCharged = 0;

  try {
    const { sourceImageId, count = 1 } = req.body;
    const n = Math.max(1, Math.min(4, Number(count) || 1));

    // 1. Acquire the source image buffer (from DB image URL or upload)
    let sourceBuffer = null;
    let parentImageId = null;
    let dims = { width: 1024, height: 1024, aspectRatio: "square" };

    if (sourceImageId) {
      const src = await Image.findOne({
        _id: sourceImageId,
        user: req.user._id,
      });
      if (!src) return errorResponse(res, 404, "Source image not found.");

      const response = await axios.get(src.cloudinary.url, {
        responseType: "arraybuffer",
      });
      sourceBuffer = Buffer.from(response.data);
      parentImageId = src._id;
      dims = src.dimensions;
    } else if (req.file) {
      sourceBuffer = req.file.buffer;
    } else {
      return errorResponse(
        res,
        400,
        "Provide either sourceImageId or upload a reference image.",
      );
    }

    const aiConfig = await AiConfig.getSingleton();
    const model = aiConfig.defaultImageModel;

    // 2. Create the Generation record
    generation = await Generation.create({
      user: req.user._id,
      generationId: generateCustomId("VAI"),
      type: "variation",
      promptOriginal: "[image variation]",
      model,
      dimensions: dims,
      count: n,
      cost: req.creditCost,
      status: "processing",
    });

    // 3. Deduct credits
    await deductCredits(
      req.user._id,
      req.creditCost,
      `Image variations (${n})`,
      { generationId: generation.generationId },
    );
    creditsCharged = req.creditCost;

    // 4. Call OpenAI
    const sizeStr = `${dims.width}x${dims.height}`;
    const b64Images = await generateVariations(sourceBuffer, n, sizeStr);

    // 5. Upload + create Image records
    const imageDocs = [];
    for (const b64 of b64Images) {
      const uploaded = await uploadFromUrlOrBase64(
        `data:image/png;base64,${b64}`,
        "visionary/variations",
      );
      const img = await Image.create({
        user: req.user._id,
        generation: generation._id,
        prompt: "[Variation]",
        type: "variation",
        model,
        dimensions: dims,
        cloudinary: {
          url: uploaded.secure_url,
          publicId: uploaded.public_id,
        },
        cost: req.unitCost,
        parentImage: parentImageId,
      });
      imageDocs.push(img);
    }

    // 6. Finalize
    generation.images = imageDocs.map((i) => i._id);
    generation.status = "completed";
    await generation.save();

    return successResponse(res, 201, "Variations generated successfully.", {
      generation,
      images: imageDocs,
    });
  } catch (err) {
    console.error("Variation error:", err);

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
          "Refund for failed variation",
          { generationId: generation?.generationId },
        );
      } catch (refundErr) {
        console.error("Refund failed:", refundErr);
      }
    }

    return errorResponse(
      res,
      500,
      "Failed to generate variations. Your credits have been refunded.",
    );
  }
};
