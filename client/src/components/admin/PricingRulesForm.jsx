// Admin form for the platform's pricing rules (singleton).

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { HiOutlineCheck } from "react-icons/hi";

import { pricingAPI } from "../../api/pricing.api";
import Loader from "../common/Loader";

const RULE_FIELDS = [
  {
    key: "signupBonus",
    label: "Signup Bonus",
    hint: "Credits granted to every new user on registration.",
    icon: "🎁",
  },
  {
    key: "costPerImage",
    label: "Cost per Image",
    hint: "Credits charged for each text-to-image generation.",
    icon: "✨",
  },
  {
    key: "costPerEdit",
    label: "Cost per Edit",
    hint: "Credits charged per inpainting operation.",
    icon: "✏️",
  },
  {
    key: "costPerUpscale",
    label: "Cost per Upscale",
    hint: "Credits charged per AI upscale (2× or 4×).",
    icon: "⤴️",
  },
  {
    key: "costPerEnhance",
    label: "Cost per Enhance",
    hint: "Credits for a Magic Enhance prompt rewrite. Set 0 for free.",
    icon: "🪄",
  },
  {
    key: "lowCreditThreshold",
    label: "Low Credit Threshold",
    hint: "Below this balance, send a low-credit warning email.",
    icon: "⚠️",
  },
];

const PricingRulesForm = () => {
  const [rules, setRules] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    pricingAPI
      .getRules()
      .then((res) => setRules(res.data.data.rules))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await pricingAPI.updateRules(rules);
      setRules(res.data.data.rules);
      toast.success("Pricing rules saved.");
    } catch {
      /* axios toast */
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;
  if (!rules) return null;

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {RULE_FIELDS.map((f) => (
          <div key={f.key}>
            <label className="block text-sm font-medium text-white mb-2">
              <span className="mr-1.5">{f.icon}</span>
              {f.label}
            </label>
            <input
              type="number"
              min="0"
              step="1"
              value={rules[f.key] ?? 0}
              onChange={(e) =>
                setRules((r) => ({ ...r, [f.key]: Number(e.target.value) }))
              }
              className="input-field tabular-nums text-lg font-semibold"
            />
            <p className="mt-1.5 text-xs text-[var(--color-text-dim)]">
              {f.hint}
            </p>
          </div>
        ))}
      </div>

      <div className="pt-4 flex justify-end border-t border-[var(--color-border-soft)]">
        <button type="submit" disabled={saving} className="btn-primary">
          <HiOutlineCheck /> {saving ? "Saving..." : "Save Rules"}
        </button>
      </div>
    </motion.form>
  );
};

export default PricingRulesForm;
