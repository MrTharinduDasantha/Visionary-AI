// Final "ready to create?" call-to-action with banner image.

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight, HiOutlineSparkles } from "react-icons/hi";

import banner from "../../assets/cta-banner.jpg";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

const CtaSection = () => {
  const { ref, inView } = useScrollAnimation();

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-20"
    >
      <div className="relative rounded-3xl overflow-hidden border border-[var(--color-border-soft)]">
        <img
          src={banner}
          alt="Create with Visionary AI"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-bg-deep)] via-[var(--color-bg-deep)]/90 to-transparent" />

        <div className="relative p-8 sm:p-12 lg:p-16 max-w-2xl">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full text-sm font-medium border border-[var(--color-violet-glow)]/40 text-[var(--color-violet-soft)]"
            style={{ background: "rgba(168, 85, 247, 0.10)" }}
          >
            <HiOutlineSparkles className="text-[var(--color-cyan-glow)]" />
            Ready to begin?
          </motion.span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
            Your imagination, <span className="text-gradient">unleashed.</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-text-muted)] mb-8 max-w-xl">
            Join thousands of creators producing breathtaking AI artwork every
            day. Start with free credits — no credit card required.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link to="/register" className="btn-primary group">
              Create Free Account
              <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/pricing" className="btn-ghost">
              View Pricing
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default CtaSection;
