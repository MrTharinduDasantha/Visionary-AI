// Admin dashboard analytics: DAU, revenue, credits sold, images today, charts.

import User from "../models/user.model.js";
import Image from "../models/image.model.js";
import Generation from "../models/generation.model.js";
import Payment from "../models/payment.model.js";
import CreditTransaction from "../models/creditTransaction.model.js";
import { successResponse } from "../utils/response.util.js";

// Helper — start of "today" in server timezone
const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};
const startOfDaysAgo = (days) => {
  const d = startOfToday();
  d.setDate(d.getDate() - days);
  return d;
};

// ────────────────────────────────────────────────────────────
// GET /api/admin/dashboard — top-level platform metrics
// ────────────────────────────────────────────────────────────
export const getDashboardStats = async (req, res, next) => {
  try {
    const today = startOfToday();

    // ① Daily Active Users — users who logged in today
    const [
      dau,
      totalUsers,
      activeUsers,
      newUsersToday,
      imagesToday,
      totalImages,
      totalGenerations,
      revenueAgg,
      revenueTodayAgg,
      creditsPurchasedAgg,
    ] = await Promise.all([
      User.countDocuments({ lastLogin: { $gte: today } }),
      User.countDocuments({ role: "user" }),
      User.countDocuments({ role: "user", isActive: true }),
      User.countDocuments({ role: "user", createdAt: { $gte: today } }),
      Image.countDocuments({ createdAt: { $gte: today } }),
      Image.countDocuments(),
      Generation.countDocuments(),
      // Total revenue (all-time, succeeded payments)
      Payment.aggregate([
        { $match: { status: "succeeded" } },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]),
      Payment.aggregate([
        { $match: { status: "succeeded", createdAt: { $gte: today } } },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]),
      Payment.aggregate([
        { $match: { status: "succeeded" } },
        { $group: { _id: null, total: { $sum: "$creditsAdded" } } },
      ]),
    ]);

    return successResponse(res, 200, "Dashboard stats fetched.", {
      dau,
      totalUsers,
      activeUsers,
      newUsersToday,
      imagesToday,
      totalImages,
      totalGenerations,
      revenueTotal: revenueAgg[0]?.total || 0,
      revenueToday: revenueTodayAgg[0]?.total || 0,
      creditsPurchasedTotal: creditsPurchasedAgg[0]?.total || 0,
    });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/admin/charts/revenue?days=30
// Returns daily revenue series for a line/area chart.
// ────────────────────────────────────────────────────────────
export const getRevenueChart = async (req, res, next) => {
  try {
    const days = Math.max(1, Math.min(365, Number(req.query.days) || 30));
    const start = startOfDaysAgo(days - 1);

    const data = await Payment.aggregate([
      { $match: { status: "succeeded", createdAt: { $gte: start } } },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
          },
          revenue: { $sum: "$amount" },
          credits: { $sum: "$creditsAdded" },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    return successResponse(res, 200, "Revenue chart fetched.", { data });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/admin/charts/generations?days=30
// Daily generation counts for a line chart.
// ────────────────────────────────────────────────────────────
export const getGenerationsChart = async (req, res, next) => {
  try {
    const days = Math.max(1, Math.min(365, Number(req.query.days) || 30));
    const start = startOfDaysAgo(days - 1);

    const data = await Image.aggregate([
      { $match: { createdAt: { $gte: start } } },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
          },
          images: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    return successResponse(res, 200, "Generations chart fetched.", { data });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/admin/charts/top-users?limit=5
// Most active users by image count (bar chart).
// ────────────────────────────────────────────────────────────
export const getTopUsers = async (req, res, next) => {
  try {
    const limit = Math.max(1, Math.min(20, Number(req.query.limit) || 5));

    const data = await Image.aggregate([
      { $group: { _id: "$user", imageCount: { $sum: 1 } } },
      { $sort: { imageCount: -1 } },
      { $limit: limit },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },
      {
        $project: {
          _id: 0,
          userId: "$user._id",
          name: "$user.name",
          email: "$user.email",
          profilePhoto: "$user.profilePhoto",
          imageCount: 1,
        },
      },
    ]);

    return successResponse(res, 200, "Top users fetched.", { data });
  } catch (err) {
    next(err);
  }
};
