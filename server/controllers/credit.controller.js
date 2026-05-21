// User-facing credit endpoints: current balance + transaction history.

import User from "../models/user.model.js";
import CreditTransaction from "../models/creditTransaction.model.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// GET /api/credit/balance — Returns the user's current balance
// ────────────────────────────────────────────────────────────
export const getBalance = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("credits");
    if (!user) return errorResponse(res, 404, "User not found.");

    return successResponse(res, 200, "Balance fetched.", {
      credits: user.credits,
    });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/credit/transactions
// Query params: type, page, limit
// ────────────────────────────────────────────────────────────
export const getTransactions = async (req, res, next) => {
  try {
    const { type, page = 1, limit = 15 } = req.query;

    const filter = { user: req.user._id };
    if (type) filter.type = type;

    const skip = (Number(page) - 1) * Number(limit);

    const [transactions, total] = await Promise.all([
      CreditTransaction.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      CreditTransaction.countDocuments(filter),
    ]);

    // Summary cards for the UI
    const summary = await CreditTransaction.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: null,
          totalEarned: {
            $sum: {
              $cond: [{ $gt: ["$amount", 0] }, "$amount", 0],
            },
          },
          totalSpent: {
            $sum: {
              $cond: [{ $lt: ["$amount", 0] }, { $abs: "$amount" }, 0],
            },
          },
        },
      },
    ]);

    return successResponse(res, 200, "Transactions fetched.", {
      transactions,
      summary: summary[0] || { totalEarned: 0, totalSpent: 0 },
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
