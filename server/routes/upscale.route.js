import express from "express";
import { createUpscale } from "../controllers/upscale.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import creditCheck from "../middlewares/creditCheck.middleware.js";
import { uploadReferenceImage } from "../middlewares/upload.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", uploadReferenceImage, creditCheck("upscale"), createUpscale);

export default router;
