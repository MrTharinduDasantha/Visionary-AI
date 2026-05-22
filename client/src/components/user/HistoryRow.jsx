// One row in the generation history list.

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlinePhotograph,
  HiOutlineSparkles,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineClock,
  HiOutlinePencilAlt,
  HiOutlineArrowsExpand,
} from "react-icons/hi";

import { formatDateTime, formatRelative } from "../../utils/formatDate";
import { formatCredits } from "../../utils/formatCredits";

// Icon + label for each generation type
const TYPE_META = {
  "text-to-image": { icon: <HiOutlineSparkles />, label: "Text-to-Image" },
  variation: { icon: <HiOutlinePhotograph />, label: "Variation" },
  edit: { icon: <HiOutlinePencilAlt />, label: "Inpainting" },
  upscale: { icon: <HiOutlineArrowsExpand />, label: "Upscale" },
};

// Status pill colors
const STATUS_META = {
  completed: {
    icon: <HiOutlineCheckCircle />,
    color: "var(--color-success)",
    label: "Completed",
  },
  failed: {
    icon: <HiOutlineXCircle />,
    color: "var(--color-danger)",
    label: "Failed",
  },
  processing: {
    icon: <HiOutlineClock />,
    color: "var(--color-warning)",
    label: "Processing",
  },
  pending: {
    icon: <HiOutlineClock />,
    color: "var(--color-warning)",
    label: "Pending",
  },
};

const HistoryRow = ({ generation }) => {
  const type = TYPE_META[generation.type] || TYPE_META["text-to-image"];
  const status = STATUS_META[generation.status] || STATUS_META.completed;
  const thumb = generation.images?.[0]?.cloudinary?.url;

  return (
    <motion.div
      whileHover={{ x: 4 }}
      transition={{ duration: 0.2 }}
      className="card p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
    >
      {/* Thumb */}
      <Link
        to={
          generation.images?.[0] ? `/gallery/${generation.images[0]._id}` : "#"
        }
        className="w-full sm:w-20 h-32 sm:h-20 rounded-xl overflow-hidden bg-[var(--color-surface-1)] flex items-center justify-center shrink-0"
      >
        {thumb ? (
          <img src={thumb} alt="" className="w-full h-full object-cover" />
        ) : (
          <span className="text-2xl text-[var(--color-text-dim)]">
            {type.icon}
          </span>
        )}
      </Link>

      {/* Main */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-violet-glow)] uppercase tracking-wider">
            {type.icon} {type.label}
          </span>
          <span className="text-[var(--color-text-dim)] text-xs">·</span>
          <span
            className="text-xs text-[var(--color-text-dim)]"
            title={formatDateTime(generation.createdAt)}
          >
            {formatRelative(generation.createdAt)}
          </span>
        </div>

        <p className="text-sm text-white line-clamp-2 mb-2">
          {generation.promptOriginal || "—"}
        </p>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--color-text-muted)]">
          <span
            className="inline-flex items-center gap-1"
            style={{ color: status.color }}
          >
            {status.icon} {status.label}
          </span>
          {generation.count > 0 && (
            <span>
              {generation.count} image{generation.count > 1 ? "s" : ""}
            </span>
          )}
          <span className="text-[var(--color-cyan-glow)]">
            {formatCredits(generation.cost)}
          </span>
          <span className="text-[var(--color-text-dim)] font-mono text-[10px]">
            {generation.generationId}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default HistoryRow;
