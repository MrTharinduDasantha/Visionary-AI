// Displays the freshly-generated images with hover actions
// (view detail, download, share, publish).

import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineDownload,
  HiOutlineShare,
  HiOutlineEye,
  HiOutlinePencil,
} from "react-icons/hi";
import { staggerContainer, scaleIn } from "../../utils/motionVariants";
import DownloadMenu from "./DownloadMenu";
import ShareMenu from "./ShareMenu";

const GeneratedResultGrid = () => {
  const { currentResults, count } = useSelector((s) => s.generation);
  const [active, setActive] = useState(null); // { id, type: 'download'|'share' }

  if (!currentResults?.length) return null;

  const cols = count === 1 ? "grid-cols-1" : "grid-cols-2";

  return (
    <motion.div
      variants={staggerContainer(0.08)}
      initial="hidden"
      animate="visible"
      className={`grid ${cols} gap-4`}
    >
      {currentResults.map((img) => (
        <motion.div
          key={img._id}
          variants={scaleIn()}
          className="group relative rounded-2xl overflow-hidden border border-[var(--color-border-soft)] bg-[var(--color-surface-1)]"
        >
          <img
            src={img.cloudinary.url}
            alt={img.prompt}
            className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Action buttons */}
          <div className="absolute bottom-0 inset-x-0 p-3 flex items-center justify-between gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <Link
              to={`/gallery/${img._id}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-white/15 hover:bg-white/25 backdrop-blur-md text-white transition-colors"
            >
              <HiOutlineEye /> View
            </Link>
            <Link
              to={`/edit/${img._id}`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-md text-white transition-colors"
              aria-label="Edit"
            >
              <HiOutlinePencil />
            </Link>
            <button
              onClick={() => setActive({ id: img._id, type: "download" })}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-md text-white transition-colors"
              aria-label="Download"
            >
              <HiOutlineDownload />
            </button>
            <button
              onClick={() => setActive({ id: img._id, type: "share" })}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-md text-white transition-colors"
              aria-label="Share"
            >
              <HiOutlineShare />
            </button>
          </div>

          {/* Floating menus */}
          {active?.id === img._id && active.type === "download" && (
            <DownloadMenu
              imageId={img._id}
              onClose={() => setActive(null)}
              anchor="right"
            />
          )}
          {active?.id === img._id && active.type === "share" && (
            <ShareMenu
              image={img}
              onClose={() => setActive(null)}
              anchor="right"
            />
          )}
        </motion.div>
      ))}
    </motion.div>
  );
};

export default GeneratedResultGrid;
