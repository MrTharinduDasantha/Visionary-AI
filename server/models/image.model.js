// Every generated/edited/upscaled image stored in Cloudinary has a record here.

import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    generation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Generation",
      required: true,
    },
    // Denormalized prompt used to produce THIS image (after enhance if any)
    prompt: {
      type: String,
      required: true,
      trim: true,
    },
    // Type of image: where it came from
    type: {
      type: String,
      enum: ["text-to-image", "variation", "edit", "upscale"],
      default: "text-to-image",
    },
    model: {
      type: String,
      default: "gpt-image-2",
    },
    dimensions: {
      width: { type: Number, required: true },
      height: { type: Number, required: true },
      aspectRatio: {
        type: String,
        enum: ["square", "portrait", "landscape"],
        default: "square",
      },
    },
    cloudinary: {
      url: { type: String, required: true },
      publicId: { type: String, required: true },
    },
    cost: {
      type: Number,
      default: 0, // credits used for this specific image
    },
    // Optional title/tags so users can organise their gallery
    title: { type: String, default: "", trim: true, maxlength: 120 },
    tags: { type: [String], default: [] },
    // Whether this image is published to the public community feed
    isPublic: {
      type: Boolean,
      default: false,
    },
    // For variations / edits / upscales — reference the source image
    parentImage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Image",
      default: null,
    },
  },
  { timestamps: true },
);

// Fast gallery sort
imageSchema.index({ user: 1, createdAt: -1 });
// Text search across prompt + title + tags
imageSchema.index({ prompt: "text", title: "text", tags: "text" });
// Public-feed sort
imageSchema.index({ isPublic: 1, createdAt: -1 });

const Image = mongoose.model("Image", imageSchema);
export default Image;
