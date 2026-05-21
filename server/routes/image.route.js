import express from "express";
import {
  listMyImages,
  getImage,
  updateImage,
  deleteImage,
} from "../controllers/image.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", listMyImages);
router.get("/:id", getImage);
router.put("/:id", updateImage);
router.delete("/:id", deleteImage);

export default router;
