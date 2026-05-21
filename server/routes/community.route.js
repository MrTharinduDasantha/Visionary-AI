import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import {
  publishImage,
  unpublishImage,
  listFeed,
  getPost,
  likePost,
  unlikePost,
} from "../controllers/community.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Soft-auth middleware — attaches req.user if logged in, otherwise continues.
// Used for the public feed so likedByMe can be computed without requiring login.
const softAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.[process.env.COOKIE_NAME];
    if (!token) return next();
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (user && user.isActive) req.user = user;
  } catch (err) {
    // Ignore token errors — public feed should still work
  }
  next();
};

// Public + soft-authenticated reads
router.get("/", softAuth, listFeed);
router.get("/:postId", softAuth, getPost);

// Authenticated actions
router.post("/publish", authMiddleware, publishImage);
router.delete("/unpublish/:imageId", authMiddleware, unpublishImage);
router.post("/:postId/like", authMiddleware, likePost);
router.delete("/:postId/like", authMiddleware, unlikePost);

export default router;
