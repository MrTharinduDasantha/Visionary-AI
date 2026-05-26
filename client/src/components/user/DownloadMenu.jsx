// Small popover with JPG / PNG download options.

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { downloadImage } from "../../utils/download";

const DownloadMenu = ({ imageId, onClose, anchor = "right" }) => {
  const ref = useRef(null);
  const [downloading, setDownloading] = useState(null);

  // Close on outside click
  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose?.();
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [onClose]);

  const handleDownload = async (fmt) => {
    setDownloading(fmt);
    await downloadImage(imageId, fmt);
    setDownloading(null);
    onClose?.();
  };

  // Position depends on the anchor prop
  const positions = {
    right: "right-3 bottom-14",
    bottom: "right-0 top-full mt-2",
    left: "left-3 bottom-14",
  };

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.92, y: 6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 6 }}
        transition={{ duration: 0.18 }}
        className={`absolute ${positions[anchor]} z-30 min-w-[140px] glass-card rounded-xl overflow-hidden shadow-xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <MenuItem
          label="Download JPG"
          onClick={() => handleDownload("jpg")}
          loading={downloading === "jpg"}
        />
        <MenuItem
          label="Download PNG"
          onClick={() => handleDownload("png")}
          loading={downloading === "png"}
        />
      </motion.div>
    </AnimatePresence>
  );
};

const MenuItem = ({ label, onClick, loading }) => (
  <button
    onClick={onClick}
    disabled={loading}
    className="flex items-center justify-between w-full px-4 py-2.5 text-sm text-white hover:bg-[var(--color-violet-glow)]/15 transition-colors disabled:opacity-60"
  >
    <span className="mr-2">{label}</span>
    {loading && (
      <span className="w-3 h-3 rounded-full border-2 border-white/30 border-t-white animate-spin" />
    )}
  </button>
);

export default DownloadMenu;
