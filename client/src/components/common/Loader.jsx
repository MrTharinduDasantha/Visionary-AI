// Cosmic orb spinner.
import { motion } from "framer-motion";

const Loader = ({ fullScreen = false, label = "" }) => {
  const Spinner = (
    <div className="relative w-16 h-16">
      {/* Outer rotating ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-transparent"
        style={{
          borderTopColor: "var(--color-violet-glow)",
          borderRightColor: "var(--color-magenta-glow)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1.3, repeat: Infinity, ease: "linear" }}
      />
      {/* Inner counter-rotating ring */}
      <motion.div
        className="absolute inset-2 rounded-full border-2 border-transparent"
        style={{
          borderBottomColor: "var(--color-cyan-glow)",
          borderLeftColor: "var(--color-violet-glow)",
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
      />
      {/* Pulsing core */}
      <motion.div
        className="absolute inset-5 rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--color-violet-glow), var(--color-magenta-glow))",
          boxShadow: "0 0 30px var(--color-violet-glow)",
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-[100] bg-[var(--color-bg-base)]/90 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
        {Spinner}
        {label && (
          <p className="text-[var(--color-text-muted)] text-sm">{label}</p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      {Spinner}
      {label && (
        <p className="text-[var(--color-text-muted)] text-sm">{label}</p>
      )}
    </div>
  );
};

export default Loader;
