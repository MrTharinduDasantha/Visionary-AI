// Fixed sidebar on desktop, slide-in drawer on mobile.

import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineHome,
  HiOutlineUsers,
  HiOutlineCpuChip,
} from "react-icons/hi2";
import {
  HiOutlineX,
  HiOutlineCurrencyDollar,
  HiOutlineCreditCard,
  HiOutlineShieldExclamation,
  HiOutlineCog,
  HiOutlineGift,
} from "react-icons/hi";

import logo from "../../assets/logo.png";

const NAV_LINKS = [
  { to: "/admin/dashboard", label: "Dashboard", icon: <HiOutlineHome /> },
  { to: "/admin/users", label: "Users", icon: <HiOutlineUsers /> },
  { to: "/admin/ai-config", label: "AI Config", icon: <HiOutlineCpuChip /> },
  {
    to: "/admin/pricing",
    label: "Pricing Rules",
    icon: <HiOutlineCurrencyDollar />,
  },
  { to: "/admin/packages", label: "Credit Packages", icon: <HiOutlineGift /> },
  { to: "/admin/payments", label: "Payments", icon: <HiOutlineCreditCard /> },
  {
    to: "/admin/moderation",
    label: "Moderation",
    icon: <HiOutlineShieldExclamation />,
  },
  { to: "/admin/settings", label: "Settings", icon: <HiOutlineCog /> },
];

const AdminSidebar = ({ open, onClose }) => {
  // Shared sidebar body — used for both mobile drawer and desktop fixed
  const SidebarBody = (
    <div className="h-full flex flex-col bg-[var(--color-bg-midnight)] border-r border-[var(--color-border-soft)]">
      {/* Brand */}
      <div className="flex items-center justify-between p-5 border-b border-[var(--color-border-soft)]">
        <Link to="/admin/dashboard" className="flex items-center gap-2.5">
          <img src={logo} alt="Visionary AI" className="h-9" />
          <span className="text-lg font-bold text-gradient">Visionary AI</span>
        </Link>
        <button
          onClick={onClose}
          className="lg:hidden p-2 rounded-lg text-[var(--color-text-muted)] hover:text-white hover:bg-white/5"
          aria-label="Close sidebar"
        >
          <HiOutlineX className="text-xl" />
        </button>
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {NAV_LINKS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) =>
              `relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "text-white bg-gradient-to-r from-[var(--color-violet-glow)]/20 to-[var(--color-magenta-glow)]/10"
                  : "text-[var(--color-text-muted)] hover:text-white hover:bg-white/5"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="adminActiveIndicator"
                    className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full"
                    style={{
                      background:
                        "linear-gradient(180deg, var(--color-violet-glow), var(--color-magenta-glow))",
                    }}
                  />
                )}
                <span
                  className={`text-lg ${
                    isActive
                      ? "text-[var(--color-violet-glow)]"
                      : "text-[var(--color-text-muted)]"
                  }`}
                >
                  {item.icon}
                </span>
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer note */}
      <div className="p-4 border-t border-[var(--color-border-soft)]">
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)] mb-1">
          Administrator Console
        </p>
        <p className="text-xs text-[var(--color-text-muted)]">
          v1.0.0 · Production
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop — fixed at left */}
      <aside className="hidden lg:block fixed top-0 left-0 bottom-0 w-72 z-30">
        {SidebarBody}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 w-72 z-50 lg:hidden"
            >
              {SidebarBody}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default AdminSidebar;
