// One record per Stripe Checkout session.

import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    paymentId: {
      type: String,
      unique: true,
      required: true, // e.g. PAY-A1B2C3
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    package: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Package",
      required: true,
    },
    // Snapshot of package at purchase time (in case admin changes it later)
    packageSnapshot: {
      name: String,
      credits: Number,
      price: Number,
      currency: String,
    },
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: "USD",
      uppercase: true,
    },
    creditsAdded: {
      type: Number,
      default: 0,
    },
    stripeSessionId: {
      type: String,
      index: true,
    },
    stripePaymentIntentId: {
      type: String,
    },
    status: {
      type: String,
      enum: ["pending", "succeeded", "failed", "refunded"],
      default: "pending",
    },
    // Idempotency: mark when we've already added credits for this payment
    creditsGranted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

paymentSchema.index({ user: 1, createdAt: -1 });

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
