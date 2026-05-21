// Generation audit trail per user: list, single, clear.
// NOTE: clearing history removes Generation logs but NOT the underlying images.

import Generation from "../models/generation.model.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// GET /api/history
// Query: type, status, page, limit
// ────────────────────────────────────────────────────────────
export const listHistory = async (req, res, next) => {
  try {
    const { type, status, page = 1, limit = 10 } = req.query;

    const filter = { user: req.user._id };
    if (type) filter.type = type;
    if (status) filter.status = status;

    const skip = (Number(page) - 1) * Number(limit);

    const [generations, total] = await Promise.all([
      Generation.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .populate("images", "cloudinary dimensions type"),
      Generation.countDocuments(filter),
    ]);

    return successResponse(res, 200, "History fetched.", {
      generations,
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
// GET /api/history/:id
// ────────────────────────────────────────────────────────────
export const getHistoryItem = async (req, res, next) => {
  try {
    const gen = await Generation.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate("images");

    if (!gen) return errorResponse(res, 404, "History entry not found.");
    return successResponse(res, 200, "History entry fetched.", {
      generation: gen,
    });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// DELETE /api/history  — clear all history entries (images remain)
// ────────────────────────────────────────────────────────────
export const clearHistory = async (req, res, next) => {
  try {
    const result = await Generation.deleteMany({ user: req.user._id });
    return successResponse(res, 200, "History cleared.", {
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    next(err);
  }
};
