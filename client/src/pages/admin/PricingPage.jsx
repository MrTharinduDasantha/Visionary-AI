// Pricing rules editor — wraps the PricingRulesForm component.

import { motion } from "framer-motion";
import { HiOutlineCurrencyDollar } from "react-icons/hi";
import PricingRulesForm from "../../components/admin/PricingRulesForm";

const PricingPage = () => {
  return (
    <div className="max-w-3xl space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-1">Pricing Rules</h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            Define the economy of your platform — bonuses and per-action costs.
          </p>
        </div>
        <HiOutlineCurrencyDollar className="text-3xl text-[var(--color-violet-glow)] hidden sm:block" />
      </motion.div>

      <PricingRulesForm />
    </div>
  );
};

export default PricingPage;
