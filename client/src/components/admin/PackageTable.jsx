// Compact table of credit packages with edit / delete actions.

import { motion } from "framer-motion";
import {
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineSparkles,
} from "react-icons/hi";

import { formatCurrency } from "../../utils/formatCurrency";
import { formatCredits } from "../../utils/formatCredits";

const PackageTable = ({ packages = [], onEdit, onDelete }) => {
  if (packages.length === 0) {
    return (
      <div className="text-center py-12 card">
        <p className="text-[var(--color-text-muted)]">
          No packages yet. Click "Create Package" to add one.
        </p>
      </div>
    );
  }

  return (
    <div className="card overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-[var(--color-surface-1)] border-b border-[var(--color-border-soft)]">
            <Th>Name</Th>
            <Th>Credits</Th>
            <Th>Price</Th>
            <Th>Status</Th>
            <Th>Order</Th>
            <Th align="right">Actions</Th>
          </tr>
        </thead>
        <tbody>
          {packages.map((p, i) => (
            <motion.tr
              key={p._id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="border-b border-[var(--color-border-soft)] last:border-0 hover:bg-white/[0.02]"
            >
              <Td>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white">{p.name}</span>
                  {p.bestValue && (
                    <span
                      className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase text-white"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--color-violet-glow), var(--color-magenta-glow))",
                      }}
                    >
                      <HiOutlineSparkles /> Best
                    </span>
                  )}
                </div>
                {p.description && (
                  <p className="text-xs text-[var(--color-text-dim)] mt-0.5 line-clamp-1 max-w-md">
                    {p.description}
                  </p>
                )}
              </Td>
              <Td>
                <span className="text-[var(--color-cyan-glow)] font-semibold tabular-nums">
                  {formatCredits(p.credits, { withSuffix: false })}
                </span>
              </Td>
              <Td className="font-semibold tabular-nums">
                {formatCurrency(p.price, p.currency)}
              </Td>
              <Td>
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: p.isActive
                      ? "rgba(16, 185, 129, 0.15)"
                      : "rgba(107, 98, 133, 0.15)",
                    color: p.isActive
                      ? "var(--color-success)"
                      : "var(--color-text-dim)",
                  }}
                >
                  {p.isActive ? "Active" : "Hidden"}
                </span>
              </Td>
              <Td className="text-[var(--color-text-muted)] tabular-nums">
                #{p.displayOrder || 0}
              </Td>
              <Td align="right">
                <div className="flex items-center justify-end gap-1.5">
                  <button
                    onClick={() => onEdit?.(p)}
                    className="p-2 rounded-lg text-[var(--color-violet-glow)] hover:bg-[var(--color-violet-glow)]/10 transition-colors"
                    aria-label="Edit"
                  >
                    <HiOutlinePencil />
                  </button>
                  <button
                    onClick={() => onDelete?.(p)}
                    className="p-2 rounded-lg text-[var(--color-magenta-glow)] hover:bg-[var(--color-magenta-glow)]/10 transition-colors"
                    aria-label="Delete"
                  >
                    <HiOutlineTrash />
                  </button>
                </div>
              </Td>
            </motion.tr>
          ))}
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

export default PackageTable;
