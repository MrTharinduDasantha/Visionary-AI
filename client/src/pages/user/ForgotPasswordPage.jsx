// Step 1 of forgot-password flow — request an OTP.

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { HiOutlineMail, HiOutlineArrowLeft } from "react-icons/hi";
import { toast } from "react-toastify";

import { authAPI } from "../../api/auth.api";
import logo from "../../assets/logo.png";

const schema = yup.object({
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
});

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authAPI.forgotPassword(data);
      toast.success("OTP sent to your email.");
      navigate("/verify-otp", { state: { email: data.email } });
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

        <Link to="/" className="inline-flex items-center gap-2 mb-6">
          <img src={logo} alt="Visionary AI" className="h-9" />
          <span className="text-lg font-bold text-gradient">Visionary AI</span>
        </Link>

        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          Forgot your password?
        </h1>
        <p className="text-[var(--color-text-muted)] mb-7 text-sm">
          Enter your email and we'll send you a 6-digit code to reset it.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Email
            </label>
            <div className="relative">
              <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] text-lg" />
              <input
                type="email"
                {...register("email")}
                placeholder="you@example.com"
                className="input-field pl-10"
              />
            </div>
            {errors.email && (
              <p className="mt-1.5 text-xs text-[var(--color-magenta-glow)]">
                {errors.email.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;
