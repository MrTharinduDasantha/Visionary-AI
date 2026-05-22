// Platform-wide image moderation grid. Shows thumb, prompt snippet, user, actions.

import { motion } from "framer-motion";
import { HiOutlineEye, HiOutlineTrash, HiOutlineUser } from "react-icons/hi";

import { formatDateTime } from "../../utils/formatDate";

const TYPE_LABEL = {
  "text-to-image": "Generation",
  variation: "Variation",
  edit: "Edit",
  upscale: "Upscale",
};

const ModerationTable = ({ images = [], onView, onDelete }) => {
  if (images.length === 0) {
    return (
      <div className="text-center py-12 card">
        <p className="text-[var(--color-text-muted)]">
          No images match the current filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {images.map((img, i) => (
        <motion.div
          key={img._id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.03 }}
          className="card overflow-hidden group hover:border-[var(--color-violet-glow)]/40 transition-colors"
        >
          {/* Image */}
          <div className="relative aspect-square bg-[var(--color-surface-1)]">
            <img
              src={img.cloudinary?.url}
              alt={img.prompt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Type pill */}
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/70 backdrop-blur-md text-[var(--color-cyan-glow)] uppercase tracking-wider">
              {TYPE_LABEL[img.type] || img.type}
            </span>

            {/* Public badge */}
            {img.isPublic && (
              <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/70 backdrop-blur-md text-[var(--color-magenta-glow)] uppercase tracking-wider">
                Public
              </span>
            )}

            {/* Action buttons */}
            <div className="absolute bottom-2 inset-x-2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => onView?.(img)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-colors"
              >
                <HiOutlineEye /> View
              </button>
              <button
                onClick={() => onDelete?.(img)}
                className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-red-500/30 hover:bg-red-500/50 backdrop-blur-md text-white transition-colors"
                aria-label="Delete"
              >
                <HiOutlineTrash />
              </button>
            </div>
          </div>

          {/* Meta */}
          <div className="p-3">
            <p className="text-xs text-white line-clamp-2 mb-2 min-h-[2.5rem]">
              {img.prompt}
            </p>
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)] mb-1">
              <div className="w-5 h-5 rounded-full overflow-hidden bg-[var(--color-surface-1)] flex items-center justify-center text-[var(--color-violet-glow)] shrink-0">
                {img.user?.profilePhoto?.url ? (
                  <img
                    src={img.user.profilePhoto.url}
                    alt={img.user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <HiOutlineUser className="text-[10px]" />
                )}
              </div>
              <span className="truncate">{img.user?.name || "Unknown"}</span>
            </div>
            <p className="text-[10px] text-[var(--color-text-dim)]">
              {formatDateTime(img.createdAt)}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ModerationTable;
