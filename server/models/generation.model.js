// Audit trail / history. ONE generation = ONE API call that produced N images.

import mongoose from "mongoose";

const generationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    generationId: {
      type: String,
      unique: true,
      required: true, // e.g. VAI-A1B2C3
    },
    type: {
      type: String,
      enum: ["text-to-image", "variation", "edit", "upscale"],
      required: true,
    },
    promptOriginal: {
      type: String,
      required: function () {
        // upscale doesn't need a prompt
        return this.type !== "upscale";
      },
      trim: true,
    },
    promptEnhanced: {
      type: String,
      default: "",
      trim: true,
    },
    enhanced: {
      type: Boolean,
      default: false,
    },
    model: {
      type: String,
      default: "gpt-image-2",
    },
    dimensions: {
      width: { type: Number },
      height: { type: Number },
      aspectRatio: {
        type: String,
        enum: ["square", "portrait", "landscape"],
      },
    },
    count: {
      type: Number,
      default: 1,
      min: 1,
      max: 4,
    },
    images: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Image",
      },
    ],
    cost: {
      type: Number,
      default: 0, // total credits spent on this generation
    },
    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },
    error: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

// History list is sorted by createdAt desc per user
generationSchema.index({ user: 1, createdAt: -1 });

const Generation = mongoose.model("Generation", generationSchema);
export default Generation;
