// Singleton — admin can change AI provider settings at runtime.

import mongoose from "mongoose";

const aiConfigSchema = new mongoose.Schema(
  {
    baseUrl: {
      type: String,
      default: "https://api.openai.com/v1",
    },
    // Stored encrypted ideally — for tutorial purposes kept as plain text and returned masked in API responses.
    apiKey: {
      type: String,
      default: "",
    },
    defaultImageModel: {
      type: String,
      default: "gpt-image-2",
    },
    defaultTextModel: {
      type: String,
      default: "gpt-5.5",
    },
    defaultQuality: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "high",
    },
    maxWidth: {
      type: Number,
      default: 1536,
    },
    maxHeight: {
      type: Number,
      default: 1536,
    },
  },
  { timestamps: true },
);

// Static helper to get-or-create the singleton document
aiConfigSchema.statics.getSingleton = async function () {
  let doc = await this.findOne();
  if (!doc) doc = await this.create({});
  return doc;
};

const AiConfig = mongoose.model("AiConfig", aiConfigSchema);
export default AiConfig;
