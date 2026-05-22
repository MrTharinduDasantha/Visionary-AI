// AI provider configuration — wraps the AiConfigForm component.

import { motion } from "framer-motion";
import { HiOutlineCpuChip } from "react-icons/hi2";
import AiConfigForm from "../../components/admin/AiConfigForm";

const AiConfigPage = () => {
  return (
    <div className="max-w-3xl space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-1">
            AI Configuration
          </h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            Manage the platform's connection to the AI provider.
          </p>
        </div>
        <HiOutlineCpuChip className="text-3xl text-[var(--color-violet-glow)] hidden sm:block" />
      </motion.div>

      {/* Info banner */}
      <div className="rounded-xl p-4 border border-[var(--color-cyan-glow)]/30 bg-[var(--color-cyan-glow)]/5 text-sm text-[var(--color-text-muted)]">
        <p>
          <strong className="text-[var(--color-cyan-glow)]">Note:</strong> Your
          API key is stored securely on the server and is never exposed in full.
          Leave the field unchanged to keep your existing key.
        </p>
      </div>

      <AiConfigForm />
    </div>
  );
};

export default AiConfigPage;
