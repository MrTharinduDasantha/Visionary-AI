// Tiny copy-prompt button with a temporary "Copied!" state.

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineClipboard, HiOutlineClipboardCheck } from "react-icons/hi";
import { copyToClipboard } from "../../utils/shareLinks";

const PromptCopyButton = ({ text, label = "Copy" }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(text, "Prompt copied");
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <motion.button
      onClick={handleCopy}
      whileTap={{ scale: 0.94 }}
      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-[var(--color-text-muted)] hover:text-white hover:bg-white/5 transition-colors"
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            className="text-[var(--color-success)]"
          >
            <HiOutlineClipboardCheck className="text-base" />
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
          >
            <HiOutlineClipboard className="text-base" />
          </motion.span>
        )}
      </AnimatePresence>
      {copied ? "Copied!" : label}
    </motion.button>
  );
};

export default PromptCopyButton;
