// Paginated, searchable, status-filterable user table.

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineUser,
  HiOutlineEye,
  HiOutlineBan,
  HiOutlineCheckCircle,
} from "react-icons/hi";

import { formatDate } from "../../utils/formatDate";
import { formatCredits } from "../../utils/formatCredits";

const UserTable = ({ users = [], onToggleStatus }) => {
  if (users.length === 0) {
    return (
      <div className="text-center py-16 card">
        <HiOutlineUser className="mx-auto text-5xl text-[var(--color-text-dim)] mb-3" />
        <p className="text-[var(--color-text-muted)]">
          No users match your filters.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Desktop table */}
      <div className="hidden md:block card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[var(--color-surface-1)] border-b border-[var(--color-border-soft)]">
              <Th>User</Th>
              <Th>Email</Th>
              <Th>Credits</Th>
              <Th>Status</Th>
              <Th>Joined</Th>
              <Th align="right">Actions</Th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <motion.tr
                key={u._id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="border-b border-[var(--color-border-soft)] last:border-0 hover:bg-white/[0.02] transition-colors"
              >
                <Td>
                  <UserCell user={u} />
                </Td>
                <Td className="text-[var(--color-text-muted)]">{u.email}</Td>
                <Td>
                  <span className="text-[var(--color-cyan-glow)] font-semibold tabular-nums">
                    {formatCredits(u.credits, { withSuffix: false })}
                  </span>
                </Td>
                <Td>
                  <StatusBadge isActive={u.isActive} />
                </Td>
                <Td className="text-[var(--color-text-muted)]">
                  {formatDate(u.createdAt)}
                </Td>
                <Td align="right">
                  <div className="flex items-center justify-end gap-1.5">
                    <Link
                      to={`/admin/users/${u._id}`}
                      className="p-2 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-violet-glow)] hover:bg-[var(--color-violet-glow)]/10 transition-colors"
                      aria-label="View user"
                    >
                      <HiOutlineEye />
                    </Link>
                    <button
                      onClick={() => onToggleStatus?.(u)}
                      className={`p-2 rounded-lg transition-colors ${
                        u.isActive
                          ? "text-[var(--color-magenta-glow)] hover:bg-[var(--color-magenta-glow)]/10"
                          : "text-[var(--color-success)] hover:bg-[var(--color-success)]/10"
                      }`}
                      aria-label={u.isActive ? "Disable" : "Enable"}
                    >
                      {u.isActive ? <HiOutlineBan /> : <HiOutlineCheckCircle />}
                    </button>
                  </div>
                </Td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="md:hidden space-y-3">
        {users.map((u) => (
          <div key={u._id} className="card p-4">
            <div className="flex items-start justify-between gap-3 mb-3">
              <UserCell user={u} />
              <StatusBadge isActive={u.isActive} />
            </div>
            <div className="flex items-center justify-between text-sm text-[var(--color-text-muted)] mb-3">
              <span className="truncate">{u.email}</span>
              <span className="shrink-0 text-[var(--color-cyan-glow)] font-semibold">
                {formatCredits(u.credits, { withSuffix: false })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Link
                to={`/admin/users/${u._id}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm bg-[var(--color-violet-glow)]/15 text-[var(--color-violet-glow)]"
              >
                <HiOutlineEye /> View
              </Link>
              <button
                onClick={() => onToggleStatus?.(u)}
                className={`px-3 py-2 rounded-lg text-sm ${
                  u.isActive
                    ? "bg-[var(--color-magenta-glow)]/15 text-[var(--color-magenta-glow)]"
                    : "bg-[var(--color-success)]/15 text-[var(--color-success)]"
                }`}
              >
                {u.isActive ? "Disable" : "Enable"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

const UserCell = ({ user }) => (
  <div className="flex items-center gap-3 min-w-0">
    <div className="w-10 h-10 rounded-full overflow-hidden bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] flex items-center justify-center text-[var(--color-violet-glow)] shrink-0">
      {user.profilePhoto?.url ? (
        <img
          src={user.profilePhoto.url}
          alt={user.name}
          className="w-full h-full object-cover"
        />
      ) : (
        <HiOutlineUser />
      )}
    </div>
    <div className="min-w-0">
      <p className="font-semibold text-white truncate">{user.name}</p>
      <p className="text-xs text-[var(--color-text-dim)] truncate md:hidden">
        {user.email}
      </p>
    </div>
  </div>
);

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

const Th = ({ children, align = "left" }) => (
  <th
    className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3"
    style={{ textAlign: align }}
  >
    {children}
  </th>
);

const Td = ({ children, className = "", align = "left" }) => (
  <td className={`px-4 py-4 text-sm ${className}`} style={{ textAlign: align }}>
    {children}
  </td>
);

export default UserTable;
