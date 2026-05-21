// Upscaling logic: try the AI image edit endpoint first (with an "upscale & enhance details" instruction), fall back to high-quality Lanczos resampling.

import openai, { IMAGE_MODEL } from "../configs/openai.config.js";
import { resampleUpscale, getImageMetadata } from "./sharp.util.js";

/**
 * AI-powered upscale by 2x or 4x.
 *
 * @param {Buffer} imageBuffer
 * @param {2 | 4} factor
 * @returns {Promise<{ buffer: Buffer, method: "ai" | "resample" }>}
 */
export const upscaleImage = async (imageBuffer, factor = 2) => {
  if (![2, 4].includes(factor)) {
    throw new Error("Upscale factor must be 2 or 4.");
  }

  const meta = await getImageMetadata(imageBuffer);
  const targetWidth = meta.width * factor;
  const targetHeight = meta.height * factor;

  // OpenAI's image API caps at 1536px on the long edge — only attempt AI upscale if the result fits within that limit.
  const fitsAi = targetWidth <= 1536 && targetHeight <= 1536;

  if (fitsAi) {
    try {
      const file = new File([imageBuffer], "source.png", { type: "image/png" });

      const response = await openai.images.edit({
        model: IMAGE_MODEL,
        image: file,
        prompt:
          "Upscale this image to a higher resolution. Enhance fine details, sharpness, and texture while preserving the original composition, colors, and subject exactly.",
        size: `${targetWidth}x${targetHeight}`,
        response_format: "b64_json",
      });

      const b64 = response.data[0].b64_json;
      return {
        buffer: Buffer.from(b64, "base64"),
        method: "ai",
      };
    } catch (error) {
      console.warn(
        "⚠️ AI upscale failed, falling back to resample:",
        error.message,
      );
    }
  }

  // Fallback: high-quality Lanczos resampling
  const buffer = await resampleUpscale(imageBuffer, factor);
  return { buffer, method: "resample" };
};
