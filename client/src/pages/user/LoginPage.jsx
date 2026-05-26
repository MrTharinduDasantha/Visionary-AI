// Login form with auth-bg side panel.

import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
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
} from "react-icons/hi";
import { toast } from "react-toastify";

import { loginUser } from "../../app/features/authSlice";
import { useAuth } from "../../hooks/useAuth";
import authBg from "../../assets/auth-bg.jpg";

const schema = yup.object({
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "At least 6 characters")
    .required("Password is required"),
});

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // Redirect away if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      const dest = location.state?.from || "/generate";
      navigate(dest, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await dispatch(loginUser(data)).unwrap();
      toast.success("Welcome back! ✨");
      const dest = location.state?.from || "/generate";
      navigate(dest, { replace: true });
    } catch {
      /* axios + slice already toast */
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] grid grid-cols-1 lg:grid-cols-2">
      {/* Form side */}
      <div className="flex items-center justify-center px-4 sm:px-8 py-10 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            Welcome back ✨
          </h1>
          <p className="text-[var(--color-text-muted)] mb-8">
            Sign in to continue creating.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Field
              label="Email"
              icon={<HiOutlineMail />}
              error={errors.email?.message}
            >
              <input
                type="email"
                {...register("email")}
                placeholder="you@example.com"
                className="input-field pl-10"
              />
            </Field>

            <Field
              label="Password"
              icon={<HiOutlineLockClosed />}
              error={errors.password?.message}
            >
              <input
                type={showPwd ? "text" : "password"}
                {...register("password")}
                placeholder="••••••••"
                className="input-field pl-10 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPwd((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-white"
              >
                {showPwd ? <HiOutlineEyeOff /> : <HiOutlineEye />}
              </button>
            </Field>

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm text-[var(--color-violet-glow)] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="mt-8 text-sm text-center text-[var(--color-text-muted)]">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-[var(--color-violet-glow)] hover:underline font-semibold"
            >
              Create one
            </Link>
          </p>

          <div className="mt-6 pt-5 border-t border-[var(--color-border-soft)] text-center">
            <Link
              to="/admin/login"
              className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors"
            >
              Admin Console →
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Image side (hidden on mobile) */}
      <div className="hidden lg:block relative">
        <img
          src={authBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-bg-deep)]/95 via-[var(--color-bg-deep)]/50 to-transparent" />
        <div className="relative h-full flex items-end p-10">
          <div>
            <h2 className="text-3xl xl:text-4xl font-bold mb-3 text-white">
              Imagine. Type. <span className="text-gradient">Create.</span>
            </h2>
            <p className="text-[var(--color-text-muted)]">
              Where a single sentence becomes a stunning image.
            </p>
          </div>
        </div>
      </div>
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

export default LoginPage;
