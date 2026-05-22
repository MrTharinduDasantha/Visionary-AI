// Small pill showing the active AI model.

import { motion } from "framer-motion";
import { HiOutlineCpuChip } from "react-icons/hi2";

const ModelBadge = ({ model = "gpt-image-2", subModel = "gpt-5.5" }) => {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--color-border-soft)] bg-[var(--color-surface-1)]/60 backdrop-blur-sm">
      <motion.span
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]"
      />
      <HiOutlineCpuChip className="text-[var(--color-violet-glow)]" />
      <span className="text-[var(--color-text-pearl)]">{model}</span>
      {subModel && (
        <>
          <span className="text-[var(--color-text-dim)]">·</span>
          <span className="text-[var(--color-text-muted)]">{subModel}</span>
        </>
      )}
    </div>
  );
};

export default ModelBadge;
