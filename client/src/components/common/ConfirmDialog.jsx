import { HiOutlineExclamationCircle } from "react-icons/hi";
import Modal from "./Modal";

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  danger = false,
  isLoading = false,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <div className="text-center">
        <div
          className={`mx-auto w-16 h-16 flex items-center justify-center rounded-full mb-4 ${
            danger
              ? "bg-[var(--color-magenta-glow)]/15 text-[var(--color-magenta-glow)]"
              : "bg-[var(--color-violet-glow)]/15 text-[var(--color-violet-glow)]"
          }`}
        >
          <HiOutlineExclamationCircle className="text-4xl" />
        </div>

        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-[var(--color-text-muted)] mb-6">{message}</p>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 btn-ghost"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded-xl text-white transition-all duration-300 disabled:opacity-60 ${
              danger
                ? "bg-gradient-to-r from-[var(--color-magenta-glow)] to-[var(--color-magenta-deep)]"
                : "bg-gradient-to-r from-[var(--color-violet-glow)] to-[var(--color-magenta-glow)]"
            }`}
          >
            {isLoading ? "Please wait…" : confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
