// Step 3 — set a new password using the verified OTP.

import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineArrowLeft,
} from "react-icons/hi";
import { toast } from "react-toastify";

import { authAPI } from "../../api/auth.api";

const schema = yup.object({
  password: yup
    .string()
    .min(6, "At least 6 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Please confirm"),
});

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { email, otp } = location.state || {};
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // Guard against direct navigation
  useEffect(() => {
    if (!email || !otp) navigate("/forgot-password", { replace: true });
  }, [email, otp, navigate]);

  const onSubmit = async ({ password }) => {
    setLoading(true);
    try {
      await authAPI.resetPassword({ email, otp, newPassword: password });
      toast.success("Password reset successfully. Please log in.");
      navigate("/login", { replace: true });
    } catch {
      /* axios toast */
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md card p-6 sm:p-10"
      >
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white mb-6 transition-colors"
        >
          <HiOutlineArrowLeft /> Back to login
        </Link>

        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          Set a new password
        </h1>
        <p className="text-[var(--color-text-muted)] mb-7 text-sm">
          Pick something secure that you'll remember.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Field
            label="New Password"
            icon={<HiOutlineLockClosed />}
            error={errors.password?.message}
          >
            <input
              type={showPwd ? "text" : "password"}
              {...register("password")}
              placeholder="At least 6 characters"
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

          <Field
            label="Confirm Password"
            icon={<HiOutlineLockClosed />}
            error={errors.confirmPassword?.message}
          >
            <input
              type={showConfirmPwd ? "text" : "password"}
              {...register("confirmPassword")}
              placeholder="Re-enter password"
              className="input-field pl-10"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPwd((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-white"
            >
              {showConfirmPwd ? <HiOutlineEyeOff /> : <HiOutlineEye />}
            </button>
          </Field>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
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

export default ResetPasswordPage;
