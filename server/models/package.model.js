// Credit packages users can buy via Stripe (Starter / Creator / Professional).

import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    credits: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number, // in major currency unit (e.g. dollars)
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: "USD",
      uppercase: true,
    },
    // Marketing perks shown on the pricing page
    features: {
      type: [String],
      default: [],
    },
    // Highlight "Best Value" on the pricing page
    bestValue: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

packageSchema.index({ isActive: 1, displayOrder: 1 });

const Package = mongoose.model("Package", packageSchema);
export default Package;
