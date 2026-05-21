// Personal gallery: list (with search + filters), get, update, delete.

import Image from "../models/image.model.js";
import CommunityPost from "../models/communityPost.model.js";
import { deleteFromCloudinary } from "../utils/cloudinary.util.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// GET /api/image
// Query params: search, type, aspectRatio, isPublic, page, limit, sort
// ────────────────────────────────────────────────────────────
export const listMyImages = async (req, res, next) => {
  try {
    const {
      search,
      type,
      aspectRatio,
      isPublic,
      page = 1,
      limit = 12,
      sort = "newest",
    } = req.query;

    // Build the filter
    const filter = { user: req.user._id };

    if (type) filter.type = type;
    if (aspectRatio) filter["dimensions.aspectRatio"] = aspectRatio;
    if (isPublic !== undefined) filter.isPublic = isPublic === "true";

    if (search) {
      // Use $text if search has 2+ words, $regex otherwise (faster for short terms)
      filter.$or = [
        { prompt: { $regex: search, $options: "i" } },
        { title: { $regex: search, $options: "i" } },
        { tags: { $in: [new RegExp(search, "i")] } },
      ];
    }

    // Sort options
    const sortMap = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
    };
    const sortBy = sortMap[sort] || sortMap.newest;

    const skip = (Number(page) - 1) * Number(limit);

    const [images, total] = await Promise.all([
      Image.find(filter).sort(sortBy).skip(skip).limit(Number(limit)),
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
// GET /api/image/:id
// ────────────────────────────────────────────────────────────
export const getImage = async (req, res, next) => {
  try {
    const image = await Image.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate(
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
// PUT /api/image/:id — update title / tags
// ────────────────────────────────────────────────────────────
export const updateImage = async (req, res, next) => {
  try {
    const { title, tags } = req.body;

    const image = await Image.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!image) return errorResponse(res, 404, "Image not found.");

    if (title !== undefined) image.title = title.trim();
    if (Array.isArray(tags)) {
      image.tags = tags.map((t) => String(t).trim()).filter(Boolean);
    }

    await image.save();
    return successResponse(res, 200, "Image updated.", { image });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// DELETE /api/image/:id
// Removes from Cloudinary + DB + any associated community post.
// ────────────────────────────────────────────────────────────
export const deleteImage = async (req, res, next) => {
  try {
    const image = await Image.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!image) return errorResponse(res, 404, "Image not found.");

    // Remove from Cloudinary
    if (image.cloudinary?.publicId) {
      await deleteFromCloudinary(image.cloudinary.publicId);
    }

    // Remove any community post that wraps this image
    await CommunityPost.deleteOne({ image: image._id });

    await image.deleteOne();

    return successResponse(res, 200, "Image deleted successfully.");
  } catch (err) {
    next(err);
  }
};
