// Inpainting — modify a masked region of an existing image with a new prompt.

import axios from "axios";
import Generation from "../models/generation.model.js";
import Image from "../models/image.model.js";
import AiConfig from "../models/aiConfig.model.js";

import { inpaintImage } from "../utils/openai.util.js";
import { uploadFromUrlOrBase64 } from "../utils/cloudinary.util.js";
import { generateCustomId } from "../utils/generationId.util.js";
import { deductCredits, refundCredits } from "../utils/credit.util.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// POST /api/edit
// multipart/form-data: { sourceImageId, prompt, mask (file), image? (file) }
//   - If sourceImageId is provided, the source image is fetched from Cloudinary
//   - Otherwise `image` must be uploaded directly
//   - `mask` must always be uploaded (transparent area = region to modify)
// ────────────────────────────────────────────────────────────
export const createEdit = async (req, res, next) => {
  let generation = null;
  let creditsCharged = 0;

  try {
    const { sourceImageId, prompt } = req.body;
    if (!prompt || prompt.trim().length === 0) {
      return errorResponse(res, 400, "Prompt is required for inpainting.");
    }

    const maskFile = req.files?.mask?.[0];
    const imageFile = req.files?.image?.[0];
    if (!maskFile) {
      return errorResponse(res, 400, "Mask image is required.");
    }

    // 1. Acquire source image
    let sourceBuffer;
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
    } else if (imageFile) {
      sourceBuffer = imageFile.buffer;
    } else {
      return errorResponse(
        res,
        400,
        "Provide either sourceImageId or upload an image.",
      );
    }

    const aiConfig = await AiConfig.getSingleton();
    const model = aiConfig.defaultImageModel;

    // 2. Create the Generation record
    generation = await Generation.create({
      user: req.user._id,
      generationId: generateCustomId("VAI"),
      type: "edit",
      promptOriginal: prompt.trim(),
      model,
      dimensions: dims,
      count: 1,
      cost: req.creditCost,
      status: "processing",
    });

    // 3. Deduct credits
    await deductCredits(req.user._id, req.creditCost, "Inpainting edit", {
      generationId: generation.generationId,
    });
    creditsCharged = req.creditCost;

    // 4. Call OpenAI
    const b64 = await inpaintImage({
      imageBuffer: sourceBuffer,
      maskBuffer: maskFile.buffer,
      prompt: prompt.trim(),
      size: `${dims.width}x${dims.height}`,
    });

    // 5. Upload and create Image record
    const uploaded = await uploadFromUrlOrBase64(
      `data:image/png;base64,${b64}`,
      "visionary/edits",
    );

    const img = await Image.create({
      user: req.user._id,
      generation: generation._id,
      prompt: prompt.trim(),
      type: "edit",
      model,
      dimensions: dims,
      cloudinary: { url: uploaded.secure_url, publicId: uploaded.public_id },
      cost: req.unitCost,
      parentImage: parentImageId,
    });

    // 6. Finalize
    generation.images = [img._id];
    generation.status = "completed";
    await generation.save();

    return successResponse(res, 201, "Edit applied successfully.", {
      generation,
      image: img,
    });
  } catch (err) {
    console.error("Edit error:", err);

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
          "Refund for failed edit",
          { generationId: generation?.generationId },
        );
      } catch (refundErr) {
        console.error("Refund failed:", refundErr);
      }
    }

    return errorResponse(
      res,
      500,
      "Edit failed. Your credits have been refunded.",
    );
  }
};
