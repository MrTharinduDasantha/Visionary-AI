// Pill selector for aspect ratio: Square / Portrait / Landscape.

import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { setAspectRatio } from "../../app/features/generationSlice";
import { ASPECT_RATIOS } from "../../utils/aspectRatio";

// Small visual icon representing the aspect ratio
const RatioIcon = ({ ratio }) => {
  const sizes = {
    square: { w: 18, h: 18 },
    portrait: { w: 14, h: 20 },
    landscape: { w: 22, h: 14 },
  };
  const { w, h } = sizes[ratio];
  return (
    <span
      className="block border-2 border-current rounded-[3px]"
      style={{ width: w, height: h }}
    />
  );
};

const DimensionSelector = () => {
  const dispatch = useDispatch();
  const { aspectRatio, isGenerating } = useSelector((s) => s.generation);

  return (
    <div>
      <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-3">
        Aspect Ratio
      </label>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {ASPECT_RATIOS.map((r) => {
          const active = aspectRatio === r.key;
          return (
            <motion.button
              key={r.key}
              onClick={() => dispatch(setAspectRatio(r.key))}
              disabled={isGenerating}
              whileTap={{ scale: 0.97 }}
              className="relative flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-xl border-2 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                borderColor: active
                  ? "var(--color-violet-glow)"
                  : "var(--color-border-soft)",
                background: active
                  ? "rgba(168, 85, 247, 0.10)"
                  : "var(--color-surface-1)",
              }}
            >
              <div
                style={{
                  color: active
                    ? "var(--color-violet-glow)"
                    : "var(--color-text-muted)",
                }}
              >
                <RatioIcon ratio={r.key} />
              </div>
              <div className="text-center">
                <p
                  className={`text-sm font-semibold ${active ? "text-white" : "text-[var(--color-text-muted)]"}`}
                >
                  {r.label}
                </p>
                <p className="text-[10px] text-[var(--color-text-dim)] mt-0.5">
                  {r.icon}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default DimensionSelector;
