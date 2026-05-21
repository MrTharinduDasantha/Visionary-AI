// Multer configured with memory storage so files never touch local disk — buffers are streamed directly to Cloudinary or to the OpenAI API.

import multer from "multer";

// Keep files in RAM as Buffers
const storage = multer.memoryStorage();

// Accept only common image types
const fileFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG, and WEBP images are allowed"), false);
  }
};

// 10 MB per file — large enough for high-res reference images / inpaint masks
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB
  },
});

export default upload;
