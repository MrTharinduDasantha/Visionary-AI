// Create / edit credit packages. Renders inside a Modal from PackagesPage.

import { useState, useEffect } from "react";
import { HiOutlineCheck, HiOutlineX, HiOutlinePlus } from "react-icons/hi";
import { toast } from "react-toastify";

import { pricingAPI } from "../../api/pricing.api";

const defaultForm = {
  name: "",
  description: "",
  credits: 100,
  price: 9.99,
  currency: "USD",
  features: [],
  bestValue: false,
  isActive: true,
  displayOrder: 0,
};

const PackageForm = ({ initial, onSaved, onCancel }) => {
  const [form, setForm] = useState(initial || defaultForm);
  const [saving, setSaving] = useState(false);
  const [featureInput, setFeatureInput] = useState("");

  // Sync when initial changes (switching between edit targets)
  useEffect(() => {
    setForm(initial || defaultForm);
  }, [initial]);

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const addFeature = () => {
    const v = featureInput.trim();
    if (!v) return;
    setForm((f) => ({ ...f, features: [...f.features, v] }));
    setFeatureInput("");
  };

  const removeFeature = (i) => {
    setForm((f) => ({
      ...f,
      features: f.features.filter((_, idx) => idx !== i),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !form.name ||
      !form.credits ||
      form.price === "" ||
      form.price === null
    ) {
      toast.error("Name, credits, and price are required.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...form,
        credits: Number(form.credits),
        price: Number(form.price),
        displayOrder: Number(form.displayOrder) || 0,
      };
      let saved;
      if (initial?._id) {
        const res = await pricingAPI.updatePackage(initial._id, payload);
        saved = res.data.data.package;
        toast.success("Package updated.");
      } else {
        const res = await pricingAPI.createPackage(payload);
        saved = res.data.data.package;
        toast.success("Package created.");
      }
      onSaved?.(saved);
    } catch {
      /* axios toast */
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="Name">
        <input
          type="text"
          value={form.name}
          onChange={(e) => setField("name", e.target.value)}
          className="input-field"
          placeholder="Starter / Creator / Professional"
          required
        />
      </Field>

      <Field label="Description">
        <textarea
          rows={2}
          value={form.description}
          onChange={(e) => setField("description", e.target.value)}
          className="input-field resize-none"
          placeholder="A short pitch for this package."
        />
      </Field>

      <div className="grid grid-cols-3 gap-3">
        <Field label="Credits">
          <input
            type="number"
            min="1"
            value={form.credits}
            onChange={(e) => setField("credits", e.target.value)}
            className="input-field tabular-nums"
            required
          />
        </Field>
        <Field label="Price">
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={(e) => setField("price", e.target.value)}
            className="input-field tabular-nums"
            required
          />
        </Field>
        <Field label="Currency">
          <input
            type="text"
            maxLength={3}
            value={form.currency}
            onChange={(e) => setField("currency", e.target.value.toUpperCase())}
            className="input-field uppercase"
            placeholder="USD"
          />
        </Field>
      </div>

      <Field label="Features">
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={featureInput}
            onChange={(e) => setFeatureInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addFeature();
              }
            }}
            className="input-field flex-1"
            placeholder='E.g. "Priority generation queue"'
          />
          <button
            type="button"
            onClick={addFeature}
            className="px-4 rounded-xl bg-[var(--color-violet-glow)]/15 text-[var(--color-violet-glow)] hover:bg-[var(--color-violet-glow)]/25 transition"
          >
            <HiOutlinePlus />
          </button>
        </div>
        {form.features.length > 0 && (
          <ul className="space-y-1.5">
            {form.features.map((f, i) => (
              <li
                key={i}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[var(--color-surface-1)] border border-[var(--color-border-soft)]"
              >
                <span className="text-sm text-white">{f}</span>
                <button
                  type="button"
                  onClick={() => removeFeature(i)}
                  className="p-1 text-[var(--color-magenta-glow)] hover:text-white"
                >
                  <HiOutlineX />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <CheckboxField
          label="Mark as Best Value"
          checked={form.bestValue}
          onChange={(v) => setField("bestValue", v)}
        />
        <CheckboxField
          label="Active (visible to users)"
          checked={form.isActive}
          onChange={(v) => setField("isActive", v)}
        />
      </div>

      <Field label="Display order" hint="Lower numbers appear first.">
        <input
          type="number"
          value={form.displayOrder}
          onChange={(e) => setField("displayOrder", e.target.value)}
          className="input-field tabular-nums"
        />
      </Field>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="flex-1 btn-ghost">
          Cancel
        </button>
        <button type="submit" disabled={saving} className="flex-1 btn-primary">
          <HiOutlineCheck />{" "}
          {saving ? "Saving..." : initial?._id ? "Update" : "Create"}
        </button>
      </div>
    </form>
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

const CheckboxField = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] cursor-pointer">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="w-4 h-4 accent-[var(--color-violet-glow)]"
    />
    <span className="text-sm text-white">{label}</span>
  </label>
);

export default PackageForm;
