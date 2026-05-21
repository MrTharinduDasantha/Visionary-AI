// Atomic credit deduction / addition + transaction logging.
// Uses Mongoose sessions so balance and ledger stay consistent.

import mongoose from "mongoose";
import User from "../models/user.model.js";
import CreditTransaction from "../models/creditTransaction.model.js";

/**
 * Deduct credits from a user and log the transaction atomically.
 *
 * @param {string} userId
 * @param {number} amount         - positive integer
 * @param {string} description    - e.g. "Image generation (2 variations)"
 * @param {object} meta           - optional reference (generationId, etc.)
 */
export const deductCredits = async (userId, amount, description, meta = {}) => {
  if (amount <= 0) throw new Error("Amount must be greater than 0");

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Atomically decrement only if the user has enough credits
    const user = await User.findOneAndUpdate(
      { _id: userId, credits: { $gte: amount } },
      { $inc: { credits: -amount } },
      { new: true, session },
    );

    if (!user) {
      throw new Error("Insufficient credits");
    }

    // Log the transaction
    await CreditTransaction.create(
      [
        {
          user: userId,
          type: "spend",
          amount: -amount,
          balanceAfter: user.credits,
          description,
          meta,
        },
      ],
      { session },
    );

    await session.commitTransaction();
    return user.credits;
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

/**
 * Add credits to a user and log the transaction atomically.
 *
 * @param {string} userId
 * @param {number} amount         - positive integer
 * @param {"signup-bonus" | "purchase" | "admin-adjust" | "refund"} type
 * @param {string} description
 * @param {object} meta
 */
export const addCredits = async (
  userId,
  amount,
  type,
  description,
  meta = {},
) => {
  if (amount <= 0) throw new Error("Amount must be greater than 0");

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const user = await User.findByIdAndUpdate(
      userId,
      { $inc: { credits: amount } },
      { new: true, session },
    );

    if (!user) {
      throw new Error("User not found");
    }

    await CreditTransaction.create(
      [
        {
          user: userId,
          type,
          amount,
          balanceAfter: user.credits,
          description,
          meta,
        },
      ],
      { session },
    );

    await session.commitTransaction();
    return user.credits;
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

/**
 * Refund credits — used when a generation fails after deduction.
 */
export const refundCredits = async (userId, amount, reason, meta = {}) => {
  return addCredits(userId, amount, "refund", reason, meta);
};
