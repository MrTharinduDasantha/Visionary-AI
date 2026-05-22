// Credit-pack tile for the pricing page. Glows on hover.

import { motion } from "framer-motion";
import { HiOutlineCheck, HiOutlineSparkles } from "react-icons/hi";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatCredits } from "../../utils/formatCredits";

import starterImg from "../../assets/packs/starter-pack.jpg";
import creatorImg from "../../assets/packs/creator-pack.jpg";
import professionalImg from "../../assets/packs/professional-pack.jpg";

// Map package names → decorative images
const PACK_IMAGES = {
  starter: starterImg,
  creator: creatorImg,
  professional: professionalImg,
};

const CreditPackageCard = ({ pack, onSelect, isProcessing }) => {
  const key = pack.name?.toLowerCase().replace(/\s+/g, "");
  const image = PACK_IMAGES[key] || creatorImg;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className={`relative group rounded-3xl overflow-hidden border-2 transition-all duration-500 ${
        pack.bestValue ? "shadow-2xl" : ""
      }`}
      style={{
        borderColor: pack.bestValue
          ? "var(--color-violet-glow)"
          : "var(--color-border-soft)",
        background: "var(--color-surface-2)",
      }}
    >
      {/* Glow effect */}
      <div
        className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, var(--color-violet-glow), var(--color-magenta-glow), var(--color-cyan-glow))",
          filter: "blur(20px)",
          zIndex: -1,
        }}
      />

      {pack.bestValue && (
        <div
          className="absolute top-4 right-4 z-10 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white"
          style={{
            background:
              "linear-gradient(135deg, var(--color-violet-glow), var(--color-magenta-glow))",
            boxShadow: "var(--shadow-glow-violet)",
          }}
        >
          <HiOutlineSparkles /> Best Value
        </div>
      )}

      {/* Visual */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={image}
          alt={pack.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface-2)] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 sm:p-8 relative">
        <h3 className="text-2xl font-bold text-white mb-1">{pack.name}</h3>
        {pack.description && (
          <p className="text-sm text-[var(--color-text-muted)] mb-5">
            {pack.description}
          </p>
        )}

        <div className="mb-5">
          <span className="text-4xl font-bold text-gradient">
            {formatCurrency(pack.price, pack.currency)}
          </span>
        </div>

        <div className="flex items-baseline gap-1 mb-6">
          <span className="text-2xl font-bold text-[var(--color-cyan-glow)] tabular-nums">
            {formatCredits(pack.credits)}
          </span>
        </div>

        {/* Features */}
        {pack.features?.length > 0 && (
          <ul className="space-y-2 mb-7">
            {pack.features.map((f, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-[var(--color-text-muted)]"
              >
                <HiOutlineCheck className="text-[var(--color-violet-glow)] mt-0.5 shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        )}

        <motion.button
          onClick={() => onSelect?.(pack)}
          disabled={isProcessing}
          whileTap={{ scale: 0.97 }}
          className="w-full btn-primary disabled:opacity-60"
        >
          {isProcessing ? "Redirecting..." : "Buy Now"}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default CreditPackageCard;
