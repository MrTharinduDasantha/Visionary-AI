// Compact KPI card with icon, label, value, and optional delta indicator.

import { motion } from "framer-motion";
import { HiOutlineArrowUp, HiOutlineArrowDown } from "react-icons/hi";

const StatsCard = ({
  icon,
  label,
  value,
  delta, // e.g. "+12.4%" or "-3.1%"
  deltaDirection, // 'up' | 'down' | null
  accent = "violet", // 'violet' | 'cyan' | 'magenta'
  delay = 0,
}) => {
  const accents = {
    violet: {
      bg: "rgba(168, 85, 247, 0.15)",
      color: "var(--color-violet-glow)",
      glow: "var(--shadow-glow-violet)",
    },
    cyan: {
      bg: "rgba(34, 211, 238, 0.15)",
      color: "var(--color-cyan-glow)",
      glow: "var(--shadow-glow-cyan)",
    },
    magenta: {
      bg: "rgba(236, 72, 153, 0.15)",
      color: "var(--color-magenta-glow)",
      glow: "var(--shadow-glow-magenta)",
    },
  };
  const a = accents[accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -4 }}
      className="relative card p-5 sm:p-6 overflow-hidden group"
    >
      {/* Decorative blur blob */}
      <div
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: a.color }}
      />

      <div className="relative flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
          style={{ background: a.bg, color: a.color }}
        >
          {icon}
        </div>
        {delta && (
          <span
            className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold"
            style={{
              background:
                deltaDirection === "down"
                  ? "rgba(239, 68, 68, 0.15)"
                  : "rgba(16, 185, 129, 0.15)",
              color:
                deltaDirection === "down"
                  ? "var(--color-danger)"
                  : "var(--color-success)",
            }}
          >
            {deltaDirection === "down" ? (
              <HiOutlineArrowDown />
            ) : (
              <HiOutlineArrowUp />
            )}
            {delta}
          </span>
        )}
      </div>

      <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-1.5">
        {label}
      </p>
      <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
        {value}
      </p>
    </motion.div>
  );
};

export default StatsCard;
