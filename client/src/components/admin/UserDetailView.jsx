// Full user profile card with quick stats and account controls.

import { motion } from "framer-motion";
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlineCalendar,
  HiOutlineLightningBolt,
  HiOutlineShoppingCart,
  HiOutlinePhotograph,
  HiOutlineSparkles,
  HiOutlineBan,
  HiOutlineCheckCircle,
  HiOutlineAdjustments,
} from "react-icons/hi";

import { formatDate, formatDateTime } from "../../utils/formatDate";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatCredits } from "../../utils/formatCredits";

const UserDetailView = ({
  user,
  stats,
  onAdjustCredits,
  onToggleStatus,
  isLoading,
}) => {
  if (!user) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 sm:p-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6 mb-8 pb-8 border-b border-[var(--color-border-soft)]">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] flex items-center justify-center text-[var(--color-violet-glow)] shrink-0">
          {user.profilePhoto?.url ? (
            <img
              src={user.profilePhoto.url}
              alt={user.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <HiOutlineUser className="text-4xl" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {user.name}
            </h2>
            <StatusBadge isActive={user.isActive} />
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-[var(--color-text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <HiOutlineMail /> {user.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HiOutlineCalendar /> Joined {formatDate(user.createdAt)}
            </span>
            {user.lastLogin && (
              <span className="inline-flex items-center gap-1.5">
                Last login {formatDateTime(user.lastLogin)}
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-2 shrink-0">
          <button
            onClick={onAdjustCredits}
            disabled={isLoading}
            className="btn-ghost !py-2 !px-4 !text-sm"
          >
            <HiOutlineAdjustments /> Adjust Credits
          </button>
          <button
            onClick={onToggleStatus}
            disabled={isLoading}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all ${
              user.isActive
                ? "bg-[var(--color-magenta-glow)]/15 text-[var(--color-magenta-glow)] hover:bg-[var(--color-magenta-glow)]/25"
                : "bg-[var(--color-success)]/15 text-[var(--color-success)] hover:bg-[var(--color-success)]/25"
            }`}
          >
            {user.isActive ? <HiOutlineBan /> : <HiOutlineCheckCircle />}
            {user.isActive ? "Disable" : "Enable"}
          </button>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat
          icon={<HiOutlineLightningBolt />}
          label="Current Balance"
          value={formatCredits(user.credits, { withSuffix: false })}
          unit="credits"
          accent="cyan"
        />
        <Stat
          icon={<HiOutlineSparkles />}
          label="Generations"
          value={stats?.generationCount ?? 0}
          accent="violet"
        />
        <Stat
          icon={<HiOutlinePhotograph />}
          label="Images Created"
          value={stats?.imageCount ?? 0}
          accent="magenta"
        />
        <Stat
          icon={<HiOutlineShoppingCart />}
          label="Total Spent"
          value={formatCurrency(stats?.totalPaid ?? 0)}
          accent="cyan"
        />
      </div>
    </motion.div>
  );
};

const Stat = ({ icon, label, value, unit, accent }) => {
  const colors = {
    violet: "var(--color-violet-glow)",
    cyan: "var(--color-cyan-glow)",
    magenta: "var(--color-magenta-glow)",
  };
  return (
    <div className="rounded-xl p-4 bg-[var(--color-surface-1)] border border-[var(--color-border-soft)]">
      <div className="text-lg mb-2" style={{ color: colors[accent] }}>
        {icon}
      </div>
      <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-1">
        {label}
      </p>
      <p className="text-xl font-bold text-white tabular-nums">
        {value}
        {unit && (
          <span className="text-xs font-normal text-[var(--color-text-muted)] ml-1">
            {unit}
          </span>
        )}
      </p>
    </div>
  );
};

const StatusBadge = ({ isActive }) => (
  <span
    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
    style={{
      background: isActive
        ? "rgba(16, 185, 129, 0.15)"
        : "rgba(239, 68, 68, 0.15)",
      color: isActive ? "var(--color-success)" : "var(--color-danger)",
    }}
  >
    <span
      className="w-1.5 h-1.5 rounded-full"
      style={{
        background: isActive ? "var(--color-success)" : "var(--color-danger)",
      }}
    />
    {isActive ? "Active" : "Disabled"}
  </span>
);

export default UserDetailView;
