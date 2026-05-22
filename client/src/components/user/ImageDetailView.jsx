// Full-screen viewer + prompt + actions panel.

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineDownload,
  HiOutlineShare,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineArrowLeft,
  HiOutlineCalendar,
  HiOutlineCog,
  HiOutlineSparkles,
} from "react-icons/hi";

import { formatDateTime } from "../../utils/formatDate";
import PromptCopyButton from "./PromptCopyButton";
import DownloadMenu from "./DownloadMenu";
import ShareMenu from "./ShareMenu";
import PublishToggle from "./PublishToggle";
import ConfirmDialog from "../common/ConfirmDialog";

const ImageDetailView = ({ image, onDelete }) => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!image) return null;

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete?.(image._id);
    setDeleting(false);
    setConfirmOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <Link
        to="/gallery"
        className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white mb-6 transition-colors"
      >
        <HiOutlineArrowLeft /> Back to gallery
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10">
        {/* Image (3 cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-3"
        >
          <div className="relative rounded-2xl overflow-hidden border border-[var(--color-border-soft)] bg-black">
            <img
              src={image.cloudinary.url}
              alt={image.prompt}
              className="w-full h-auto object-contain"
            />
          </div>
        </motion.div>

        {/* Details (2 cols) */}
        <div className="lg:col-span-2 space-y-5">
          {/* Prompt */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-violet-glow)]">
                Prompt
              </h3>
              <PromptCopyButton text={image.prompt} />
            </div>
            <p className="text-white leading-relaxed">{image.prompt}</p>

            {image.generation?.promptEnhanced &&
              image.generation.promptEnhanced !==
                image.generation.promptOriginal && (
                <div className="mt-4 pt-4 border-t border-[var(--color-border-soft)]">
                  <p className="text-xs uppercase tracking-wider text-[var(--color-cyan-glow)] mb-2 flex items-center gap-1">
                    <HiOutlineSparkles /> Original prompt
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {image.generation.promptOriginal}
                  </p>
                </div>
              )}
          </div>

          {/* Meta */}
          <div className="card p-5 space-y-3">
            <MetaRow
              icon={<HiOutlineCalendar />}
              label="Created"
              value={formatDateTime(image.createdAt)}
            />
            <MetaRow
              icon={<HiOutlineCog />}
              label="Model"
              value={image.model || "gpt-image-2"}
            />
            <MetaRow icon={<HiOutlineCog />} label="Type" value={image.type} />
            <MetaRow
              icon={<HiOutlineCog />}
              label="Dimensions"
              value={`${image.dimensions.width} × ${image.dimensions.height}`}
            />
            <MetaRow
              icon={<HiOutlineSparkles />}
              label="Cost"
              value={`${image.cost} credits`}
            />
          </div>

          {/* Publish toggle */}
          <PublishToggle image={image} />

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Link
              to={`/edit/${image._id}`}
              className="btn-ghost justify-center"
            >
              <HiOutlinePencil /> Edit
            </Link>
            <button
              onClick={() => setActiveMenu("download")}
              className="btn-ghost justify-center relative"
            >
              <HiOutlineDownload /> Download
              {activeMenu === "download" && (
                <DownloadMenu
                  imageId={image._id}
                  onClose={() => setActiveMenu(null)}
                  anchor="bottom"
                />
              )}
            </button>
            <button
              onClick={() => setActiveMenu("share")}
              className="btn-ghost justify-center relative col-span-2"
            >
              <HiOutlineShare /> Share
              {activeMenu === "share" && (
                <ShareMenu
                  image={image}
                  onClose={() => setActiveMenu(null)}
                  anchor="bottom"
                />
              )}
            </button>
            {onDelete && (
              <button
                onClick={() => setConfirmOpen(true)}
                className="col-span-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-[var(--color-magenta-glow)] border border-[var(--color-magenta-glow)]/40 hover:bg-[var(--color-magenta-glow)]/10 transition-all"
              >
                <HiOutlineTrash /> Delete Image
              </button>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Delete this image?"
        message="This permanently removes the image from your account."
        confirmLabel="Delete"
        danger
        isLoading={deleting}
      />
    </div>
  );
};

const MetaRow = ({ icon, label, value }) => (
  <div className="flex items-center justify-between gap-3 text-sm">
    <span className="inline-flex items-center gap-2 text-[var(--color-text-muted)]">
      <span className="text-[var(--color-violet-glow)]">{icon}</span>
      {label}
    </span>
    <span className="text-white font-medium text-right">{value}</span>
  </div>
);

export default ImageDetailView;
