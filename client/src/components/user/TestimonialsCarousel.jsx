// Auto-rotating testimonials with smooth slide-in transitions.

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

import avatar1 from "../../assets/testimonials/avatar-1.jpg";
import avatar2 from "../../assets/testimonials/avatar-2.jpg";
import avatar3 from "../../assets/testimonials/avatar-3.jpg";
import avatar4 from "../../assets/testimonials/avatar-4.jpg";

const testimonials = [
  {
    avatar: avatar1,
    name: "Arjun Mehta",
    role: "Graphic Designer",
    quote:
      "Visionary AI completely transformed my workflow. What used to take me 8 hours now takes 8 minutes. The detail and quality are absolutely insane.",
    rating: 5,
  },
  {
    avatar: avatar2,
    name: "Yuki Tanaka",
    role: "Brand Strategist",
    quote:
      "The Magic Enhance feature is pure magic. I just type a few words and the AI turns my idea into a stunning visual concept I can pitch to clients.",
    rating: 5,
  },
  {
    avatar: avatar3,
    name: "Marcus Reed",
    role: "Indie Game Developer",
    quote:
      "I've used every AI image tool out there — Visionary AI's variations and inpainting are on another level. My environment art has never looked better.",
    rating: 5,
  },
  {
    avatar: avatar4,
    name: "Elena Vasquez",
    role: "Content Creator",
    quote:
      "From thumbnails to social posts, this is now my secret weapon. The community gallery is so inspiring — I learn new prompt techniques every day.",
    rating: 5,
  },
];

const TestimonialsCarousel = () => {
  const [index, setIndex] = useState(0);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[index];

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="glass-card rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
        <FaQuoteLeft className="absolute top-8 left-8 text-5xl text-[var(--color-violet-glow)]/15" />

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 text-center"
          >
            <div className="flex justify-center gap-1 mb-5">
              {Array.from({ length: t.rating }).map((_, i) => (
                <FaStar
                  key={i}
                  className="text-[var(--color-warning)] text-lg"
                />
              ))}
            </div>

            <p className="text-lg sm:text-xl lg:text-2xl text-white leading-relaxed mb-8 italic">
              "{t.quote}"
            </p>

            <div className="flex items-center justify-center gap-4">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-14 h-14 rounded-full border-2 border-[var(--color-violet-glow)]/40 object-cover"
              />
              <div className="text-left">
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {t.role}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 mt-8">
        <button
          onClick={prev}
          aria-label="Previous testimonial"
          className="p-3 rounded-full border border-[var(--color-border-soft)] hover:border-[var(--color-violet-glow)] hover:bg-[var(--color-violet-glow)]/10 text-white transition-all"
        >
          <HiOutlineArrowLeft />
        </button>

        <div className="flex items-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className="h-2 rounded-full transition-all"
              style={{
                width: i === index ? "32px" : "8px",
                background:
                  i === index
                    ? "linear-gradient(90deg, var(--color-violet-glow), var(--color-magenta-glow))"
                    : "var(--color-border-soft)",
              }}
            />
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next testimonial"
          className="p-3 rounded-full border border-[var(--color-border-soft)] hover:border-[var(--color-violet-glow)] hover:bg-[var(--color-violet-glow)]/10 text-white transition-all"
        >
          <HiOutlineArrowRight />
        </button>
      </div>
    </div>
  );
};

export default TestimonialsCarousel;
