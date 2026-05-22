// Skeleton grid + rotating status messages while the AI is working.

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

  // Cycle status messages
  useEffect(() => {
    if (!isGenerating) return;
    const timer = setInterval(() => {
      setMsgIndex((i) => (i + 1) % STATUS_MESSAGES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [isGenerating]);

  if (!isGenerating) return null;

  const cols = count === 1 ? "grid-cols-1" : "grid-cols-2";

  return (
    <div className="space-y-6">
      {/* Status banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-center gap-3 p-4 rounded-xl glass-card"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-5 h-5 rounded-full border-2 border-transparent"
          style={{
            borderTopColor: "var(--color-violet-glow)",
            borderRightColor: "var(--color-magenta-glow)",
          }}
        />
        <motion.span
          key={msgIndex}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm sm:text-base text-[var(--color-text-pearl)]"
        >
          {STATUS_MESSAGES[msgIndex]}
        </motion.span>
      </motion.div>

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
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-12 h-12 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, var(--color-violet-glow), var(--color-magenta-glow))",
                  filter: "blur(8px)",
                }}
                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.9, 0.4] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.2,
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default GenerationProgress;
