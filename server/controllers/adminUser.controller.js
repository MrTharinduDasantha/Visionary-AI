// CRUD for users + enable/disable + manual credit adjust + history view.

import User from "../models/user.model.js";
import CreditTransaction from "../models/creditTransaction.model.js";
import Payment from "../models/payment.model.js";
import Generation from "../models/generation.model.js";
import Image from "../models/image.model.js";
import { addCredits, deductCredits } from "../utils/credit.util.js";
import { successResponse, errorResponse } from "../utils/response.util.js";

// ────────────────────────────────────────────────────────────
// GET /api/admin/users — paginated list w/ search
// Query: search, status (active/disabled), page, limit
// ────────────────────────────────────────────────────────────
export const listUsers = async (req, res, next) => {
  try {
    const { search, status, page = 1, limit = 15 } = req.query;

    const filter = { role: "user" };
    if (status === "active") filter.isActive = true;
    if (status === "disabled") filter.isActive = false;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [users, total] = await Promise.all([
      User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      User.countDocuments(filter),
    ]);

    return successResponse(res, 200, "Users fetched.", {
      users,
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
// GET /api/admin/users/:id — single user w/ aggregate stats
// ────────────────────────────────────────────────────────────
export const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return errorResponse(res, 404, "User not found.");

    const [imageCount, generationCount, totalPaidAgg, creditsBoughtAgg] =
      await Promise.all([
        Image.countDocuments({ user: user._id }),
        Generation.countDocuments({ user: user._id }),
        Payment.aggregate([
          { $match: { user: user._id, status: "succeeded" } },
          { $group: { _id: null, total: { $sum: "$amount" } } },
        ]),
        Payment.aggregate([
          { $match: { user: user._id, status: "succeeded" } },
          { $group: { _id: null, total: { $sum: "$creditsAdded" } } },
        ]),
      ]);

    return successResponse(res, 200, "User fetched.", {
      user,
      stats: {
        imageCount,
        generationCount,
        totalPaid: totalPaidAgg[0]?.total || 0,
        creditsBought: creditsBoughtAgg[0]?.total || 0,
      },
    });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// PUT /api/admin/users/:id — update name / role
// ────────────────────────────────────────────────────────────
export const updateUser = async (req, res, next) => {
  try {
    const { name } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) return errorResponse(res, 404, "User not found.");

    if (name !== undefined) user.name = name.trim();
    // role + email are NOT editable here for safety

    await user.save();
    return successResponse(res, 200, "User updated.", { user });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// PATCH /api/admin/users/:id/status — body: { isActive }
// ────────────────────────────────────────────────────────────
export const toggleUserStatus = async (req, res, next) => {
  try {
    const { isActive } = req.body;
    if (typeof isActive !== "boolean") {
      return errorResponse(res, 400, "isActive must be a boolean.");
    }

    const user = await User.findById(req.params.id);
    if (!user) return errorResponse(res, 404, "User not found.");
    if (user.role === "admin") {
      return errorResponse(res, 403, "Admin accounts cannot be disabled.");
    }

    user.isActive = isActive;
    await user.save();

    return successResponse(
      res,
      200,
      `Account ${isActive ? "enabled" : "disabled"}.`,
      { user },
    );
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// POST /api/admin/users/:id/credits — body: { amount, reason }
// Positive amount → add credits, negative → deduct.
// ────────────────────────────────────────────────────────────
export const adjustUserCredits = async (req, res, next) => {
  try {
    const { amount, reason } = req.body;
    const amt = Number(amount);

    if (!Number.isFinite(amt) || amt === 0) {
      return errorResponse(res, 400, "Amount must be a non-zero number.");
    }

    const user = await User.findById(req.params.id);
    if (!user) return errorResponse(res, 404, "User not found.");

    const description =
      reason?.trim() ||
      `Manual ${amt > 0 ? "credit" : "debit"} adjustment by admin`;

    let newBalance;
    if (amt > 0) {
      newBalance = await addCredits(
        user._id,
        amt,
        "admin-adjust",
        description,
        { adminId: req.user._id.toString() },
      );
    } else {
      newBalance = await deductCredits(user._id, Math.abs(amt), description, {
        adminId: req.user._id.toString(),
        adjustType: "admin-adjust",
      });
    }

    return successResponse(res, 200, "Credits adjusted.", {
      credits: newBalance,
    });
  } catch (err) {
    if (err.message === "Insufficient credits") {
      return errorResponse(
        res,
        400,
        "Cannot deduct more credits than the user currently holds.",
      );
    }
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// GET /api/admin/users/:id/credit-history — paginated ledger view
// ────────────────────────────────────────────────────────────
export const getUserCreditHistory = async (req, res, next) => {
  try {
    const { page = 1, limit = 15 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const [transactions, total] = await Promise.all([
      CreditTransaction.find({ user: req.params.id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      CreditTransaction.countDocuments({ user: req.params.id }),
    ]);

    return successResponse(res, 200, "Credit history fetched.", {
      transactions,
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
// GET /api/admin/users/:id/payments
// ────────────────────────────────────────────────────────────
export const getUserPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find({ user: req.params.id })
      .sort({ createdAt: -1 })
      .populate("package", "name credits");
    return successResponse(res, 200, "Payments fetched.", { payments });
  } catch (err) {
    next(err);
  }
};

// ────────────────────────────────────────────────────────────
// DELETE /api/admin/users/:id — hard delete (rare, prefer disable)
// ────────────────────────────────────────────────────────────
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return errorResponse(res, 404, "User not found.");
    if (user.role === "admin") {
      return errorResponse(res, 403, "Admin accounts cannot be deleted.");
    }

    await user.deleteOne();
    return successResponse(res, 200, "User deleted.");
  } catch (err) {
    next(err);
  }
};
