import express from "express";
import { downloadImage } from "../controllers/download.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/:id", downloadImage);

export default router;
