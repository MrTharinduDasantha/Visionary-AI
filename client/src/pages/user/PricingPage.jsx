// Credit packages page (public, but checkout requires login).

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineSparkles } from "react-icons/hi";

import { fetchPackages, selectPackage } from "../../app/features/packageSlice";
import { useAuth } from "../../hooks/useAuth";
import CreditPackageCard from "../../components/user/CreditPackageCard";
import Loader from "../../components/common/Loader";
import ThemeGlow from "../../components/common/ThemeGlow";

const PricingPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { packages, isLoading } = useSelector((s) => s.package);

  useEffect(() => {
    dispatch(fetchPackages());
  }, [dispatch]);

  const handleSelect = (pack) => {
    dispatch(selectPackage(pack));
    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/checkout" } });
      return;
    }
    navigate("/checkout");
  };

  return (
    <div className="relative pb-20">
      {/* Header */}
      <div className="relative overflow-hidden">
        <ThemeGlow />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full text-sm font-medium border border-[var(--color-violet-glow)]/40 text-[var(--color-violet-soft)]"
            style={{ background: "rgba(168, 85, 247, 0.10)" }}
          >
            <HiOutlineSparkles className="text-[var(--color-cyan-glow)]" />
            Pricing
          </motion.span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Pick your <span className="text-gradient">pack of credits</span>.
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">
            Buy credits, use them whenever inspiration strikes. No
            subscriptions, no expiration.
          </p>
        </div>
      </div>

      {/* Packages */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <Loader label="Loading packages..." />
        ) : packages.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-[var(--color-text-muted)]">
              No packages available right now. Check back soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {packages.map((pack) => (
              <CreditPackageCard
                key={pack._id}
                pack={pack}
                onSelect={handleSelect}
              />
            ))}
          </div>
        )}

        {/* FAQ note */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center max-w-2xl mx-auto"
        >
          <h3 className="text-2xl font-bold mb-3">Got questions?</h3>
          <p className="text-[var(--color-text-muted)]">
            Credits never expire. You can use them across all features —
            text-to-image, variations, inpainting, and upscaling.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default PricingPage;
