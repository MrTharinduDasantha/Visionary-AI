// Thin wrappers around the multer instance so routes can pick the right shape (single profile photo, reference image, mask, etc.) without re-importing multer.

import upload from "../configs/multer.config.js";

// Single file uploads — pass the field name
export const uploadSingle = (fieldName) => upload.single(fieldName);

// Multiple file uploads — e.g. inpainting needs the source image + mask
export const uploadFields = (fields) => upload.fields(fields);

// Pre-built helpers for common cases
export const uploadProfilePhoto = upload.single("profilePhoto");
export const uploadReferenceImage = upload.single("referenceImage");
export const uploadInpaintAssets = upload.fields([
  { name: "image", maxCount: 1 },
  { name: "mask", maxCount: 1 },
]);
export const uploadLogo = upload.single("logo");

export default upload;
