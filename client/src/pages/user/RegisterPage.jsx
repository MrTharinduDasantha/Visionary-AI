// Registration form with profile photo upload, name, email, password.

import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineUser,
  HiOutlineCamera,
  HiOutlineEye,
  HiOutlineEyeOff,
} from "react-icons/hi";
import { toast } from "react-toastify";

import { registerUser } from "../../app/features/authSlice";
import { useAuth } from "../../hooks/useAuth";
import authBg from "../../assets/auth-bg.jpg";

const schema = yup.object({
  name: yup
    .string()
    .min(2, "At least 2 characters")
    .required("Name is required"),
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "At least 6 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
});

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [confirmShowPwd, setConfirmShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (isAuthenticated) navigate("/generate", { replace: true });
  }, [isAuthenticated, navigate]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("name", data.name);
      fd.append("email", data.email);
      fd.append("password", data.password);
      if (photo) fd.append("profilePhoto", photo);
      await dispatch(registerUser(fd)).unwrap();
      toast.success("Welcome to Visionary AI 🎉");
      navigate("/generate", { replace: true });
    } catch {
      /* slice toasts */
    } finally {
      setLoading(false);
    }
  };

  const handlePhoto = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setPhoto(f);
    setPreview(URL.createObjectURL(f));
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] grid grid-cols-1 lg:grid-cols-2">
      <div className="flex items-center justify-center px-4 sm:px-8 py-10 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            Create your account ✨
          </h1>
          <p className="text-[var(--color-text-muted)] mb-8">
            Start with free credits, no card required.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Profile photo */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-dashed flex items-center justify-center transition-all"
                style={{
                  borderColor: preview
                    ? "var(--color-violet-glow)"
                    : "var(--color-border-soft)",
                  background: "var(--color-surface-1)",
                }}
              >
                {preview ? (
                  <img
                    src={preview}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <HiOutlineCamera className="text-2xl text-[var(--color-text-muted)]" />
                )}
              </button>
              <div className="text-sm">
                <p className="font-semibold text-white">Profile photo</p>
                <p className="text-[var(--color-text-muted)] text-xs">
                  Optional · JPG/PNG, &lt;10MB
                </p>
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handlePhoto}
                className="hidden"
              />
            </div>

            <Field
              label="Name"
              icon={<HiOutlineUser />}
              error={errors.name?.message}
            >
              <input
                type="text"
                {...register("name")}
                placeholder="Your name"
                className="input-field pl-10"
              />
            </Field>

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
                type={confirmShowPwd ? "text" : "password"}
                {...register("confirmPassword")}
                placeholder="Re-enter password"
                className="input-field pl-10"
              />
              <button
                type="button"
                onClick={() => setConfirmShowPwd((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-white"
              >
                {confirmShowPwd ? <HiOutlineEyeOff /> : <HiOutlineEye />}
              </button>
            </Field>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-8 text-sm text-center text-[var(--color-text-muted)]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[var(--color-violet-glow)] hover:underline font-semibold"
            >
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>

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
              Join thousands of <span className="text-gradient">creators</span>.
            </h2>
            <p className="text-[var(--color-text-muted)]">
              Get free credits the moment you sign up.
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

export default RegisterPage;
