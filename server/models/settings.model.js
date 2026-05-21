// Singleton — global platform/UI settings managed by admin.

import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    siteName: {
      type: String,
      default: "Visionary AI",
    },
    siteDescription: {
      type: String,
      default: "Where Imagination Becomes Image.",
    },
    logo: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
    },
    favicon: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
    },
    metaTags: {
      title: { type: String, default: "Visionary AI — AI Image Generation" },
      description: {
        type: String,
        default:
          "Generate stunning AI artwork from a single prompt. Variations, inpainting, upscaling & more.",
      },
      keywords: {
        type: String,
        default: "ai, image generation, gpt-image, art, creator",
      },
    },
    allowRegistration: {
      type: Boolean,
      default: true,
    },
    maintenanceMode: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

settingsSchema.statics.getSingleton = async function () {
  let doc = await this.findOne();
  if (!doc) doc = await this.create({});
  return doc;
};

const Settings = mongoose.model("Settings", settingsSchema);
export default Settings;
