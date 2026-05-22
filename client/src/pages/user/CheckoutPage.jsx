// Stripe handoff screen — confirms the selected pack and opens Checkout.

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { motion } from "framer-motion";
import {
  HiOutlineArrowLeft,
  HiOutlineCheck,
  HiOutlineLockClosed,
  HiOutlineLightningBolt,
} from "react-icons/hi";
import { FaStripe } from "react-icons/fa";
import { toast } from "react-toastify";

import { paymentAPI } from "../../api/payment.api";
import { useAuth } from "../../hooks/useAuth";
import { clearSelection } from "../../app/features/packageSlice";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatCredits } from "../../utils/formatCredits";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selected } = useSelector((s) => s.package);
  const { user } = useAuth();
  const [processing, setProcessing] = useState(false);

  // Redirect to pricing if there's no selected pack
  useEffect(() => {
    if (!selected) navigate("/pricing", { replace: true });
  }, [selected, navigate]);

  if (!selected) return null;

  const handleCheckout = async () => {
    setProcessing(true);
    try {
      const res = await paymentAPI.checkout({ packageId: selected._id });
      // Immediately redirect the browser to Stripe Checkout
      window.location.href = res.data.data.url;
    } catch {
      setProcessing(false);
      toast.error("Failed to start checkout. Please try again.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Link
        to="/pricing"
        className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white mb-6 transition-colors"
      >
        <HiOutlineArrowLeft /> Back to pricing
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Checkout</h1>
        <p className="text-[var(--color-text-muted)] mb-8">
          Confirm your purchase to top up your account.
        </p>

        <div className="card p-6 sm:p-8 mb-6">
          {/* Pack header */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-6 pb-6 border-b border-[var(--color-border-soft)]">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-violet-glow), var(--color-magenta-glow))",
                color: "white",
              }}
            >
              <HiOutlineLightningBolt />
            </div>
            <div className="flex-1">
              <p className="text-xs uppercase tracking-wider text-[var(--color-violet-glow)] mb-1">
                Selected package
              </p>
              <h2 className="text-2xl font-bold">{selected.name}</h2>
              {selected.description && (
                <p className="text-sm text-[var(--color-text-muted)] mt-1">
                  {selected.description}
                </p>
              )}
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-gradient">
                {formatCurrency(selected.price, selected.currency)}
              </p>
            </div>
          </div>

          {/* What you get */}
          <div className="mb-6">
            <h3 className="text-sm uppercase tracking-wider text-[var(--color-text-muted)] mb-3">
              What you get
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm">
                <HiOutlineCheck className="text-[var(--color-cyan-glow)] mt-0.5 shrink-0" />
                <span>
                  <strong className="text-white">
                    {formatCredits(selected.credits)}
                  </strong>{" "}
                  added to your account
                </span>
              </li>
              {selected.features?.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <HiOutlineCheck className="text-[var(--color-cyan-glow)] mt-0.5 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
              <li className="flex items-start gap-2 text-sm">
                <HiOutlineCheck className="text-[var(--color-cyan-glow)] mt-0.5 shrink-0" />
                <span>Credits never expire</span>
              </li>
            </ul>
          </div>

          {/* Billing */}
          <div className="bg-[var(--color-surface-1)] rounded-xl p-4 mb-6">
            <p className="text-xs text-[var(--color-text-muted)] mb-1">
              Billing to
            </p>
            <p className="text-white font-medium">{user?.email}</p>
          </div>

          <button
            onClick={handleCheckout}
            disabled={processing}
            className="btn-primary w-full text-base py-4"
          >
            <HiOutlineLockClosed />
            {processing
              ? "Opening Stripe..."
              : `Pay ${formatCurrency(selected.price, selected.currency)}`}
          </button>

          <p className="mt-4 text-xs text-center text-[var(--color-text-dim)] flex items-center justify-center gap-2">
            Secure payment by <FaStripe className="text-2xl" />
          </p>
        </div>

        <p className="text-xs text-[var(--color-text-dim)] text-center">
          You'll be redirected to Stripe's secure checkout. Visionary AI never
          sees your card details.
        </p>
      </motion.div>
    </div>
  );
};

export default CheckoutPage;
