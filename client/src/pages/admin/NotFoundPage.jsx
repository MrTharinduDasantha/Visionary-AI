// Shared 404 page — used for both user and admin routes that don't match.

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineHome, HiOutlineSparkles } from "react-icons/hi";

import notFound from "../../assets/not-found.png";
import ThemeGlow from "../../components/common/ThemeGlow";

const NotFoundPage = () => {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center px-4 py-12 overflow-hidden">
      <ThemeGlow intensity="subtle" />

      <div className="relative text-center max-w-md">
        <motion.img
          initial={{ opacity: 0, scale: 0.85, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
          src={notFound}
          alt="Page not found"
          className="w-48 sm:w-64 mx-auto mb-6"
        />

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl sm:text-7xl font-bold mb-3"
        >
          <span className="text-gradient">4 0 4</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl sm:text-3xl font-bold mb-3"
        >
          Lost in the multiverse
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-[var(--color-text-muted)] mb-8"
        >
          The page you're looking for doesn't exist or has drifted off into
          another dimension.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <Link to="/" className="btn-primary">
            <HiOutlineHome /> Back Home
          </Link>
          <Link to="/generate" className="btn-ghost">
            <HiOutlineSparkles /> Start Creating
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFoundPage;
