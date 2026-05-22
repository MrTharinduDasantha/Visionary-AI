// One row in the credit-transaction list.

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
    label: "Adjustment",
  },
  refund: {
    icon: <HiOutlineReceiptRefund />,
    color: "var(--color-warning)",
    label: "Refund",
  },
};

const CreditTransactionRow = ({ transaction: t }) => {
  const meta = TYPE_META[t.type] || TYPE_META.spend;
  const positive = t.amount > 0;

  return (
    <motion.div
      whileHover={{ x: 3 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-4 p-4 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-1)] hover:border-[var(--color-border-strong)] transition-colors"
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-xl"
        style={{
          background: `${meta.color}1F`, // ~12% opacity
          color: meta.color,
        }}
      >
        {meta.icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-3">
          <p className="font-semibold text-white truncate">{meta.label}</p>
          <p
            className={`font-bold tabular-nums shrink-0 ${
              positive
                ? "text-[var(--color-success)]"
                : "text-[var(--color-magenta-glow)]"
            }`}
          >
            {formatCredits(t.amount, { signed: true })}
          </p>
        </div>
        <div className="flex items-center justify-between gap-3 mt-1">
          <p className="text-xs text-[var(--color-text-muted)] truncate">
            {t.description}
          </p>
          <p className="text-xs text-[var(--color-text-dim)] shrink-0">
            {formatDateTime(t.createdAt)}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default CreditTransactionRow;
