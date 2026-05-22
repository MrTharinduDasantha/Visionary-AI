// User management — search, filter by status, paginate, toggle status.

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineSearch, HiOutlineUsers } from "react-icons/hi";
import { toast } from "react-toastify";

import { adminUserAPI } from "../../api/adminUser.api";
import { useDebounce } from "../../hooks/useDebounce";
import UserTable from "../../components/admin/UserTable";
import Loader from "../../components/common/Loader";

const STATUS_FILTERS = [
  { value: "", label: "All" },
  { value: "active", label: "Active" },
  { value: "disabled", label: "Disabled" },
];

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 400);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await adminUserAPI.list({
        search: debouncedSearch,
        status,
        page,
        limit: 15,
      });
      setUsers(res.data.data.users);
      setPagination(res.data.data.pagination);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, status, page]);

  // Reset to page 1 when search/status changes
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, status]);

  const handleToggleStatus = async (user) => {
    try {
      await adminUserAPI.toggleStatus(user._id, !user.isActive);
      toast.success(`Account ${user.isActive ? "disabled" : "enabled"}.`);
      // Update local state instead of refetching
      setUsers((list) =>
        list.map((u) =>
          u._id === user._id ? { ...u, isActive: !u.isActive } : u,
        ),
      );
    } catch {
      /* axios toast */
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-1">Users</h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            {pagination?.total !== undefined
              ? `${pagination.total} total user${pagination.total === 1 ? "" : "s"}`
              : "Manage every account on the platform."}
          </p>
        </div>
        <HiOutlineUsers className="text-3xl text-[var(--color-violet-glow)] hidden sm:block" />
      </motion.div>

      {/* Toolbar */}
      <div className="glass-card rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] text-lg" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] text-white placeholder-[var(--color-text-dim)] focus:border-[var(--color-violet-glow)] outline-none transition"
          />
        </div>

        <div className="flex bg-[var(--color-surface-1)] rounded-xl p-1">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatus(f.value)}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-all whitespace-nowrap ${
                status === f.value
                  ? "bg-[var(--color-violet-glow)]/20 text-[var(--color-violet-glow)]"
                  : "text-[var(--color-text-muted)] hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {loading ? (
        <Loader />
      ) : (
        <>
          <UserTable users={users} onToggleStatus={handleToggleStatus} />

          {pagination && pagination.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: pagination.totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className="w-9 h-9 rounded-lg text-sm font-semibold transition-all"
                  style={{
                    background:
                      pagination.page === i + 1
                        ? "linear-gradient(135deg, var(--color-violet-glow), var(--color-magenta-glow))"
                        : "var(--color-surface-2)",
                    color:
                      pagination.page === i + 1
                        ? "white"
                        : "var(--color-text-muted)",
                  }}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default UsersPage;
