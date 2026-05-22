// Heart with a pulse animation when liked.

import { motion, AnimatePresence } from "framer-motion";
import { HiHeart, HiOutlineHeart } from "react-icons/hi";

const LikeButton = ({ liked, count, onClick, size = "sm" }) => {
  const sizeStyles =
    size === "lg" ? "text-2xl px-4 py-2" : "text-base px-2.5 py-1.5";

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick?.();
      }}
      className={`inline-flex items-center gap-1.5 rounded-full font-medium transition-all ${sizeStyles} ${
        liked
          ? "text-[var(--color-magenta-glow)]"
          : "text-[var(--color-text-muted)] hover:text-white"
      }`}
      aria-label={liked ? "Unlike" : "Like"}
    >
      <AnimatePresence mode="wait" initial={false}>
        {liked ? (
          <motion.span
            key="filled"
            initial={{ scale: 0.5 }}
            animate={{ scale: [0.5, 1.4, 1] }}
            exit={{ scale: 0.5 }}
            transition={{ duration: 0.35 }}
          >
            <HiHeart />
          </motion.span>
        ) : (
          <motion.span
            key="outline"
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.7 }}
          >
            <HiOutlineHeart />
          </motion.span>
        )}
      </AnimatePresence>
      {count !== undefined && (
        <span className="tabular-nums text-sm">{count}</span>
      )}
    </button>
  );
};

export default LikeButton;
