// Animated gradient blob backdrop — placed inside hero/auth/page sections.
import { motion } from "framer-motion";

const ThemeGlow = ({ className = "", intensity = "normal" }) => {
  const opacity =
    intensity === "subtle" ? 0.25 : intensity === "intense" ? 0.55 : 0.4;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <motion.div
        className="absolute -top-20 -left-20 w-[400px] h-[400px] rounded-full blur-3xl"
        style={{
          background: "var(--color-violet-glow)",
          opacity,
        }}
        animate={{ x: [0, 80, 0], y: [0, 60, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-20 w-[500px] h-[500px] rounded-full blur-3xl"
        style={{
          background: "var(--color-magenta-glow)",
          opacity: opacity * 0.85,
        }}
        animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 left-1/3 w-[450px] h-[450px] rounded-full blur-3xl"
        style={{
          background: "var(--color-cyan-glow)",
          opacity: opacity * 0.7,
        }}
        animate={{ x: [0, 60, 0], y: [0, -80, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

export default ThemeGlow;
