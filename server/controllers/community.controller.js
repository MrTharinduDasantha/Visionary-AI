// Public community feed: publish/unpublish an image, list feed, like/unlike.

import mongoose from "mongoose";
import CommunityPost from "../models/communityPost.model.js";
import Image from "../models/image.model.js";
import Like from "../models/like.model.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// POST /api/community/publish — body: { imageId, caption }
// ────────────────────────────────────────────────────────────
export const publishImage = async (req, res, next) => {
  try {
    const { imageId, caption = "" } = req.body;
    if (!imageId) return errorResponse(res, 400, "imageId is required.");

    const image = await Image.findOne({ _id: imageId, user: req.user._id });
    if (!image) return errorResponse(res, 404, "Image not found.");

    // Prevent duplicate publishing
    const existing = await CommunityPost.findOne({ image: image._id });
    if (existing) {
      return errorResponse(res, 409, "This image is already published.");
    }

    image.isPublic = true;
    await image.save();

    const post = await CommunityPost.create({
      user: req.user._id,
      image: image._id,
      caption: caption.trim(),
    });

    return successResponse(res, 201, "Image published to community.", { post });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// DELETE /api/community/unpublish/:imageId
// ────────────────────────────────────────────────────────────
export const unpublishImage = async (req, res, next) => {
  try {
    const image = await Image.findOne({
      _id: req.params.imageId,
      user: req.user._id,
    });
    if (!image) return errorResponse(res, 404, "Image not found.");

    image.isPublic = false;
    await image.save();

    // Remove the community post + its likes
    const post = await CommunityPost.findOneAndDelete({ image: image._id });
    if (post) {
      await Like.deleteMany({ post: post._id });
    }

    return successResponse(res, 200, "Image unpublished from community.");
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/community — public feed (paginated, optional sort=trending|newest)
// ────────────────────────────────────────────────────────────
export const listFeed = async (req, res, next) => {
  try {
    const { page = 1, limit = 12, sort = "newest" } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const sortBy =
      sort === "trending"
        ? { likesCount: -1, publishedAt: -1 }
        : { publishedAt: -1 };

    const [posts, total] = await Promise.all([
      CommunityPost.find()
        .sort(sortBy)
        .skip(skip)
        .limit(Number(limit))
        .populate("user", "name profilePhoto")
        .populate("image", "cloudinary prompt dimensions type"),
      CommunityPost.countDocuments(),
    ]);

    // If user is authenticated, annotate which posts they've liked
    let likedSet = new Set();
    if (req.user) {
      const myLikes = await Like.find({
        user: req.user._id,
        post: { $in: posts.map((p) => p._id) },
      }).select("post");
      likedSet = new Set(myLikes.map((l) => l.post.toString()));
    }

    const enriched = posts.map((p) => {
      const obj = p.toObject();
      obj.likedByMe = likedSet.has(p._id.toString());
      return obj;
    });

    return successResponse(res, 200, "Community feed fetched.", {
      posts: enriched,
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
// GET /api/community/:postId
// ────────────────────────────────────────────────────────────
export const getPost = async (req, res, next) => {
  try {
    const post = await CommunityPost.findById(req.params.postId)
      .populate("user", "name profilePhoto")
      .populate("image", "cloudinary prompt dimensions type");

    if (!post) return errorResponse(res, 404, "Post not found.");

    let likedByMe = false;
    if (req.user) {
      const like = await Like.findOne({ user: req.user._id, post: post._id });
      likedByMe = Boolean(like);
    }

    return successResponse(res, 200, "Post fetched.", {
      post: { ...post.toObject(), likedByMe },
    });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// POST /api/community/:postId/like
// Atomic: insert Like → increment likesCount. Roll back if Like fails.
// ────────────────────────────────────────────────────────────
export const likePost = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const postId = req.params.postId;
    const post = await CommunityPost.findById(postId).session(session);
    if (!post) {
      await session.abortTransaction();
      return errorResponse(res, 404, "Post not found.");
    }

    try {
      await Like.create([{ user: req.user._id, post: post._id }], { session });
    } catch (err) {
      // Duplicate key = already liked
      if (err.code === 11000) {
        await session.abortTransaction();
        return errorResponse(res, 409, "You already liked this post.");
      }
      throw err;
    }

    post.likesCount += 1;
    await post.save({ session });

    await session.commitTransaction();
    return successResponse(res, 200, "Post liked.", {
      likesCount: post.likesCount,
    });
  } catch (err) {
    await session.abortTransaction();
    next(err);
  } finally {
    session.endSession();
  }
};

// ────────────────────────────────────────────────────────────
// DELETE /api/community/:postId/like
// ────────────────────────────────────────────────────────────
export const unlikePost = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const postId = req.params.postId;
    const post = await CommunityPost.findById(postId).session(session);
    if (!post) {
      await session.abortTransaction();
      return errorResponse(res, 404, "Post not found.");
    }

    const removed = await Like.findOneAndDelete(
      { user: req.user._id, post: post._id },
      { session },
    );
    if (!removed) {
      await session.abortTransaction();
      return errorResponse(res, 404, "You haven't liked this post.");
    }

    post.likesCount = Math.max(0, post.likesCount - 1);
    await post.save({ session });

    await session.commitTransaction();
    return successResponse(res, 200, "Post unliked.", {
      likesCount: post.likesCount,
    });
  } catch (err) {
    await session.abortTransaction();
    next(err);
  } finally {
    session.endSession();
  }
};
