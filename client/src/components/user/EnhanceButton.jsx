// Magic Enhance button — sends the current prompt to gpt-5.5 for rewriting.

import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { HiOutlineSparkles } from "react-icons/hi";
import { toast } from "react-toastify";
import { runEnhance } from "../../app/features/generationSlice";

const EnhanceButton = () => {
  const dispatch = useDispatch();
  const { prompt, isEnhancing, isGenerating } = useSelector(
    (s) => s.generation,
  );

  const disabled = !prompt.trim() || isEnhancing || isGenerating;

  const handleEnhance = async () => {
    if (disabled) return;
    try {
      await dispatch(runEnhance(prompt)).unwrap();
      toast.success("✨ Prompt enhanced!");
    } catch {
      /* error toast handled by axios interceptor */
    }
  };

  return (
    <motion.button
      onClick={handleEnhance}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.03 } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
      className="relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold overflow-hidden text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      style={{
        background:
          "linear-gradient(135deg, var(--color-cyan-glow), var(--color-violet-glow))",
      }}
    >
      {/* Shimmer overlay while enhancing */}
      {isEnhancing && <span className="absolute inset-0 animate-shimmer" />}

      <motion.span
        animate={isEnhancing ? { rotate: 360 } : {}}
        transition={
          isEnhancing ? { duration: 1.4, repeat: Infinity, ease: "linear" } : {}
        }
      >
        <HiOutlineSparkles className="text-base" />
      </motion.span>

      {isEnhancing ? "Enhancing..." : "Magic Enhance"}
    </motion.button>
  );
};

export default EnhanceButton;
