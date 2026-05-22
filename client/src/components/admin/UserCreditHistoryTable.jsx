// components/admin/UserCreditHistoryTable.jsx
// Per-user credit ledger view (admin variant of the user-facing transactions list).

import { motion } from "framer-motion";
import {
  HiOutlineGift,
  HiOutlineShoppingCart,
  HiOutlineSparkles,
  HiOutlineAdjustments,
  HiOutlineReceiptRefund,
} from "react-icons/hi";

import { formatDateTime } from "../../utils/formatDate";
import { formatCredits } from "../../utils/formatCredits";

const TYPE_META = {
  "signup-bonus": {
    icon: <HiOutlineGift />,
    color: "var(--color-cyan-glow)",
    label: "Signup Bonus",
  },
  purchase: {
    icon: <HiOutlineShoppingCart />,
    color: "var(--color-success)",
    label: "Purchase",
  },
  spend: {
    icon: <HiOutlineSparkles />,
    color: "var(--color-magenta-glow)",
    label: "Spend",
  },
  "admin-adjust": {
    icon: <HiOutlineAdjustments />,
    color: "var(--color-violet-glow)",
    label: "Admin Adjustment",
  },
  refund: {
    icon: <HiOutlineReceiptRefund />,
    color: "var(--color-warning)",
    label: "Refund",
  },
};

const UserCreditHistoryTable = ({ transactions = [] }) => {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12 card">
        <p className="text-[var(--color-text-muted)]">No transactions yet.</p>
      </div>
    );
  }

  return (
    <div className="card overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-[var(--color-surface-1)] border-b border-[var(--color-border-soft)]">
            <Th>Type</Th>
            <Th>Description</Th>
            <Th align="right">Amount</Th>
            <Th align="right">Balance</Th>
            <Th>Date</Th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t, i) => {
            const meta = TYPE_META[t.type] || TYPE_META.spend;
            const positive = t.amount > 0;
            return (
              <motion.tr
                key={t._id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                className="border-b border-[var(--color-border-soft)] last:border-0 hover:bg-white/[0.02] transition-colors"
              >
                <Td>
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-semibold"
                    style={{ color: meta.color }}
                  >
                    {meta.icon} {meta.label}
                  </span>
                </Td>
                <Td className="text-[var(--color-text-muted)] max-w-md truncate">
                  {t.description || "—"}
                </Td>
                <Td align="right">
                  <span
                    className={`font-bold tabular-nums ${
                      positive
                        ? "text-[var(--color-success)]"
                        : "text-[var(--color-magenta-glow)]"
                    }`}
                  >
                    {formatCredits(t.amount, {
                      signed: true,
                      withSuffix: false,
                    })}
                  </span>
                </Td>
                <Td
                  align="right"
                  className="text-white font-medium tabular-nums"
                >
                  {formatCredits(t.balanceAfter, { withSuffix: false })}
                </Td>
                <Td className="text-[var(--color-text-muted)]">
                  {formatDateTime(t.createdAt)}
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

export default UserCreditHistoryTable;
