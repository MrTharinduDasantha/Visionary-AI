// Admin form for AI provider settings — base URL, API key, models, quality, dims.

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { HiOutlineEye, HiOutlineEyeOff, HiOutlineCheck } from "react-icons/hi";

import { aiConfigAPI } from "../../api/aiConfig.api";
import Loader from "../common/Loader";

const AiConfigForm = () => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [keyTouched, setKeyTouched] = useState(false);

  // Fetch current config on mount
  useEffect(() => {
    aiConfigAPI
      .get()
      .then((res) => setConfig(res.data.data.config))
      .finally(() => setLoading(false));
  }, []);

  const onChange = (key, value) => {
    setConfig((c) => ({ ...c, [key]: value }));
    if (key === "apiKey") setKeyTouched(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        baseUrl: config.baseUrl,
        defaultImageModel: config.defaultImageModel,
        defaultTextModel: config.defaultTextModel,
        defaultQuality: config.defaultQuality,
        maxWidth: Number(config.maxWidth),
        maxHeight: Number(config.maxHeight),
      };
      // Only send apiKey if the admin actually typed a new value
      if (keyTouched && config.apiKey && !config.apiKey.includes("••")) {
        payload.apiKey = config.apiKey;
      }
      const res = await aiConfigAPI.update(payload);
      setConfig(res.data.data.config);
      setKeyTouched(false);
      toast.success("AI configuration saved.");
    } catch {
      /* error toast handled by axios interceptor */
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;
  if (!config) return null;

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 sm:p-8 space-y-6"
    >
      <Field
        label="API Base URL"
        hint="The provider's API root (e.g. https://api.openai.com/v1)."
      >
        <input
          type="url"
          value={config.baseUrl || ""}
          onChange={(e) => onChange("baseUrl", e.target.value)}
          className="input-field"
          placeholder="https://api.openai.com/v1"
        />
      </Field>

      <Field
        label="API Key"
        hint={
          config.hasApiKey
            ? "Leave unchanged to keep the existing key."
            : "No API key set. Enter one to enable generation."
        }
      >
        <div className="relative">
          <input
            type={showKey ? "text" : "password"}
            value={config.apiKey || ""}
            onChange={(e) => onChange("apiKey", e.target.value)}
            className="input-field pr-12"
            placeholder="sk-..."
          />
          <button
            type="button"
            onClick={() => setShowKey((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[var(--color-text-muted)] hover:text-white"
          >
            {showKey ? <HiOutlineEyeOff /> : <HiOutlineEye />}
          </button>
        </div>
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Default Image Model">
          <input
            type="text"
            value={config.defaultImageModel || ""}
            onChange={(e) => onChange("defaultImageModel", e.target.value)}
            className="input-field"
            placeholder="gpt-image-2"
          />
        </Field>
        <Field label="Default Text Model (Enhancer)">
          <input
            type="text"
            value={config.defaultTextModel || ""}
            onChange={(e) => onChange("defaultTextModel", e.target.value)}
            className="input-field"
            placeholder="gpt-5.5"
          />
        </Field>
      </div>

      <Field label="Default Quality">
        <div className="grid grid-cols-3 gap-2">
          {["low", "medium", "high"].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => onChange("defaultQuality", q)}
              className="h-11 rounded-xl text-sm font-semibold border-2 transition-all"
              style={{
                borderColor:
                  config.defaultQuality === q
                    ? "var(--color-violet-glow)"
                    : "var(--color-border-soft)",
                background:
                  config.defaultQuality === q
                    ? "rgba(168, 85, 247, 0.12)"
                    : "var(--color-surface-1)",
                color:
                  config.defaultQuality === q
                    ? "white"
                    : "var(--color-text-muted)",
              }}
            >
              {q.charAt(0).toUpperCase() + q.slice(1)}
            </button>
          ))}
        </div>
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Max Width (px)">
          <input
            type="number"
            min="256"
            max="4096"
            value={config.maxWidth || ""}
            onChange={(e) => onChange("maxWidth", e.target.value)}
            className="input-field tabular-nums"
          />
        </Field>
        <Field label="Max Height (px)">
          <input
            type="number"
            min="256"
            max="4096"
            value={config.maxHeight || ""}
            onChange={(e) => onChange("maxHeight", e.target.value)}
            className="input-field tabular-nums"
          />
        </Field>
      </div>

      <div className="pt-4 flex justify-end">
        <button type="submit" disabled={saving} className="btn-primary">
          <HiOutlineCheck /> {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </motion.form>
  );
};

const Field = ({ label, hint, children }) => (
  <div>
    <label className="block text-sm font-medium text-white mb-2">{label}</label>
    {children}
    {hint && (
      <p className="mt-1.5 text-xs text-[var(--color-text-dim)]">{hint}</p>
    )}
  </div>
);

export default AiConfigForm;
