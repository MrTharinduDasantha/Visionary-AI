// Responsive table of past Stripe purchases.

import { motion } from "framer-motion";
import { formatDate } from "../../utils/formatDate";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatCredits } from "../../utils/formatCredits";

// Color-coded status pill
const StatusBadge = ({ status }) => {
  const styles = {
    succeeded: {
      bg: "rgba(16, 185, 129, 0.15)",
      color: "var(--color-success)",
    },
    pending: {
      bg: "rgba(245, 158, 11, 0.15)",
      color: "var(--color-warning)",
    },
    failed: {
      bg: "rgba(239, 68, 68, 0.15)",
      color: "var(--color-danger)",
    },
    refunded: {
      bg: "rgba(168, 85, 247, 0.15)",
      color: "var(--color-violet-glow)",
    },
  };
  const s = styles[status] || styles.pending;
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold uppercase"
      style={{ background: s.bg, color: s.color }}
    >
      {status}
    </span>
  );
};

const PurchaseHistoryTable = ({ payments = [] }) => {
  if (payments.length === 0) {
    return (
      <div className="text-center py-12 text-[var(--color-text-muted)]">
        No purchases yet.
      </div>
    );
  }

  return (
    <>
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto card">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--color-border-soft)] bg-[var(--color-surface-1)]">
              <Th>Payment ID</Th>
              <Th>Package</Th>
              <Th>Credits</Th>
              <Th>Amount</Th>
              <Th>Status</Th>
              <Th>Date</Th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p, i) => (
              <motion.tr
                key={p._id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="border-b border-[var(--color-border-soft)] last:border-0 hover:bg-white/[0.02] transition-colors"
              >
                <Td className="font-mono text-xs text-[var(--color-text-muted)]">
                  {p.paymentId}
                </Td>
                <Td className="font-medium text-white">
                  {p.packageSnapshot?.name || p.package?.name || "—"}
                </Td>
                <Td className="text-[var(--color-cyan-glow)] font-semibold">
                  {formatCredits(
                    p.creditsAdded || p.packageSnapshot?.credits || 0,
                    {
                      withSuffix: false,
                    },
                  )}
                </Td>
                <Td className="font-semibold">
                  {formatCurrency(p.amount, p.currency)}
                </Td>
                <Td>
                  <StatusBadge status={p.status} />
                </Td>
                <Td className="text-[var(--color-text-muted)]">
                  {formatDate(p.createdAt)}
                </Td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="md:hidden space-y-3">
        {payments.map((p) => (
          <div key={p._id} className="card p-4">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <p className="font-semibold text-white">
                  {p.packageSnapshot?.name || p.package?.name}
                </p>
                <p className="text-xs text-[var(--color-text-dim)] font-mono mt-0.5">
                  {p.paymentId}
                </p>
              </div>
              <StatusBadge status={p.status} />
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm">
              <Stat
                label="Credits"
                value={formatCredits(p.creditsAdded, { withSuffix: false })}
              />
              <Stat
                label="Amount"
                value={formatCurrency(p.amount, p.currency)}
              />
              <Stat label="Date" value={formatDate(p.createdAt)} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

const Th = ({ children }) => (
  <th className="text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">
    {children}
  </th>
);

const Td = ({ children, className = "" }) => (
  <td className={`px-4 py-4 text-sm ${className}`}>{children}</td>
);

const Stat = ({ label, value }) => (
  <div>
    <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">
      {label}
    </p>
    <p className="text-sm text-white font-semibold">{value}</p>
  </div>
);

export default PurchaseHistoryTable;
