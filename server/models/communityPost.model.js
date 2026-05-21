// Public community-feed entry referencing an image the user chose to publish.

import mongoose from "mongoose";

const communityPostSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    image: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Image",
      required: true,
      unique: true, // one post per image
    },
    caption: {
      type: String,
      default: "",
      trim: true,
      maxlength: 280,
    },
    // Denormalized for cheap sorting / display
    likesCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    publishedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

// Feed: newest first
communityPostSchema.index({ publishedAt: -1 });
// Trending: most liked
communityPostSchema.index({ likesCount: -1, publishedAt: -1 });

const CommunityPost = mongoose.model("CommunityPost", communityPostSchema);
export default CommunityPost;
