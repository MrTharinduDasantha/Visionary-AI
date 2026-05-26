// Sticky blur-glass nav. Adapts to logged-in / logged-out users.

import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiMenuAlt3,
  HiX,
  HiOutlineUser,
  HiOutlineLogout,
  HiOutlinePhotograph,
  HiOutlineCreditCard,
  HiOutlineClock,
  HiOutlineSparkles,
} from "react-icons/hi";

import logo from "../../assets/logo.png";
import { useAuth } from "../../hooks/useAuth";
import { logoutUser } from "../../app/features/authSlice";
import CreditChip from "./CreditChip";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/showcase", label: "Showcase" },
  { to: "/community", label: "Community" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Toggle blur intensity on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#08070d]/85 backdrop-blur-xl border-[var(--color-border-soft)]"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/">
          <img src={logo} alt="Visionary AI" className="h-10 sm:h-12 w-auto" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive
                    ? "text-[var(--color-violet-glow)] bg-[var(--color-violet-glow)]/10"
                    : "text-[var(--color-text-muted)] hover:text-white hover:bg-white/5"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <CreditChip />

              <Link
                to="/generate"
                className="hidden sm:inline-flex btn-primary !py-2 !px-4 !text-sm"
              >
                <HiOutlineSparkles className="text-lg" />
                <span className="hidden md:inline">Create</span>
              </Link>

              {/* Avatar dropdown */}
              <div className="relative">
                <button
                  onClick={() => setMenuOpen((o) => !o)}
                  className="w-10 h-10 rounded-full overflow-hidden border-2 border-[var(--color-violet-glow)]/40 hover:border-[var(--color-violet-glow)] transition-all"
                >
                  {user?.profilePhoto?.url ? (
                    <img
                      src={user.profilePhoto.url}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[var(--color-surface-2)] text-[var(--color-violet-glow)]">
                      <HiOutlineUser className="text-xl" />
                    </div>
                  )}
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setMenuOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.96 }}
                        transition={{ duration: 0.18 }}
                        className="absolute right-0 mt-3 w-60 glass-card rounded-2xl overflow-hidden shadow-xl z-50"
                      >
                        <div className="px-4 py-3 border-b border-[var(--color-border-soft)]">
                          <p className="font-semibold truncate">{user?.name}</p>
                          <p className="text-xs text-[var(--color-text-muted)] truncate">
                            {user?.email}
                          </p>
                        </div>
                        <div className="py-1">
                          <MenuLink
                            to="/profile"
                            icon={<HiOutlineUser />}
                            label="Profile"
                            onClick={() => setMenuOpen(false)}
                          />
                          <MenuLink
                            to="/gallery"
                            icon={<HiOutlinePhotograph />}
                            label="My Gallery"
                            onClick={() => setMenuOpen(false)}
                          />
                          <MenuLink
                            to="/credits"
                            icon={<HiOutlineCreditCard />}
                            label="Credits"
                            onClick={() => setMenuOpen(false)}
                          />
                          <MenuLink
                            to="/history"
                            icon={<HiOutlineClock />}
                            label="History"
                            onClick={() => setMenuOpen(false)}
                          />
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-[var(--color-magenta-glow)] hover:bg-white/5 transition-colors"
                          >
                            <HiOutlineLogout /> Logout
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden sm:inline-flex text-sm text-[var(--color-text-muted)] hover:text-white px-4 py-2 transition-colors"
              >
                Login
              </Link>
              <Link to="/register" className="btn-primary !py-2 !px-4 !text-sm">
                Get Started
              </Link>
            </>
          )}

          {/* Mobile burger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 text-white"
            aria-label="Open menu"
          >
            <HiMenuAlt3 className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-[var(--color-bg-midnight)] border-l border-[var(--color-border-soft)] z-50 lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-[var(--color-border-soft)]">
                <span className="text-gradient font-bold">Menu</span>
                <button onClick={() => setMobileOpen(false)} className="p-2">
                  <HiX className="text-2xl" />
                </button>
              </div>
              <div className="flex-1 py-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block px-6 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "text-[var(--color-violet-glow)] bg-[var(--color-violet-glow)]/10"
                          : "text-[var(--color-text-muted)] hover:text-white"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                {isAuthenticated && (
                  <Link
                    to="/generate"
                    onClick={() => setMobileOpen(false)}
                    className="block px-6 py-3 text-[var(--color-violet-glow)] font-semibold"
                  >
                    ✨ Create
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const MenuLink = ({ to, icon, label, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--color-text-pearl)] hover:bg-white/5 transition-colors"
  >
    <span className="text-lg text-[var(--color-violet-glow)]">{icon}</span>
    {label}
  </Link>
);

export default Navbar;
