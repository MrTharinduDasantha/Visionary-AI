// Buffer-based uploads to Cloudinary (works with multer memory storage).

import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

/**
 * Upload a single buffer to Cloudinary.
 *
 * @param {Buffer} buffer        - File buffer (from multer)
 * @param {string} folder        - Cloudinary folder (e.g. "visionary/profiles")
 * @param {object} options       - Additional Cloudinary options
 * @returns {Promise<object>}    - Cloudinary response (secure_url, public_id, ...)
 */
export const uploadBufferToCloudinary = (buffer, folder, options = {}) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        ...options,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });
};

/**
 * Upload an image given a URL or base64 data string.
 * Useful for storing images returned by the OpenAI API.
 */
export const uploadFromUrlOrBase64 = async (source, folder, options = {}) => {
  return cloudinary.uploader.upload(source, {
    folder,
    resource_type: "image",
    ...options,
  });
};

/**
 * Delete an asset by its Cloudinary public_id.
 */
export const deleteFromCloudinary = async (publicId) => {
  if (!publicId) return null;
  return cloudinary.uploader.destroy(publicId);
};
