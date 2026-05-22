// Auto-rotating hero carousel with parallax effect and animated overlay text.

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { HiOutlineSparkles, HiOutlineArrowRight } from "react-icons/hi";

import hero1 from "../../assets/hero/hero-1.jpg";
import hero2 from "../../assets/hero/hero-2.jpg";
import hero3 from "../../assets/hero/hero-3.jpg";
import ThemeGlow from "../common/ThemeGlow";

const slides = [
  {
    image: hero1,
    eyebrow: "AI-Powered Creativity",
    title: "Imagine. Type. Create.",
    subtitle:
      "Turn your thoughts into stunning visuals with the world's most advanced text-to-image AI.",
    cta: { label: "Start Creating", to: "/generate" },
  },
  {
    image: hero2,
    eyebrow: "Cinematic Quality",
    title: "Worlds Beyond Imagination",
    subtitle:
      "From cosmic landscapes to hyper-real portraits — explore styles you've never seen before.",
    cta: { label: "Explore Showcase", to: "/showcase" },
  },
  {
    image: hero3,
    eyebrow: "Magic Enhance",
    title: "One Prompt. Infinite Possibilities.",
    subtitle:
      "Let our AI refine your prompt and produce masterpieces with breathtaking detail.",
    cta: { label: "Try Magic Enhance", to: "/generate" },
  },
];

const HeroSlider = () => {
  const [index, setIndex] = useState(0);

  // Auto-advance every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[index];

  return (
    <section className="relative h-[88vh] min-h-[600px] max-h-[900px] w-full overflow-hidden">
      {/* Background slide with cross-fade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          {/* Dark gradient overlay for readable text */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-base)] via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Animated brand glow blobs */}
      <ThemeGlow intensity="subtle" />

      {/* Text content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <motion.span
                className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full text-xs sm:text-sm font-medium border border-[var(--color-violet-glow)]/40 text-[var(--color-violet-soft)] backdrop-blur-md"
                style={{ background: "rgba(168, 85, 247, 0.10)" }}
              >
                <HiOutlineSparkles className="text-[var(--color-cyan-glow)]" />
                {slide.eyebrow}
              </motion.span>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-5">
                <span className="text-gradient">{slide.title}</span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-[var(--color-text-muted)] mb-8 max-w-xl leading-relaxed">
                {slide.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <Link to={slide.cta.to} className="btn-primary group">
                  {slide.cta.label}
                  <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/showcase" className="btn-ghost">
                  See Examples
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="relative h-1.5 rounded-full overflow-hidden bg-white/15 transition-all"
            style={{ width: i === index ? "44px" : "20px" }}
          >
            {i === index && (
              <motion.span
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, var(--color-violet-glow), var(--color-magenta-glow))",
                }}
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                transition={{ duration: 6, ease: "linear" }}
                key={index}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
