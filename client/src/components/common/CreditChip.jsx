// Animated credit balance badge in the navbar.

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { useCredits } from "../../hooks/useCredits";
import { formatCreditsCompact } from "../../utils/formatCredits";

const CreditChip = () => {
  const { balance } = useCredits();
  const low = balance < 10;

  return (
    <Link
      to="/credits"
      className="group relative inline-flex items-center gap-2 pl-3 pr-4 py-1.5 rounded-full border transition-all duration-300"
      style={{
        background:
          "linear-gradient(135deg, rgba(168, 85, 247, 0.12), rgba(236, 72, 153, 0.12))",
        borderColor: low
          ? "var(--color-magenta-glow)"
          : "var(--color-border-soft)",
      }}
    >
      <motion.span
        animate={{ scale: [1, 1.15, 1], rotate: [0, 8, -8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className={
          low
            ? "text-[var(--color-magenta-glow)]"
            : "text-[var(--color-cyan-glow)]"
        }
      >
        <HiOutlineLightningBolt className="text-lg" />
      </motion.span>

      <span className="text-sm font-semibold text-white tabular-nums">
        {formatCreditsCompact(balance)}
      </span>

      {/* Subtle hover glow */}
      <span
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: "var(--shadow-glow-violet)" }}
      />
    </Link>
  );
};

export default CreditChip;
