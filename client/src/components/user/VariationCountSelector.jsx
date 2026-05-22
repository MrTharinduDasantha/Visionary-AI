// 1–4 image variation count picker.

import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { setCount } from "../../app/features/generationSlice";

const VariationCountSelector = () => {
  const dispatch = useDispatch();
  const { count, isGenerating } = useSelector((s) => s.generation);

  return (
    <div>
      <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-3">
        Number of images
      </label>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {[1, 2, 3, 4].map((n) => {
          const active = count === n;
          return (
            <motion.button
              key={n}
              onClick={() => dispatch(setCount(n))}
              disabled={isGenerating}
              whileTap={{ scale: 0.94 }}
              className="relative h-12 sm:h-14 rounded-xl border-2 font-bold text-base sm:text-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                borderColor: active
                  ? "var(--color-violet-glow)"
                  : "var(--color-border-soft)",
                background: active
                  ? "linear-gradient(135deg, rgba(168,85,247,0.18), rgba(236,72,153,0.18))"
                  : "var(--color-surface-1)",
                color: active
                  ? "var(--color-text-pearl)"
                  : "var(--color-text-muted)",
              }}
            >
              {n}
              {active && (
                <motion.span
                  layoutId="varCountIndicator"
                  className="absolute inset-0 rounded-xl pointer-events-none"
                  style={{
                    boxShadow: "0 0 20px -2px rgba(168, 85, 247, 0.45)",
                  }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default VariationCountSelector;
