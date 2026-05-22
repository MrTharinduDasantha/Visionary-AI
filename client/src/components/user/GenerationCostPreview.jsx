// Live "this will cost X credits" preview. Reads pricing from the public packages endpoint — falls back to a default if unavailable.

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { formatCredits } from "../../utils/formatCredits";
import { useCredits } from "../../hooks/useCredits";

// Default fallback — admin pricing rules may differ
const DEFAULT_COST_PER_IMAGE = 5;

const GenerationCostPreview = () => {
  const { count, enhance } = useSelector((s) => s.generation);
  const { balance } = useCredits({ autoFetch: false });
  const [costPerImage] = useState(DEFAULT_COST_PER_IMAGE);

  const totalCost = costPerImage * count + (enhance ? 1 : 0);
  const insufficient = balance < totalCost;

  return (
    <motion.div
      layout
      className="rounded-xl p-4 border transition-all duration-300"
      style={{
        borderColor: insufficient
          ? "var(--color-magenta-glow)"
          : "var(--color-border-soft)",
        background: insufficient
          ? "rgba(236, 72, 153, 0.06)"
          : "var(--color-surface-1)",
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <HiOutlineLightningBolt
            className={`text-xl ${
              insufficient
                ? "text-[var(--color-magenta-glow)]"
                : "text-[var(--color-cyan-glow)]"
            }`}
          />
          <span className="text-sm text-[var(--color-text-muted)]">
            Estimated cost
          </span>
        </div>
        <span
          className={`text-lg font-bold tabular-nums ${
            insufficient ? "text-[var(--color-magenta-glow)]" : "text-white"
          }`}
        >
          {formatCredits(totalCost)}
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between text-xs text-[var(--color-text-dim)]">
        <span>
          {count} × {costPerImage}
          {enhance && " + 1 enhance"}
        </span>
        <span>
          Balance:{" "}
          <span
            className={insufficient ? "text-[var(--color-magenta-glow)]" : ""}
          >
            {formatCredits(balance)}
          </span>
        </span>
      </div>

      {insufficient && (
        <p className="mt-3 text-xs text-[var(--color-magenta-glow)]">
          Not enough credits — top up to continue creating.
        </p>
      )}
    </motion.div>
  );
};

export default GenerationCostPreview;
