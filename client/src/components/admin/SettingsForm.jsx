// Global platform settings: site name/description, logo, favicon, SEO meta, toggles.

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  HiOutlineCheck,
  HiOutlineUpload,
  HiOutlineGlobe,
  HiOutlineCog,
} from "react-icons/hi";

import { settingsAPI } from "../../api/settings.api";
import Loader from "../common/Loader";

const SettingsForm = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Pending file uploads
  const [logoFile, setLogoFile] = useState(null);
  const [faviconFile, setFaviconFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [faviconPreview, setFaviconPreview] = useState("");

  const logoInput = useRef(null);
  const faviconInput = useRef(null);

  useEffect(() => {
    settingsAPI
      .getAdmin()
      .then((res) => setSettings(res.data.data.settings))
      .finally(() => setLoading(false));
  }, []);

  const setField = (key, value) => setSettings((s) => ({ ...s, [key]: value }));
  const setMeta = (key, value) =>
    setSettings((s) => ({
      ...s,
      metaTags: { ...(s.metaTags || {}), [key]: value },
    }));

  const onFile = (e, setFile, setPreview) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append("siteName", settings.siteName || "");
      fd.append("siteDescription", settings.siteDescription || "");
      fd.append("metaTitle", settings.metaTags?.title || "");
      fd.append("metaDescription", settings.metaTags?.description || "");
      fd.append("metaKeywords", settings.metaTags?.keywords || "");
      fd.append("allowRegistration", settings.allowRegistration);
      fd.append("maintenanceMode", settings.maintenanceMode);
      if (logoFile) fd.append("logo", logoFile);
      if (faviconFile) fd.append("favicon", faviconFile);

      const res = await settingsAPI.update(fd);
      setSettings(res.data.data.settings);
      setLogoFile(null);
      setFaviconFile(null);
      setLogoPreview("");
      setFaviconPreview("");
      toast.success("Settings saved.");
    } catch {
      /* axios toast */
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;
  if (!settings) return null;

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Branding */}
      <section className="card p-6 sm:p-8">
        <SectionHeader
          icon={<HiOutlineGlobe />}
          title="Branding"
          subtitle="Public identity of your platform."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Site Name">
            <input
              type="text"
              value={settings.siteName || ""}
              onChange={(e) => setField("siteName", e.target.value)}
              className="input-field"
            />
          </Field>
          <Field label="Tagline / Description">
            <input
              type="text"
              value={settings.siteDescription || ""}
              onChange={(e) => setField("siteDescription", e.target.value)}
              className="input-field"
            />
          </Field>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          <ImageUploader
            label="Logo"
            currentUrl={settings.logo?.url}
            previewUrl={logoPreview}
            onPick={() => logoInput.current?.click()}
            inputRef={logoInput}
            onFile={(e) => onFile(e, setLogoFile, setLogoPreview)}
            file={logoFile}
          />
          <ImageUploader
            label="Favicon"
            currentUrl={settings.favicon?.url}
            previewUrl={faviconPreview}
            onPick={() => faviconInput.current?.click()}
            inputRef={faviconInput}
            onFile={(e) => onFile(e, setFaviconFile, setFaviconPreview)}
            file={faviconFile}
          />
        </div>
      </section>

      {/* SEO */}
      <section className="card p-6 sm:p-8">
        <SectionHeader
          icon="🔍"
          title="SEO / Meta Tags"
          subtitle="How your site appears in search engines and link previews."
        />

        <Field label="Meta Title">
          <input
            type="text"
            value={settings.metaTags?.title || ""}
            onChange={(e) => setMeta("title", e.target.value)}
            className="input-field"
            maxLength={80}
          />
        </Field>
        <div className="mt-5">
          <Field label="Meta Description">
            <textarea
              rows={3}
              value={settings.metaTags?.description || ""}
              onChange={(e) => setMeta("description", e.target.value)}
              className="input-field resize-none"
              maxLength={200}
            />
          </Field>
        </div>
        <div className="mt-5">
          <Field label="Meta Keywords" hint="Comma-separated keywords.">
            <input
              type="text"
              value={settings.metaTags?.keywords || ""}
              onChange={(e) => setMeta("keywords", e.target.value)}
              className="input-field"
            />
          </Field>
        </div>
      </section>

      {/* Toggles */}
      <section className="card p-6 sm:p-8">
        <SectionHeader
          icon={<HiOutlineCog />}
          title="System Toggles"
          subtitle="Control platform-wide behaviors."
        />

        <div className="space-y-3">
          <ToggleRow
            title="Allow new registrations"
            description="When off, the signup form is disabled."
            checked={settings.allowRegistration}
            onChange={(v) => setField("allowRegistration", v)}
          />
          <ToggleRow
            title="Maintenance mode"
            description="Show a maintenance screen to all non-admin visitors."
            checked={settings.maintenanceMode}
            onChange={(v) => setField("maintenanceMode", v)}
            warning
          />
        </div>
      </section>

      <div className="flex justify-end">
        <button type="submit" disabled={saving} className="btn-primary">
          <HiOutlineCheck /> {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>
    </motion.form>
  );
};

