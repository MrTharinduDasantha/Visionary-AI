// Platform-wide payments view used on the admin Payments page.

import { motion } from "framer-motion";
import { HiOutlineUser } from "react-icons/hi";

import { formatDateTime } from "../../utils/formatDate";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatCredits } from "../../utils/formatCredits";

const STATUS_META = {
  succeeded: { bg: "rgba(16, 185, 129, 0.15)", color: "var(--color-success)" },
  pending: { bg: "rgba(245, 158, 11, 0.15)", color: "var(--color-warning)" },
  failed: { bg: "rgba(239, 68, 68, 0.15)", color: "var(--color-danger)" },
  refunded: {
    bg: "rgba(168, 85, 247, 0.15)",
    color: "var(--color-violet-glow)",
  },
};

const PaymentTable = ({ payments = [] }) => {
  if (payments.length === 0) {
    return (
      <div className="text-center py-12 card">
        <p className="text-[var(--color-text-muted)]">No payments yet.</p>
      </div>
    );
  }

  return (
    <div className="card overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-[var(--color-surface-1)] border-b border-[var(--color-border-soft)]">
            <Th>Payment ID</Th>
            <Th>User</Th>
            <Th>Package</Th>
            <Th align="right">Credits</Th>
            <Th align="right">Amount</Th>
            <Th>Status</Th>
            <Th>Date</Th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p, i) => {
            const s = STATUS_META[p.status] || STATUS_META.pending;
            return (
              <motion.tr
                key={p._id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                className="border-b border-[var(--color-border-soft)] last:border-0 hover:bg-white/[0.02]"
              >
                <Td className="font-mono text-xs text-[var(--color-text-muted)]">
                  {p.paymentId}
                </Td>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full overflow-hidden bg-[var(--color-surface-2)] flex items-center justify-center text-[var(--color-violet-glow)] shrink-0">
                      {p.user?.profilePhoto?.url ? (
                        <img
                          src={p.user.profilePhoto.url}
                          alt={p.user?.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <HiOutlineUser className="text-xs" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {p.user?.name || "—"}
                      </p>
                      <p className="text-xs text-[var(--color-text-dim)] truncate">
                        {p.user?.email}
                      </p>
                    </div>
                  </div>
                </Td>
                <Td className="font-medium text-white">
                  {p.packageSnapshot?.name || p.package?.name || "—"}
                </Td>
                <Td
                  align="right"
                  className="text-[var(--color-cyan-glow)] font-semibold tabular-nums"
                >
                  {formatCredits(p.creditsAdded || 0, { withSuffix: false })}
                </Td>
                <Td align="right" className="font-semibold tabular-nums">
                  {formatCurrency(p.amount, p.currency)}
                </Td>
                <Td>
                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold uppercase"
                    style={{ background: s.bg, color: s.color }}
                  >
                    {p.status}
                  </span>
                </Td>
                <Td className="text-[var(--color-text-muted)]">
                  {formatDateTime(p.createdAt)}
                </Td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const Th = ({ children, align = "left" }) => (
  <th
    className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3"
    style={{ textAlign: align }}
  >
    {children}
  </th>
);

const Td = ({ children, className = "", align = "left" }) => (
  <td
    className={`px-4 py-3.5 text-sm ${className}`}
    style={{ textAlign: align }}
  >
    {children}
  </td>
);

export default PaymentTable;
