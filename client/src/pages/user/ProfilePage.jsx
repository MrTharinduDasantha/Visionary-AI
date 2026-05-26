// User profile — edit name/photo, change password, delete account.

import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import {
  HiOutlineUser,
  HiOutlineCamera,
  HiOutlineLockClosed,
  HiOutlineTrash,
  HiOutlineCheck,
  HiOutlineEye,
  HiOutlineEyeOff,
} from "react-icons/hi";
import { toast } from "react-toastify";

import { useAuth } from "../../hooks/useAuth";
import { userAPI } from "../../api/user.api";
import { setUser, logoutUser } from "../../app/features/authSlice";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { formatDate } from "../../utils/formatDate";

const ProfilePage = () => {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Profile form
  const [name, setName] = useState(user?.name || "");
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(user?.profilePhoto?.url || "");
  const fileRef = useRef(null);
  const [savingProfile, setSavingProfile] = useState(false);

  // Password form
  const [pwd, setPwd] = useState({ current: "", new: "", confirm: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [savingPwd, setSavingPwd] = useState(false);

  // Delete account
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletePwd, setDeletePwd] = useState("");
  const [deleting, setDeleting] = useState(false);

  // ─── Profile update ───────────────────────────────────────
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const fd = new FormData();
      fd.append("name", name.trim());
      if (photo) fd.append("profilePhoto", photo);
      const res = await userAPI.updateProfile(fd);
      dispatch(setUser(res.data.data.user));
      setPhoto(null);
      toast.success("Profile updated.");
    } catch {
      /* axios toast */
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePhotoSelect = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setPhoto(f);
    setPreview(URL.createObjectURL(f));
  };

  // ─── Password change ──────────────────────────────────────
  const handleChangePwd = async (e) => {
    e.preventDefault();
    if (pwd.new !== pwd.confirm) {
      toast.error("New passwords do not match.");
      return;
    }
    if (pwd.new.length < 6) {
      toast.error("New password must be at least 6 characters.");
      return;
    }
    setSavingPwd(true);
    try {
      await userAPI.changePassword({
        currentPassword: pwd.current,
        newPassword: pwd.new,
      });
      toast.success("Password updated.");
      setPwd({ current: "", new: "", confirm: "" });
    } catch {
      /* axios toast */
    } finally {
      setSavingPwd(false);
    }
  };

  // ─── Account deletion ─────────────────────────────────────
  const handleDelete = async () => {
    if (!deletePwd) {
      toast.error("Enter your password to confirm.");
      return;
    }
    setDeleting(true);
    try {
      await userAPI.deleteAccount({ password: deletePwd });
      toast.success("Account deleted.");
      await dispatch(logoutUser());
      navigate("/", { replace: true });
    } catch {
      /* axios toast */
    } finally {
      setDeleting(false);
      setDeleteOpen(false);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Profile</h1>
        <p className="text-[var(--color-text-muted)] mb-8">
          Manage your account details and security.
        </p>

        {/* PROFILE */}
        <form onSubmit={handleSaveProfile} className="card p-6 sm:p-8 mb-6">
          <h2 className="text-lg font-semibold mb-5">Account details</h2>

          <div className="flex items-center gap-5 mb-6">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-[var(--color-border-soft)] bg-[var(--color-surface-1)] flex items-center justify-center group"
            >
              {preview ? (
                <img
                  src={preview}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <HiOutlineUser className="text-3xl text-[var(--color-text-muted)]" />
              )}
              <div className="absolute inset-0 bg-black/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <HiOutlineCamera className="text-white text-xl" />
              </div>
            </button>
            <div>
              <p className="font-semibold text-white">{user.name}</p>
              <p className="text-sm text-[var(--color-text-muted)]">
                {user.email}
              </p>
              <p className="text-xs text-[var(--color-text-dim)] mt-1">
                Joined {formatDate(user.createdAt)}
              </p>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoSelect}
              className="hidden"
            />
          </div>

          <div className="space-y-4">
            <Field label="Name">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
              />
            </Field>
            <Field label="Email" hint="Email address cannot be changed.">
              <input
                type="email"
                value={user.email}
                disabled
                className="input-field opacity-60 cursor-not-allowed"
              />
            </Field>
          </div>

          <div className="flex justify-end mt-6">
            <button
              type="submit"
              disabled={savingProfile}
              className="btn-primary"
            >
              <HiOutlineCheck /> {savingProfile ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>

        {/* PASSWORD */}
        <form onSubmit={handleChangePwd} className="card p-6 sm:p-8 mb-6">
          <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
            <HiOutlineLockClosed className="text-[var(--color-violet-glow)]" />
            Change password
          </h2>

          <div className="space-y-4">
            <Field label="Current Password">
              <div className="relative">
                <input
                  type={showPwd ? "text" : "password"}
                  value={pwd.current}
                  onChange={(e) => setPwd({ ...pwd, current: e.target.value })}
                  placeholder="••••••••"
                  className="input-field pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-white"
                >
                  {showPwd ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                </button>
              </div>
            </Field>
            <Field label="New Password">
              <div className="relative">
                <input
                  type={showNewPwd ? "text" : "password"}
                  value={pwd.new}
                  onChange={(e) => setPwd({ ...pwd, new: e.target.value })}
                  placeholder="••••••••"
                  className="input-field"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowNewPwd((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-white"
                >
                  {showNewPwd ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                </button>
              </div>
            </Field>
            <Field label="Confirm New Password">
              <div className="relative">
                <input
                  type={showConfirmPwd ? "text" : "password"}
                  value={pwd.confirm}
                  onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })}
                  placeholder="••••••••"
                  className="input-field"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPwd((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-white"
                >
                  {showConfirmPwd ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                </button>
              </div>
            </Field>
          </div>

          <div className="flex justify-end mt-6">
            <button type="submit" disabled={savingPwd} className="btn-primary">
              <HiOutlineCheck /> {savingPwd ? "Updating..." : "Update Password"}
            </button>
          </div>
        </form>

        {/* DANGER ZONE */}
        <div className="card p-6 sm:p-8 border-[var(--color-magenta-glow)]/40">
          <h2 className="text-lg font-semibold mb-2 text-[var(--color-magenta-glow)] flex items-center gap-2">
            <HiOutlineTrash />
            Delete account
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] mb-4">
            Once you delete your account, there is no going back. Your images
            will be hidden but kept for moderation. Please be certain.
          </p>
          <button
            onClick={() => setDeleteOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-[var(--color-magenta-glow)] border border-[var(--color-magenta-glow)]/40 hover:bg-[var(--color-magenta-glow)]/10 transition-colors"
          >
            <HiOutlineTrash /> Delete my account
          </button>
        </div>
      </motion.div>

      {/* Delete confirm */}
      <ConfirmDialog
        isOpen={deleteOpen}
        onClose={() => {
          setDeleteOpen(false);
          setDeletePwd("");
        }}
        onConfirm={handleDelete}
        title="Delete account?"
        message={
          <span>
            Enter your password to confirm. This action is permanent.
            <input
              type="password"
              value={deletePwd}
              onChange={(e) => setDeletePwd(e.target.value)}
              placeholder="Your password"
              className="input-field mt-4"
            />
          </span>
        }
        confirmLabel="Delete forever"
        danger
        isLoading={deleting}
      />
    </div>
  );
};

const Field = ({ label, children, hint }) => (
  <div>
    <label className="block text-sm font-medium text-white mb-2">{label}</label>
    {children}
    {hint && (
      <p className="mt-1.5 text-xs text-[var(--color-text-dim)]">{hint}</p>
    )}
  </div>
);

export default ProfilePage;
