// Skeleton grid + rotating status messages inside the grid (overlay)

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { aspectCss } from "../../utils/aspectRatio";

const STATUS_MESSAGES = [
  "Sketching the canvas...",
  "Composing the lighting...",
  "Adding subtle textures...",
  "Refining the details...",
  "Polishing the final pixels...",
];

const GenerationProgress = () => {
  const { count, aspectRatio, isGenerating } = useSelector((s) => s.generation);
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    if (!isGenerating) return;
    const timer = setInterval(() => {
      setMsgIndex((i) => (i + 1) % STATUS_MESSAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isGenerating]);

  if (!isGenerating) return null;

  const cols = count === 1 ? "grid-cols-1" : "grid-cols-2";

  return (
    <div className="relative">
      {/* Skeleton grid */}
      <div className={`grid ${cols} gap-4`}>
        {Array.from({ length: count }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="relative rounded-2xl overflow-hidden border border-[var(--color-border-soft)] bg-[var(--color-surface-1)]"
            style={{ aspectRatio: aspectCss(aspectRatio) }}
          >
            <div className="absolute inset-0 animate-shimmer" />
          </motion.div>
        ))}
      </div>

      {/* Status message overlay */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
      >
        <div className="glass-card px-6 py-4 rounded-2xl flex items-center gap-3">
          {/* Spinning ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-5 h-5 rounded-full border-2 border-transparent"
            style={{
              borderTopColor: "var(--color-violet-glow)",
              borderRightColor: "var(--color-magenta-glow)",
            }}
          />
          {/* Animated message */}
          <motion.span
            key={msgIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm sm:text-base text-[var(--color-text-pearl)] font-medium"
          >
            {STATUS_MESSAGES[msgIndex]}
          </motion.span>
        </div>
      </motion.div>
    </div>
  );
};

export default GenerationProgress;
