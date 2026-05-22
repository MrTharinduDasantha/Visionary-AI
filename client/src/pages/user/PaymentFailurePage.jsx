// pages/user/PaymentFailurePage.jsx
// Stripe cancel-redirect target. Friendly recovery screen.

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineXCircle,
  HiOutlineArrowRight,
  HiOutlineRefresh,
} from "react-icons/hi";

const PaymentFailurePage = () => {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 text-center">
      <motion.div
        initial={{ scale: 0, rotate: 45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-6"
        style={{
          background:
            "radial-gradient(circle, var(--color-magenta-glow), var(--color-magenta-deep))",
          boxShadow: "0 0 60px var(--color-magenta-glow)",
        }}
      >
        <HiOutlineXCircle className="text-5xl text-white" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-3xl sm:text-4xl font-bold mb-3"
      >
        Payment <span className="text-gradient">cancelled</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-[var(--color-text-muted)] mb-8 max-w-md mx-auto"
      >
        Your card was not charged. If this was a mistake, you can try again — no
        worries.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-wrap justify-center gap-3"
      >
        <Link to="/pricing" className="btn-primary group">
          <HiOutlineRefresh /> Try Again
          <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link to="/" className="btn-ghost">
          Back Home
        </Link>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-8 text-xs text-[var(--color-text-dim)]"
      >
        Having trouble?{" "}
        <Link
          to="/contact"
          className="text-[var(--color-violet-glow)] hover:underline"
        >
          Contact support
        </Link>
        .
      </motion.p>
    </div>
  );
};

export default PaymentFailurePage;
