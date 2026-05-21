import express from "express";
import { createEdit } from "../controllers/edit.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import creditCheck from "../middlewares/creditCheck.middleware.js";
import { uploadInpaintAssets } from "../middlewares/upload.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", uploadInpaintAssets, creditCheck("edit"), createEdit);

export default router;
