// Landing page — hero slider, feature highlights, showcase, testimonials, CTA.

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiOutlineSparkles, HiOutlineArrowRight } from "react-icons/hi";

import HeroSlider from "../../components/user/HeroSlider";
import ShowcaseGrid from "../../components/user/ShowcaseGrid";
import FeatureCard from "../../components/user/FeatureCard";
import TestimonialsCarousel from "../../components/user/TestimonialsCarousel";
import CtaSection from "../../components/user/CtaSection";
import ThemeGlow from "../../components/common/ThemeGlow";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { staggerContainer, fadeIn } from "../../utils/motionVariants";

import textToImage from "../../assets/features/text-to-image.jpg";
import promptEnhance from "../../assets/features/prompt-enhance.jpg";
import variations from "../../assets/features/variations.jpg";
import inpainting from "../../assets/features/inpainting.jpg";
import upscaling from "../../assets/features/upscaling.jpg";

const HomePage = () => {
  const showcaseAnim = useScrollAnimation();
  const featuresAnim = useScrollAnimation();
  const testimonialsAnim = useScrollAnimation();

  return (
    <div className="relative">
      {/* Hero */}
      <HeroSlider />

      {/* SHOWCASE SECTION */}
      <motion.section
        ref={showcaseAnim.ref}
        initial="hidden"
        animate={showcaseAnim.inView ? "visible" : "hidden"}
        variants={staggerContainer(0.1)}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <motion.div
          variants={fadeIn("up")}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full text-sm font-medium border border-[var(--color-violet-glow)]/40 text-[var(--color-violet-soft)]"
            style={{ background: "rgba(168, 85, 247, 0.10)" }}
          >
            <HiOutlineSparkles className="text-[var(--color-cyan-glow)]" />
            What You Can Create
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient">Any style.</span> Any subject.
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-text-muted)]">
            From hyper-real portraits to fantasy concept art — Visionary AI
            adapts to your vision.
          </p>
        </motion.div>

        <ShowcaseGrid />
      </motion.section>

      {/* FEATURES SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <ThemeGlow intensity="subtle" />

        <motion.div
          ref={featuresAnim.ref}
          initial="hidden"
          animate={featuresAnim.inView ? "visible" : "hidden"}
          variants={staggerContainer(0.15)}
          className="relative space-y-20 sm:space-y-28"
        >
          <motion.div
            variants={fadeIn("up")}
            className="text-center mb-12 max-w-2xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Powerful tools,{" "}
              <span className="text-gradient">no compromise.</span>
            </h2>
            <p className="text-base sm:text-lg text-[var(--color-text-muted)]">
              A full creative suite for AI-generated imagery — from concept to
              final pixel.
            </p>
          </motion.div>

          <FeatureCard
            image={textToImage}
            badge="Text-to-Image"
            title="Turn ideas into images."
            description="Describe what you want in plain language. Visionary AI translates your words into breathtaking visuals with cinematic quality."
          />
          <FeatureCard
            image={promptEnhance}
            badge="Magic Enhance"
            title="One sentence becomes a masterpiece."
            description="Powered by gpt-5.5, our Magic Enhance feature rewrites your simple prompts into rich, detailed descriptions for stunning results."
            reverse
          />
          <FeatureCard
            image={variations}
            badge="Variations"
            title="Explore infinite styles."
            description="Take any image and generate stylistic variations — oil painting, anime, watercolor, 3D render — without losing the subject."
          />
          <FeatureCard
            image={inpainting}
            badge="Inpainting"
            title="Edit any part of any image."
            description="Paint a mask over any region and describe what should be there. The AI seamlessly blends the new content with the original."
            reverse
          />
          <FeatureCard
            image={upscaling}
            badge="Upscaling"
            title="From thumbnail to wall art."
            description="Upscale your creations 2× or 4× while enhancing fine details, sharpness, and texture — perfect for print or large displays."
          />
        </motion.div>
      </section>

      {/* TESTIMONIALS */}
      <motion.section
        ref={testimonialsAnim.ref}
        initial={{ opacity: 0, y: 30 }}
        animate={testimonialsAnim.inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Loved by <span className="text-gradient">creators</span>.
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-text-muted)]">
            Join thousands of artists, designers, and dreamers.
          </p>
        </div>
        <TestimonialsCarousel />
      </motion.section>

      {/* FINAL CTA */}
      <CtaSection />
    </div>
  );
};

export default HomePage;
