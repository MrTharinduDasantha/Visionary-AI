// Sticky / inline banner shown when the user's balance is below a threshold.

import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineLightningBolt,
  HiOutlineArrowRight,
  HiX,
} from "react-icons/hi";
import { useState } from "react";
import { useCredits } from "../../hooks/useCredits";
import { formatCredits } from "../../utils/formatCredits";

const LOW_THRESHOLD = 10;

const LowCreditBanner = ({ threshold = LOW_THRESHOLD }) => {
  const { balance } = useCredits({ autoFetch: false });
  const [dismissed, setDismissed] = useState(false);

  const show = balance > 0 && balance <= threshold && !dismissed;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -10, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -10, height: 0 }}
          className="overflow-hidden mb-5"
        >
          <div
            className="relative rounded-2xl p-4 border flex items-center gap-3"
            style={{
              borderColor: "var(--color-magenta-glow)",
              background:
                "linear-gradient(135deg, rgba(236,72,153,0.10), rgba(168,85,247,0.10))",
            }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[var(--color-magenta-glow)]/20 text-[var(--color-magenta-glow)]">
              <HiOutlineLightningBolt className="text-xl" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white">
                Running low on credits
              </p>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                You have {formatCredits(balance)} left. Top up to keep creating.
              </p>
            </div>

            <Link
              to="/pricing"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-violet-glow), var(--color-magenta-glow))",
              }}
            >
              Top up <HiOutlineArrowRight />
            </Link>

            <Link
              to="/pricing"
              className="sm:hidden p-2 rounded-lg text-[var(--color-magenta-glow)]"
              aria-label="Top up"
            >
              <HiOutlineArrowRight />
            </Link>

            <button
              onClick={() => setDismissed(true)}
              className="p-2 rounded-lg text-[var(--color-text-muted)] hover:text-white"
              aria-label="Dismiss"
            >
              <HiX />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LowCreditBanner;
