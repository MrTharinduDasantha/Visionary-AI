// 2× / 4× toggle for AI upscaling.

import { motion } from "framer-motion";

const UpscaleControls = ({ factor, onChange, disabled }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-3">
        Upscale factor
      </label>
      <div className="grid grid-cols-2 gap-3">
        {[2, 4].map((f) => {
          const active = factor === f;
          return (
            <motion.button
              key={f}
              onClick={() => onChange(f)}
              disabled={disabled}
              whileTap={{ scale: 0.96 }}
              className="relative h-16 rounded-xl border-2 font-bold text-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                borderColor: active
                  ? "var(--color-cyan-glow)"
                  : "var(--color-border-soft)",
                background: active
                  ? "linear-gradient(135deg, rgba(34,211,238,0.15), rgba(168,85,247,0.15))"
                  : "var(--color-surface-1)",
                color: active ? "white" : "var(--color-text-muted)",
              }}
            >
              <span className="block">{f}×</span>
              <span className="block text-xs font-normal text-[var(--color-text-dim)] mt-0.5">
                {f === 2 ? "Higher quality" : "Maximum detail"}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default UpscaleControls;
