// Singleton — governs platform economy (credits & costs).

import mongoose from "mongoose";

const pricingRulesSchema = new mongoose.Schema(
  {
    signupBonus: {
      type: Number,
      default: 50, // credits granted on registration
    },
    costPerImage: {
      type: Number,
      default: 5, // credits per text-to-image (per image)
    },
    costPerEdit: {
      type: Number,
      default: 8, // credits per inpaint operation
    },
    costPerUpscale: {
      type: Number,
      default: 10, // credits per upscale operation
    },
    costPerEnhance: {
      type: Number,
      default: 1, // credits per Magic Enhance call
    },
    lowCreditThreshold: {
      type: Number,
      default: 10, // send low-balance email below this
    },
  },
  { timestamps: true },
);

pricingRulesSchema.statics.getSingleton = async function () {
  let doc = await this.findOne();
  if (!doc) doc = await this.create({});
  return doc;
};

const PricingRules = mongoose.model("PricingRules", pricingRulesSchema);
export default PricingRules;
