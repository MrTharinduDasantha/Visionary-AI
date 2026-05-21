// 2x / 4x AI upscaling using OpenAI image edit (with Sharp fallback).

import axios from "axios";
import Generation from "../models/generation.model.js";
import Image from "../models/image.model.js";

import { upscaleImage } from "../utils/upscale.util.js";
import { uploadBufferToCloudinary } from "../utils/cloudinary.util.js";
import { generateCustomId } from "../utils/generationId.util.js";
import { deductCredits, refundCredits } from "../utils/credit.util.js";
import { getImageMetadata } from "../utils/sharp.util.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// POST /api/upscale — body: { sourceImageId, factor }
//                  OR multipart with image file + factor
// ────────────────────────────────────────────────────────────
export const createUpscale = async (req, res, next) => {
  let generation = null;
  let creditsCharged = 0;

  try {
    const factor = Number(req.body.factor) || 2;
    if (![2, 4].includes(factor)) {
      return errorResponse(res, 400, "Upscale factor must be 2 or 4.");
    }

    // 1. Acquire source image
    let sourceBuffer;
    let parentImageId = null;

    if (req.body.sourceImageId) {
      const src = await Image.findOne({
        _id: req.body.sourceImageId,
        user: req.user._id,
      });
      if (!src) return errorResponse(res, 404, "Source image not found.");

      const response = await axios.get(src.cloudinary.url, {
        responseType: "arraybuffer",
      });
      sourceBuffer = Buffer.from(response.data);
      parentImageId = src._id;
    } else if (req.file) {
      sourceBuffer = req.file.buffer;
    } else {
      return errorResponse(
        res,
        400,
        "Provide either sourceImageId or upload an image.",
      );
    }

    // 2. Create Generation record
    generation = await Generation.create({
      user: req.user._id,
      generationId: generateCustomId("VAI"),
      type: "upscale",
      promptOriginal: `[${factor}× upscale]`,
      count: 1,
      cost: req.creditCost,
      status: "processing",
    });

    // 3. Deduct credits
    await deductCredits(req.user._id, req.creditCost, `${factor}× upscale`, {
      generationId: generation.generationId,
    });
    creditsCharged = req.creditCost;

    // 4. Upscale
    const { buffer: upscaledBuffer, method } = await upscaleImage(
      sourceBuffer,
      factor,
    );
    const meta = await getImageMetadata(upscaledBuffer);

    // 5. Upload to Cloudinary
    const uploaded = await uploadBufferToCloudinary(
      upscaledBuffer,
      "visionary/upscales",
    );

    // 6. Create Image record
    const aspectRatio =
      meta.width === meta.height
        ? "square"
        : meta.width > meta.height
          ? "landscape"
          : "portrait";

    const img = await Image.create({
      user: req.user._id,
      generation: generation._id,
      prompt: `[${factor}× upscale via ${method}]`,
      type: "upscale",
      dimensions: { width: meta.width, height: meta.height, aspectRatio },
      cloudinary: { url: uploaded.secure_url, publicId: uploaded.public_id },
      cost: req.unitCost,
      parentImage: parentImageId,
    });

    // 7. Finalize
    generation.images = [img._id];
    generation.dimensions = img.dimensions;
    generation.status = "completed";
    await generation.save();

    return successResponse(
      res,
      201,
      `Image upscaled ${factor}× successfully.`,
      {
        generation,
        image: img,
        method,
      },
    );
  } catch (err) {
    console.error("Upscale error:", err);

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
          "Refund for failed upscale",
          { generationId: generation?.generationId },
        );
      } catch (refundErr) {
        console.error("Refund failed:", refundErr);
      }
    }

    return errorResponse(
      res,
      500,
      "Upscale failed. Your credits have been refunded.",
    );
  }
};
