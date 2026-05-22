// Global platform settings — wraps the SettingsForm component.

import { motion } from "framer-motion";
import { HiOutlineCog } from "react-icons/hi";
import SettingsForm from "../../components/admin/SettingsForm";

const SettingsPage = () => {
  return (
    <div className="max-w-4xl space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-1 flex items-center gap-2">
            <HiOutlineCog className="text-[var(--color-violet-glow)]" />
            System Settings
          </h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            Manage global platform behavior, branding, and SEO.
          </p>
        </div>
      </motion.div>

      <SettingsForm />
    </div>
  );
};

export default SettingsPage;
