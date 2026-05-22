// Masonry-style grid of example AI art. Each tile reveals its style label on hover.

import { motion } from "framer-motion";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { staggerContainer, fadeIn } from "../../utils/motionVariants";

import portraits from "../../assets/showcase/portraits.jpg";
import landscapes from "../../assets/showcase/landscapes.jpg";
import fantasy from "../../assets/showcase/fantasy.jpg";
import scifi from "../../assets/showcase/scifi.jpg";
import anime from "../../assets/showcase/anime.jpg";
import abstract from "../../assets/showcase/abstract.jpg";
import cinematic from "../../assets/showcase/cinematic.jpg";
import architecture from "../../assets/showcase/architecture.jpg";

const items = [
  { image: portraits, label: "Portraits", span: "row-span-2" },
  { image: landscapes, label: "Landscapes", span: "" },
  { image: fantasy, label: "Fantasy", span: "" },
  { image: scifi, label: "Sci-Fi", span: "row-span-2" },
  { image: anime, label: "Anime", span: "" },
  { image: abstract, label: "Abstract", span: "" },
  { image: cinematic, label: "Cinematic", span: "" },
  { image: architecture, label: "Architecture", span: "" },
];

const ShowcaseGrid = () => {
  const { ref, inView } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      variants={staggerContainer(0.08)}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-[180px] sm:auto-rows-[220px]"
    >
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          variants={fadeIn("up", i * 0.05)}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className={`group relative overflow-hidden rounded-2xl cursor-pointer ${item.span}`}
        >
          <img
            src={item.image}
            alt={item.label}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <span className="text-xs uppercase tracking-widest text-[var(--color-violet-soft)] mb-1 block">
              Style
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              {item.label}
            </h3>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ShowcaseGrid;
