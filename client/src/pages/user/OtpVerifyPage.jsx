// Step 2 — verify the 6-digit OTP.

import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineArrowLeft } from "react-icons/hi";
import { toast } from "react-toastify";

import { authAPI } from "../../api/auth.api";
import logo from "../../assets/logo.png";

const OtpVerifyPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const inputs = useRef([]);

  // Bail if no email in state — user navigated directly
  useEffect(() => {
    if (!email) navigate("/forgot-password", { replace: true });
  }, [email, navigate]);

  // Resend cooldown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleChange = (i, value) => {
    // Only digits
    if (value && !/^\d$/.test(value)) return;
    const next = [...otp];
    next[i] = value;
    setOtp(next);
    if (value && i < 5) inputs.current[i + 1]?.focus();
  };

  const handleKey = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) {
      inputs.current[i - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pasted) return;
    const next = [...otp];
    pasted.split("").forEach((char, idx) => (next[idx] = char));
    setOtp(next);
    inputs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    const code = otp.join("");
    if (code.length !== 6) {
      toast.error("Enter the full 6-digit code.");
      return;
    }

    setLoading(true);
    try {
      await authAPI.verifyOtp({ email, otp: code });
      toast.success("OTP verified.");
      navigate("/reset-password", { state: { email, otp: code } });
    } catch {
      /* axios toast */
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await authAPI.forgotPassword({ email });
      toast.success("New OTP sent.");
      setCooldown(30);
    } catch {
      /* axios toast */
    } finally {
      setResending(false);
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
          to="/forgot-password"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white mb-6 transition-colors"
        >
          <HiOutlineArrowLeft /> Back
        </Link>

        <Link to="/" className="inline-flex items-center gap-2 mb-6">
          <img src={logo} alt="Visionary AI" className="h-9" />
          <span className="text-lg font-bold text-gradient">Visionary AI</span>
        </Link>

        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Enter the code</h1>
        <p className="text-[var(--color-text-muted)] mb-7 text-sm">
          We sent a 6-digit code to{" "}
          <span className="text-white font-medium">{email}</span>. It expires in
          10 minutes.
        </p>

        <form onSubmit={handleSubmit}>
          <div
            className="flex gap-2 justify-between mb-6"
            onPaste={handlePaste}
          >
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => (inputs.current[i] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKey(i, e)}
                className="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold rounded-xl bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] text-white focus:border-[var(--color-violet-glow)] focus:outline-none focus:ring-2 focus:ring-[var(--color-violet-glow)]/20 transition"
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full mb-4"
          >
            {loading ? "Verifying..." : "Verify Code"}
          </button>

          <div className="text-center text-sm">
            <span className="text-[var(--color-text-muted)]">
              Didn't receive it?{" "}
            </span>
            <button
              type="button"
              onClick={handleResend}
              disabled={cooldown > 0 || resending}
              className="text-[var(--color-violet-glow)] hover:underline font-semibold disabled:text-[var(--color-text-dim)] disabled:no-underline"
            >
              {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default OtpVerifyPage;
