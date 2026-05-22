// Admin shell: sidebar + topbar + content area.
// (AdminSidebar component will be built in a later stage; this layout expects it at components/admin/AdminSidebar.jsx.)

import { useState } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { HiMenu, HiOutlineLogout, HiOutlineUser } from "react-icons/hi";
import { motion } from "framer-motion";

import { useAuth } from "../hooks/useAuth";
import { logoutUser } from "../app/features/authSlice";

import AdminSidebar from "../components/admin/AdminSidebar";

const AdminLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-deep)] text-[var(--color-text-pearl)]">
      {/* Sidebar (mobile drawer + desktop fixed) */}
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main column */}
      <div className="lg:pl-72">
        {/* Topbar */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 sm:px-6 bg-[var(--color-bg-base)]/85 backdrop-blur-xl border-b border-[var(--color-border-soft)]"
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/5"
              aria-label="Open sidebar"
            >
              <HiMenu className="text-2xl" />
            </button>
            <Link
              to="/admin/dashboard"
              className="text-gradient font-bold text-lg"
            >
              Visionary AI · Admin
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end leading-tight">
              <span className="text-sm font-semibold">{user?.name}</span>
              <span className="text-xs text-[var(--color-text-muted)]">
                Administrator
              </span>
            </div>
            <div className="w-9 h-9 rounded-full bg-[var(--color-surface-2)] border border-[var(--color-violet-glow)]/40 flex items-center justify-center text-[var(--color-violet-glow)]">
              <HiOutlineUser />
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg text-[var(--color-magenta-glow)] hover:bg-white/5"
              aria-label="Logout"
            >
              <HiOutlineLogout className="text-xl" />
            </button>
          </div>
        </motion.header>

        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
