// Style deep-dive — explore each style with sample art and "try this style" CTA.

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineSparkles, HiOutlineArrowRight } from "react-icons/hi";

import ThemeGlow from "../../components/common/ThemeGlow";

import portraits from "../../assets/showcase/portraits.jpg";
import landscapes from "../../assets/showcase/landscapes.jpg";
import fantasy from "../../assets/showcase/fantasy.jpg";
import scifi from "../../assets/showcase/scifi.jpg";
import anime from "../../assets/showcase/anime.jpg";
import abstract from "../../assets/showcase/abstract.jpg";
import cinematic from "../../assets/showcase/cinematic.jpg";
import architecture from "../../assets/showcase/architecture.jpg";

const STYLES = [
  {
    key: "portraits",
    image: portraits,
    name: "Portraits",
    tagline: "Hyper-real faces with cinematic light.",
    sample:
      "ethereal woman with iridescent eyeshadow, cinematic studio lighting, ultra-detailed",
  },
  {
    key: "landscapes",
    image: landscapes,
    name: "Landscapes",
    tagline: "Worlds bathed in painterly twilight.",
    sample:
      "misty mountain valley at twilight, glowing river snaking through, cinematic",
  },
  {
    key: "fantasy",
    image: fantasy,
    name: "Fantasy",
    tagline: "Wizards, enchanted forests, swirling magic.",
    sample:
      "hooded sorceress holding a glowing orb in a dark enchanted forest, magical particles",
  },
  {
    key: "scifi",
    image: scifi,
    name: "Sci-Fi",
    tagline: "Distant planets and impossible architecture.",
    sample:
      "astronaut on alien cliff edge looking up at a ringed gas giant, cinematic",
  },
  {
    key: "anime",
    image: anime,
    name: "Anime",
    tagline: "Hand-drawn key visuals with neon vibes.",
    sample:
      "anime girl with white hair on a Tokyo rooftop at night, neon cityscape, cinematic",
  },
  {
    key: "abstract",
    image: abstract,
    name: "Abstract",
    tagline: "Liquid metal, holographic geometry, dreamscapes.",
    sample:
      "swirling liquid metal in chrome and iridescent rainbow, octane render, ultra-modern",
  },
  {
    key: "cinematic",
    image: cinematic,
    name: "Cinematic",
    tagline: "Blade-Runner alleys and noir streets.",
    sample:
      "mysterious figure walking down a rain-soaked neon alley, Blade Runner aesthetic",
  },
  {
    key: "architecture",
    image: architecture,
    name: "Architecture",
    tagline: "Brutalist towers glowing in violet light.",
    sample:
      "futuristic brutalist building at night with violet underlighting, dramatic low angle",
  },
];

const ShowcasePage = () => {
  const [active, setActive] = useState(STYLES[0]);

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
            Showcase
          </motion.span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Eight styles.{" "}
            <span className="text-gradient">Infinite possibilities.</span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">
            Explore what Visionary AI can produce across every visual style.
          </p>
        </div>
      </div>

      {/* Style chips + featured display */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chip selector */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-thin">
          {STYLES.map((s) => (
            <button
              key={s.key}
              onClick={() => setActive(s)}
              className="px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all"
              style={{
                background:
                  active.key === s.key
                    ? "linear-gradient(135deg, var(--color-violet-glow), var(--color-magenta-glow))"
                    : "var(--color-surface-2)",
                color:
                  active.key === s.key ? "white" : "var(--color-text-muted)",
                border:
                  active.key === s.key
                    ? "1px solid transparent"
                    : "1px solid var(--color-border-soft)",
              }}
            >
              {s.name}
            </button>
          ))}
        </div>

        {/* Featured panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.key}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10 items-center"
          >
            <div className="lg:col-span-3 relative">
              <div
                className="absolute inset-0 rounded-3xl blur-3xl opacity-50"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-violet-glow), var(--color-magenta-glow))",
                }}
              />
              <div className="relative rounded-3xl overflow-hidden border border-[var(--color-border-soft)]">
                <img
                  src={active.image}
                  alt={active.name}
                  className="w-full h-auto"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <h2 className="text-4xl sm:text-5xl font-bold mb-3">
                <span className="text-gradient">{active.name}</span>
              </h2>
              <p className="text-lg text-[var(--color-text-muted)] mb-6">
                {active.tagline}
              </p>

              <div className="card p-5 mb-6">
                <p className="text-xs uppercase tracking-wider text-[var(--color-cyan-glow)] mb-2">
                  Sample prompt
                </p>
                <p className="text-sm text-white italic">"{active.sample}"</p>
              </div>

              <Link to="/generate" className="btn-primary group">
                Try this style
                <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ShowcasePage;
