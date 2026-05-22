// Stripe success-redirect target. Verifies the session and shows confirmation.

import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import {
  HiOutlineCheckCircle,
  HiOutlineSparkles,
  HiOutlineArrowRight,
} from "react-icons/hi";

import { paymentAPI } from "../../api/payment.api";
import { fetchBalance } from "../../app/features/creditSlice";
import { clearSelection } from "../../app/features/packageSlice";
import Loader from "../../components/common/Loader";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatCredits } from "../../utils/formatCredits";

const PaymentSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const dispatch = useDispatch();

  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sessionId) {
      setLoading(false);
      return;
    }

    const verify = async () => {
      // Stripe webhook may take a moment — poll a few times for "succeeded" status
      for (let i = 0; i < 8; i++) {
        try {
          const res = await paymentAPI.verify(sessionId);
          const p = res.data.data.payment;
          setPayment(p);
          if (p.status === "succeeded") {
            dispatch(fetchBalance());
            dispatch(clearSelection());
            break;
          }
        } catch {
          /* keep polling */
        }
        await new Promise((r) => setTimeout(r, 1500));
      }
      setLoading(false);
    };

    verify();
  }, [sessionId, dispatch]);

  if (loading) return <Loader fullScreen label="Confirming your purchase..." />;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-6"
        style={{
          background:
            "radial-gradient(circle, var(--color-success), var(--color-cyan-glow))",
          boxShadow: "0 0 60px var(--color-success)",
        }}
      >
        <HiOutlineCheckCircle className="text-5xl text-white" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-3xl sm:text-4xl font-bold mb-3"
      >
        Payment <span className="text-gradient">successful!</span> 🎉
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-[var(--color-text-muted)] mb-8"
      >
        Your credits have been added. A receipt has been sent to your email.
      </motion.p>

      {payment && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card p-6 sm:p-8 text-left mb-8"
        >
          <h3 className="font-semibold mb-4 text-center">Order summary</h3>
          <div className="space-y-3 text-sm">
            <Row label="Payment ID" value={payment.paymentId} mono />
            <Row label="Package" value={payment.packageSnapshot?.name} />
            <Row
              label="Credits added"
              value={formatCredits(
                payment.creditsAdded || payment.packageSnapshot?.credits || 0,
              )}
              highlight
            />
            <Row
              label="Amount paid"
              value={formatCurrency(payment.amount, payment.currency)}
              highlight
            />
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex flex-wrap justify-center gap-3"
      >
        <Link to="/generate" className="btn-primary group">
          <HiOutlineSparkles /> Start Creating
          <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link to="/credits" className="btn-ghost">
          View Balance
        </Link>
      </motion.div>
    </div>
  );
};

const Row = ({ label, value, mono, highlight }) => (
  <div className="flex items-center justify-between gap-3">
    <span className="text-[var(--color-text-muted)]">{label}</span>
    <span
      className={`${
        highlight
          ? "text-[var(--color-cyan-glow)] font-bold"
          : "text-white font-medium"
      } ${mono ? "font-mono text-xs" : ""}`}
    >
      {value}
    </span>
  </div>
);

export default PaymentSuccessPage;
