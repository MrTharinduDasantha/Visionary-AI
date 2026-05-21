// Admin views every generation/image on the platform and can delete content or disable users from here.

import Image from "../models/image.model.js";
import User from "../models/user.model.js";
import CommunityPost from "../models/communityPost.model.js";
import Like from "../models/like.model.js";
import { deleteFromCloudinary } from "../utils/cloudinary.util.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// GET /api/admin/moderation/images
// Query: search, type, isPublic, userId, page, limit
// ────────────────────────────────────────────────────────────
export const listAllImages = async (req, res, next) => {
  try {
    const { search, type, isPublic, userId, page = 1, limit = 20 } = req.query;

    const filter = {};
    if (type) filter.type = type;
    if (isPublic !== undefined) filter.isPublic = isPublic === "true";
    if (userId) filter.user = userId;
    if (search) {
      filter.prompt = { $regex: search, $options: "i" };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [images, total] = await Promise.all([
      Image.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .populate("user", "name email profilePhoto isActive"),
      Image.countDocuments(filter),
    ]);

    return successResponse(res, 200, "Images fetched.", {
      images,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/admin/moderation/images/:id
// ────────────────────────────────────────────────────────────
export const getImageDetails = async (req, res, next) => {
  try {
    const image = await Image.findById(req.params.id)
      .populate("user", "name email profilePhoto isActive credits")
      .populate(
        "generation",
        "generationId type promptOriginal promptEnhanced",
      );

    if (!image) return errorResponse(res, 404, "Image not found.");
    return successResponse(res, 200, "Image fetched.", { image });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// DELETE /api/admin/moderation/images/:id
// Removes image from Cloudinary + DB + any associated community post.
// ────────────────────────────────────────────────────────────
export const deleteImageAsAdmin = async (req, res, next) => {
  try {
    const image = await Image.findById(req.params.id);
    if (!image) return errorResponse(res, 404, "Image not found.");

    if (image.cloudinary?.publicId) {
      await deleteFromCloudinary(image.cloudinary.publicId);
    }

    // Remove community post + likes if any
    const post = await CommunityPost.findOneAndDelete({ image: image._id });
    if (post) await Like.deleteMany({ post: post._id });

    await image.deleteOne();

    return successResponse(res, 200, "Image deleted by admin.");
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// PATCH /api/admin/moderation/users/:id/disable
// Quick disable from moderation context.
// ────────────────────────────────────────────────────────────
export const disableUserForViolation = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return errorResponse(res, 404, "User not found.");
    if (user.role === "admin") {
      return errorResponse(res, 403, "Admin accounts cannot be disabled.");
    }

    user.isActive = false;
    await user.save();

    return successResponse(res, 200, "User disabled for policy violation.", {
      user,
    });
  } catch (err) {
    next(err);
  }
};
