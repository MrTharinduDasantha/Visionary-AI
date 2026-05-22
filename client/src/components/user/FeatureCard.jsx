// A single feature highlight — title, description, illustration, and badge.

import { motion } from "framer-motion";
import { fadeIn } from "../../utils/motionVariants";

const FeatureCard = ({
  image,
  title,
  description,
  badge,
  reverse = false,
  delay = 0,
}) => {
  return (
    <motion.div
      variants={fadeIn(reverse ? "right" : "left", delay)}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Illustration */}
      <div className="relative group">
        <div
          className="absolute inset-0 rounded-3xl blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-500"
          style={{
            background: reverse
              ? "linear-gradient(135deg, var(--color-cyan-glow), var(--color-violet-glow))"
              : "linear-gradient(135deg, var(--color-violet-glow), var(--color-magenta-glow))",
          }}
        />
        <div className="relative rounded-3xl overflow-hidden border border-[var(--color-border-soft)]">
          <img
            src={image}
            alt={title}
            className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>

      {/* Copy */}
      <div>
        {badge && (
          <span
            className="inline-block mb-4 px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full"
            style={{
              background:
                "linear-gradient(90deg, var(--color-violet-glow), var(--color-magenta-glow))",
              color: "#fff",
            }}
          >
            {badge}
          </span>
        )}
        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 leading-tight">
          <span className="text-gradient">{title}</span>
        </h3>
        <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export default FeatureCard;
