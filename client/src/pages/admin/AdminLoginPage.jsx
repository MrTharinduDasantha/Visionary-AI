// Admin-only login. Credentials must match the .env values seeded on the server.

import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineShieldCheck,
} from "react-icons/hi";
import { toast } from "react-toastify";

import { adminLoginThunk } from "../../app/features/authSlice";
import { useAuth } from "../../hooks/useAuth";
import ThemeGlow from "../../components/common/ThemeGlow";
import logo from "../../assets/logo.png";

const schema = yup.object({
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup.string().required("Password is required"),
});

const AdminLoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  // Redirect if already authenticated as admin
  useEffect(() => {
    if (isAuthenticated && isAdmin) {
      navigate("/admin/dashboard", { replace: true });
    }
  }, [isAuthenticated, isAdmin, navigate]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await dispatch(adminLoginThunk(data)).unwrap();
      toast.success("Welcome back, Admin 👑");
      navigate("/admin/dashboard", { replace: true });
    } catch {
      /* slice handles error */
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-10 bg-[var(--color-bg-deep)]">
      <ThemeGlow />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        {/* Branding */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <img src={logo} alt="Visionary AI" className="h-10" />
            <span className="text-xl font-bold text-gradient">
              Visionary AI
            </span>
          </Link>
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider"
            style={{
              background:
                "linear-gradient(90deg, var(--color-violet-glow), var(--color-magenta-glow))",
              color: "white",
            }}
          >
            <HiOutlineShieldCheck /> Administrator
          </div>
        </div>

        {/* Form card */}
        <div className="card p-6 sm:p-8 lg:p-10">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-center">
            Admin <span className="text-gradient">Sign In</span>
          </h1>
          <p className="text-sm text-center text-[var(--color-text-muted)] mb-7">
            Restricted access. Authorized personnel only.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Field
              label="Admin Email"
              icon={<HiOutlineMail />}
              error={errors.email?.message}
            >
              <input
                type="email"
                {...register("email")}
                placeholder="admin@visionary-ai.com"
                className="input-field pl-10"
                autoComplete="email"
              />
            </Field>

            <Field
              label="Admin Password"
              icon={<HiOutlineLockClosed />}
              error={errors.password?.message}
            >
              <input
                type={showPwd ? "text" : "password"}
                {...register("password")}
                placeholder="••••••••"
                className="input-field pl-10 pr-12"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPwd((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-white"
              >
                {showPwd ? <HiOutlineEyeOff /> : <HiOutlineEye />}
              </button>
            </Field>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? "Signing in..." : "Sign In to Admin Console"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[var(--color-border-soft)] text-center">
            <Link
              to="/"
              className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors"
            >
              ← Back to main site
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Field = ({ label, icon, children, error }) => (
  <div>
    <label className="block text-sm font-medium text-white mb-2">{label}</label>
    <div className="relative">
      {icon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] text-lg">
          {icon}
        </span>
      )}
      {children}
    </div>
    {error && (
      <p className="mt-1.5 text-xs text-[var(--color-magenta-glow)]">{error}</p>
    )}
  </div>
);

export default AdminLoginPage;
