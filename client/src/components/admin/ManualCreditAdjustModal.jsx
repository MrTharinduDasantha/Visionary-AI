// Modal for admins to add or deduct credits with a reason.

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HiOutlinePlus, HiOutlineMinus } from "react-icons/hi";
import { toast } from "react-toastify";

import Modal from "../common/Modal";
import { adminUserAPI } from "../../api/adminUser.api";
import { formatCredits } from "../../utils/formatCredits";

const ManualCreditAdjustModal = ({ isOpen, onClose, user, onSuccess }) => {
  const [direction, setDirection] = useState("add"); // 'add' | 'deduct'
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  // Reset on open
  useEffect(() => {
    if (isOpen) {
      setDirection("add");
      setAmount("");
      setReason("");
    }
  }, [isOpen]);

  const handleSubmit = async () => {
    const num = Number(amount);
    if (!Number.isFinite(num) || num <= 0) {
      toast.error("Enter a valid amount greater than 0.");
      return;
    }

    setLoading(true);
    try {
      const signed = direction === "add" ? num : -num;
      await adminUserAPI.adjustCredits(user._id, {
        amount: signed,
        reason: reason.trim(),
      });
      toast.success(
        `${direction === "add" ? "Added" : "Deducted"} ${num} credits.`,
      );
      onSuccess?.();
      onClose();
    } catch {
      /* axios interceptor handles error toast */
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Adjust Credits" size="md">
      {user && (
        <div className="space-y-5">
          {/* User context */}
          <div className="rounded-xl p-4 bg-[var(--color-surface-1)] border border-[var(--color-border-soft)]">
            <p className="text-sm text-[var(--color-text-muted)] mb-0.5">
              User
            </p>
            <p className="text-white font-semibold">{user.name}</p>
            <p className="text-xs text-[var(--color-text-dim)] mb-3">
              {user.email}
            </p>
            <div className="flex justify-between text-sm">
              <span className="text-[var(--color-text-muted)]">
                Current balance
              </span>
              <span className="text-[var(--color-cyan-glow)] font-bold tabular-nums">
                {formatCredits(user.credits)}
              </span>
            </div>
          </div>

          {/* Direction */}
          <div className="grid grid-cols-2 gap-3">
            <DirectionBtn
              label="Add"
              icon={<HiOutlinePlus />}
              active={direction === "add"}
              onClick={() => setDirection("add")}
              color="success"
            />
            <DirectionBtn
              label="Deduct"
              icon={<HiOutlineMinus />}
              active={direction === "deduct"}
              onClick={() => setDirection("deduct")}
              color="magenta"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-2">
              Amount
            </label>
            <input
              type="number"
              min="1"
              step="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="100"
              className="input-field text-lg font-semibold tabular-nums"
            />
          </div>

          {/* Reason */}
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-2">
              Reason{" "}
              <span className="text-[var(--color-text-dim)]">(optional)</span>
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              placeholder="e.g. Customer support refund for issue #1234"
              className="input-field resize-none"
              maxLength={200}
            />
          </div>

          {/* Preview */}
          {amount && Number(amount) > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-center text-[var(--color-text-muted)]"
            >
              New balance will be:{" "}
              <span className="text-white font-bold tabular-nums">
                {formatCredits(
                  user.credits +
                    (direction === "add" ? Number(amount) : -Number(amount)),
                )}
              </span>
            </motion.div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              disabled={loading}
              className="flex-1 btn-ghost"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading || !amount}
              className="flex-1 btn-primary"
            >
              {loading
                ? "Processing..."
                : `Confirm ${direction === "add" ? "Addition" : "Deduction"}`}
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};

const DirectionBtn = ({ label, icon, active, onClick, color }) => {
  const colors = {
    success: "var(--color-success)",
    magenta: "var(--color-magenta-glow)",
  };
  return (
    <button
      onClick={onClick}
      className="relative h-14 rounded-xl border-2 font-semibold transition-all"
      style={{
        borderColor: active ? colors[color] : "var(--color-border-soft)",
        background: active ? `${colors[color]}15` : "var(--color-surface-1)",
        color: active ? colors[color] : "var(--color-text-muted)",
      }}
    >
      <span className="inline-flex items-center justify-center gap-2">
        {icon} {label}
      </span>
    </button>
  );
};

export default ManualCreditAdjustModal;
