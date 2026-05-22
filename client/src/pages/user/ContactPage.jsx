// Contact form — POSTs to a placeholder endpoint for now (no backend route).

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  HiOutlineMail,
  HiOutlineLocationMarker,
  HiOutlinePhone,
  HiOutlineSparkles,
} from "react-icons/hi";

import ThemeGlow from "../../components/common/ThemeGlow";

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    // Simulate a send — replace with real endpoint when added
    setTimeout(() => {
      toast.success("Thanks! We'll get back to you within 24 hours.");
      setForm({ name: "", email: "", subject: "", message: "" });
      setSubmitting(false);
    }, 900);
  };

  return (
    <div className="relative pb-20">
      <div className="relative overflow-hidden">
        <ThemeGlow intensity="subtle" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full text-sm font-medium border border-[var(--color-violet-glow)]/40 text-[var(--color-violet-soft)]"
            style={{ background: "rgba(168, 85, 247, 0.10)" }}
          >
            <HiOutlineSparkles className="text-[var(--color-cyan-glow)]" />
            Contact
          </motion.span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            We'd love to <span className="text-gradient">hear from you</span>.
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">
            Questions, feedback, partnership ideas — drop us a note.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10">
          {/* Info */}
          <div className="space-y-4">
            <ContactInfo
              icon={<HiOutlineMail />}
              label="Email us"
              value="hello@visionary-ai.com"
            />
            <ContactInfo
              icon={<HiOutlinePhone />}
              label="Call us"
              value="+1 (555) 010-9182"
            />
            <ContactInfo
              icon={<HiOutlineLocationMarker />}
              label="Studio"
              value="San Francisco, CA"
            />
          </div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="lg:col-span-2 card p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Name *">
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-field"
                  placeholder="Your name"
                  required
                />
              </Field>
              <Field label="Email *">
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-field"
                  placeholder="you@example.com"
                  required
                />
              </Field>
            </div>
            <Field label="Subject">
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="input-field"
                placeholder="How can we help?"
              />
            </Field>
            <Field label="Message *">
              <textarea
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="input-field resize-none"
                placeholder="Write your message here..."
                required
              />
            </Field>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full sm:w-auto"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

const ContactInfo = ({ icon, label, value }) => (
  <div className="card p-5 flex items-center gap-3">
    <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[var(--color-violet-glow)]/15 text-[var(--color-violet-glow)] text-xl shrink-0">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
        {label}
      </p>
      <p className="font-semibold text-white truncate">{value}</p>
    </div>
  </div>
);

const Field = ({ label, children }) => (
  <div>
    <label className="block text-sm font-medium text-white mb-2">{label}</label>
    {children}
  </div>
);

export default ContactPage;