// ─── Sub-components ─────────────────────────────────────────

const SectionHeader = ({ icon, title, subtitle }) => (
  <div className="mb-6 pb-4 border-b border-[var(--color-border-soft)]">
    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
      <span className="text-[var(--color-violet-glow)]">{icon}</span> {title}
    </h3>
    <p className="text-sm text-[var(--color-text-muted)] mt-1">{subtitle}</p>
  </div>
);

const Field = ({ label, hint, children }) => (
  <div>
    <label className="block text-sm font-medium text-white mb-2">{label}</label>
    {children}
    {hint && (
      <p className="mt-1.5 text-xs text-[var(--color-text-dim)]">{hint}</p>
    )}
  </div>
);

const ImageUploader = ({
  label,
  currentUrl,
  previewUrl,
  onPick,
  inputRef,
  onFile,
  file,
}) => (
  <div>
    <label className="block text-sm font-medium text-white mb-2">{label}</label>
    <div className="flex items-center gap-3">
      <div className="w-16 h-16 rounded-xl bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] flex items-center justify-center overflow-hidden shrink-0">
        {previewUrl || currentUrl ? (
          <img
            src={previewUrl || currentUrl}
            alt={label}
            className="w-full h-full object-contain"
          />
        ) : (
          <span className="text-[var(--color-text-dim)] text-xs">N/A</span>
        )}
      </div>
      <button
        type="button"
        onClick={onPick}
        className="btn-ghost !py-2 !px-4 !text-sm"
      >
        <HiOutlineUpload /> {file ? "Change" : "Upload"}
      </button>
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={onFile}
        className="hidden"
      />
    </div>
    {file && (
      <p className="mt-1.5 text-xs text-[var(--color-text-muted)] truncate">
        {file.name}
      </p>
    )}
  </div>
);

const ToggleRow = ({ title, description, checked, onChange, warning }) => (
  <div
    className="flex items-center justify-between gap-4 p-4 rounded-xl border"
    style={{
      background: "var(--color-surface-1)",
      borderColor:
        warning && checked
          ? "var(--color-warning)"
          : "var(--color-border-soft)",
    }}
  >
    <div className="min-w-0">
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
        {description}
      </p>
    </div>
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="relative w-12 h-6 rounded-full transition-colors shrink-0"
      style={{
        background: checked
          ? warning
            ? "var(--color-warning)"
            : "linear-gradient(90deg, var(--color-violet-glow), var(--color-magenta-glow))"
          : "var(--color-surface-3)",
      }}
      aria-pressed={checked}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-white"
        style={{ left: checked ? "calc(100% - 1.25rem)" : "0.25rem" }}
      />
    </button>
  </div>
);

export default SettingsForm;
