import express from "express";
import { createVariation } from "../controllers/variation.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import creditCheck from "../middlewares/creditCheck.middleware.js";
import { uploadReferenceImage } from "../middlewares/upload.middleware.js";

const router = express.Router();

router.use(authMiddleware);

// Either send sourceImageId in JSON body OR upload a referenceImage file
router.post(
  "/",
  uploadReferenceImage,
  creditCheck("variation"),
  createVariation,
);

export default router;
