// Detailed view of a flagged/inspected image with admin actions.

import { useState } from "react";
import {
  HiOutlineTrash,
  HiOutlineBan,
  HiOutlineUser,
  HiOutlineCalendar,
  HiOutlineLightningBolt,
} from "react-icons/hi";

import Modal from "../common/Modal";
import ConfirmDialog from "../common/ConfirmDialog";
import { formatDateTime } from "../../utils/formatDate";

const ModerationDetailModal = ({
  image,
  isOpen,
  onClose,
  onDeleteImage,
  onDisableUser,
}) => {
  const [confirmType, setConfirmType] = useState(null); // 'delete' | 'disable'
  const [busy, setBusy] = useState(false);

  if (!image) return null;

  const handleConfirm = async () => {
    setBusy(true);
    try {
      if (confirmType === "delete") await onDeleteImage?.(image);
      if (confirmType === "disable") await onDisableUser?.(image.user);
      onClose();
    } finally {
      setBusy(false);
      setConfirmType(null);
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Image Details" size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Image */}
          <div className="lg:col-span-3">
            <div className="rounded-xl overflow-hidden border border-[var(--color-border-soft)] bg-black">
              <img
                src={image.cloudinary?.url}
                alt={image.prompt}
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Meta + actions */}
          <div className="lg:col-span-2 space-y-4">
            {/* Author */}
            <div className="rounded-xl p-4 bg-[var(--color-surface-1)] border border-[var(--color-border-soft)]">
              <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-2">
                Created by
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-[var(--color-surface-2)] flex items-center justify-center text-[var(--color-violet-glow)] shrink-0">
                  {image.user?.profilePhoto?.url ? (
                    <img
                      src={image.user.profilePhoto.url}
                      alt={image.user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <HiOutlineUser />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-white truncate">
                    {image.user?.name || "—"}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] truncate">
                    {image.user?.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Prompt */}
            <div className="rounded-xl p-4 bg-[var(--color-surface-1)] border border-[var(--color-border-soft)]">
              <p className="text-xs uppercase tracking-wider text-[var(--color-violet-glow)] mb-2">
                Prompt
              </p>
              <p className="text-sm text-white leading-relaxed">
                {image.prompt}
              </p>
              {image.generation?.promptOriginal &&
                image.generation.promptOriginal !== image.prompt && (
                  <div className="mt-3 pt-3 border-t border-[var(--color-border-soft)]">
                    <p className="text-xs uppercase tracking-wider text-[var(--color-cyan-glow)] mb-1">
                      Original
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {image.generation.promptOriginal}
                    </p>
                  </div>
                )}
            </div>

            {/* Metadata */}
            <div className="rounded-xl p-4 bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] space-y-2 text-sm">
              <Row
                icon={<HiOutlineCalendar />}
                label="Created"
                value={formatDateTime(image.createdAt)}
              />
              <Row icon="🎨" label="Type" value={image.type} />
              <Row
                icon="📐"
                label="Dimensions"
                value={`${image.dimensions?.width} × ${image.dimensions?.height}`}
              />
              <Row
                icon={<HiOutlineLightningBolt />}
                label="Cost"
                value={`${image.cost} credits`}
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 pt-2">
              <button
                onClick={() => setConfirmType("delete")}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-magenta-glow), var(--color-magenta-deep))",
                }}
              >
                <HiOutlineTrash /> Delete Image
              </button>

              {image.user?.isActive && (
                <button
                  onClick={() => setConfirmType("disable")}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-[var(--color-magenta-glow)] border border-[var(--color-magenta-glow)]/40 hover:bg-[var(--color-magenta-glow)]/10"
                >
                  <HiOutlineBan /> Disable User
                </button>
              )}
            </div>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(confirmType)}
        onClose={() => setConfirmType(null)}
        onConfirm={handleConfirm}
        title={
          confirmType === "delete" ? "Delete this image?" : "Disable this user?"
        }
        message={
          confirmType === "delete"
            ? "The image will be permanently removed from Cloudinary and the platform."
            : "This user will no longer be able to log in or generate images."
        }
        confirmLabel={confirmType === "delete" ? "Delete" : "Disable"}
        danger
        isLoading={busy}
      />
    </>
  );
};

const Row = ({ icon, label, value }) => (
  <div className="flex items-center justify-between gap-3">
    <span className="inline-flex items-center gap-2 text-[var(--color-text-muted)]">
      <span className="text-[var(--color-violet-glow)]">{icon}</span>
      {label}
    </span>
    <span className="text-white font-medium text-right truncate">{value}</span>
  </div>
);

export default ModerationDetailModal;
