// Reusable gallery tile (used in gallery + history detail + edit suggestions).

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineDownload,
  HiOutlineShare,
  HiOutlineEye,
  HiOutlineTrash,
  HiOutlineHeart,
} from "react-icons/hi";
import { formatRelative } from "../../utils/formatDate";
import DownloadMenu from "./DownloadMenu";
import ShareMenu from "./ShareMenu";
import ConfirmDialog from "../common/ConfirmDialog";

const ImageCard = ({ image, onDelete, showActions = true }) => {
  const [activeMenu, setActiveMenu] = useState(null); // 'download' | 'share' | null
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    if (!onDelete) return;
    setDeleting(true);
    await onDelete(image._id);
    setDeleting(false);
    setConfirmOpen(false);
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25 }}
        className="group relative rounded-2xl overflow-hidden border border-[var(--color-border-soft)] bg-[var(--color-surface-1)] hover:border-[var(--color-violet-glow)]/50 transition-colors"
      >
        <Link to={`/gallery/${image._id}`} className="block">
          <img
            src={image.cloudinary.url}
            alt={image.prompt}
            className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Public badge */}
        {image.isPublic && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold uppercase bg-black/60 backdrop-blur-md text-[var(--color-magenta-glow)] border border-[var(--color-magenta-glow)]/40">
            <HiOutlineHeart /> Public
          </span>
        )}

        {/* Hover gradient + bottom content */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none" />

        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
          {image.title && (
            <p className="text-white font-semibold text-sm truncate mb-1">
              {image.title}
            </p>
          )}
          <p className="text-xs text-[var(--color-text-muted)] line-clamp-2 mb-3">
            {image.prompt}
          </p>

          <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--color-text-dim)]">
            <span>{formatRelative(image.createdAt)}</span>
            <span className="uppercase tracking-wider">
              {image.dimensions?.aspectRatio}
            </span>
          </div>

          {showActions && (
            <div className="mt-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
              <Link
                to={`/gallery/${image._id}`}
                className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white transition-colors"
              >
                <HiOutlineEye /> View
              </Link>
              <ActionBtn
                icon={<HiOutlineDownload />}
                onClick={() => setActiveMenu("download")}
                ariaLabel="Download"
              />
              <ActionBtn
                icon={<HiOutlineShare />}
                onClick={() => setActiveMenu("share")}
                ariaLabel="Share"
              />
              {onDelete && (
                <ActionBtn
                  icon={<HiOutlineTrash />}
                  onClick={() => setConfirmOpen(true)}
                  ariaLabel="Delete"
                  danger
                />
              )}
            </div>
          )}
        </div>

        {activeMenu === "download" && (
          <DownloadMenu
            imageId={image._id}
            onClose={() => setActiveMenu(null)}
          />
        )}
        {activeMenu === "share" && (
          <ShareMenu image={image} onClose={() => setActiveMenu(null)} />
        )}
      </motion.div>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete this image?"
        message="This will permanently remove the image from your gallery and Cloudinary."
        confirmLabel="Delete"
        danger
        isLoading={deleting}
      />
    </>
  );
};

const ActionBtn = ({ icon, onClick, ariaLabel, danger = false }) => (
  <button
    onClick={onClick}
    aria-label={ariaLabel}
    className={`w-8 h-8 inline-flex items-center justify-center rounded-md backdrop-blur-sm text-white transition-colors ${
      danger
        ? "bg-red-500/30 hover:bg-red-500/45"
        : "bg-white/15 hover:bg-white/25"
    }`}
  >
    {icon}
  </button>
);

export default ImageCard;
