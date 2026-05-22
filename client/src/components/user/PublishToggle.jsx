// Toggle for publishing / unpublishing an image to the community feed.

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { HiOutlineGlobe, HiOutlineLockClosed } from "react-icons/hi";
import { communityAPI } from "../../api/community.api";

const PublishToggle = ({ image, caption = "" }) => {
  const [isPublic, setIsPublic] = useState(image.isPublic);
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    try {
      if (isPublic) {
        await communityAPI.unpublish(image._id);
        setIsPublic(false);
        toast.success("Removed from community feed");
      } else {
        await communityAPI.publish({ imageId: image._id, caption });
        setIsPublic(true);
        toast.success("Published to community! 🎉");
      }
    } catch (err) {
      // axios interceptor already toasts the error
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="card p-4 flex items-center justify-between gap-3"
      style={{
        borderColor: isPublic
          ? "var(--color-magenta-glow)"
          : "var(--color-border-soft)",
        background: isPublic ? "rgba(236, 72, 153, 0.06)" : undefined,
      }}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
          style={{
            background: isPublic
              ? "rgba(236, 72, 153, 0.15)"
              : "var(--color-surface-1)",
            color: isPublic
              ? "var(--color-magenta-glow)"
              : "var(--color-text-muted)",
          }}
        >
          {isPublic ? <HiOutlineGlobe /> : <HiOutlineLockClosed />}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white">
            {isPublic ? "Public" : "Private"}
          </p>
          <p className="text-xs text-[var(--color-text-muted)] truncate">
            {isPublic
              ? "Visible in the community feed"
              : "Only you can see this image"}
          </p>
        </div>
      </div>

      <motion.button
        onClick={handleToggle}
        disabled={loading}
        whileTap={{ scale: 0.94 }}
        className="relative w-14 h-7 rounded-full transition-colors disabled:opacity-60"
        style={{
          background: isPublic
            ? "linear-gradient(90deg, var(--color-magenta-glow), var(--color-violet-glow))"
            : "var(--color-surface-3)",
        }}
        aria-pressed={isPublic}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 32 }}
          className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-md"
          style={{ left: isPublic ? "calc(100% - 1.375rem)" : "0.25rem" }}
        />
      </motion.button>
    </div>
  );
};

export default PublishToggle;
