// Sharp helpers for format conversion (JPG ↔ PNG) and resampling-based fallback upscaling.

import sharp from "sharp";

/**
 * Convert an image buffer to JPG.
 */
export const toJpg = async (buffer, quality = 92) => {
  return sharp(buffer).jpeg({ quality, mozjpeg: true }).toBuffer();
};

/**
 * Convert an image buffer to PNG.
 */
export const toPng = async (buffer, compressionLevel = 8) => {
  return sharp(buffer).png({ compressionLevel }).toBuffer();
};

/**
 * Resampling-based upscale (used as a fallback if the AI upscale model fails).
 * factor must be 2 or 4.
 */
export const resampleUpscale = async (buffer, factor = 2) => {
  if (![2, 4].includes(factor)) {
    throw new Error("Upscale factor must be 2 or 4.");
  }

  const meta = await sharp(buffer).metadata();
  return sharp(buffer)
    .resize({
      width: meta.width * factor,
      height: meta.height * factor,
      kernel: sharp.kernel.lanczos3, // high-quality resampling
    })
    .toBuffer();
};

/**
 * Read width/height/format from a buffer.
 */
export const getImageMetadata = async (buffer) => {
  return sharp(buffer).metadata();
};
