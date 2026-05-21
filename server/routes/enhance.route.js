import express from "express";
import { enhance } from "../controllers/enhance.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", enhance);

export default router;
