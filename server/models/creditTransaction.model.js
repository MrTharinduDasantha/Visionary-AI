// Immutable ledger of every credit change for every user.

import mongoose from "mongoose";

const creditTransactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["signup-bonus", "purchase", "spend", "admin-adjust", "refund"],
      required: true,
    },
    // signed: positive for additions, negative for spend
    amount: {
      type: Number,
      required: true,
    },
    balanceAfter: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    // Free-form references: { generationId, packageId, paymentId, adminId, ... }
    meta: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true },
);

creditTransactionSchema.index({ user: 1, createdAt: -1 });

const CreditTransaction = mongoose.model(
  "CreditTransaction",
  creditTransactionSchema,
);
export default CreditTransaction;
