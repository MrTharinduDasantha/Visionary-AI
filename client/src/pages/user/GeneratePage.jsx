// The main workspace — prompt input, settings, generate button, results.

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineSparkles } from "react-icons/hi";
import { toast } from "react-toastify";

import {
  runGeneration,
  setEnhance,
  clearResults,
} from "../../app/features/generationSlice";
import { fetchBalance } from "../../app/features/creditSlice";
import { prependImages } from "../../app/features/gallerySlice";

import PromptInput from "../../components/user/PromptInput";
import DimensionSelector from "../../components/user/DimensionSelector";
import VariationCountSelector from "../../components/user/VariationCountSelector";
import ModelBadge from "../../components/user/ModelBadge";
import GenerationCostPreview from "../../components/user/GenerationCostPreview";
import GenerationProgress from "../../components/user/GenerationProgress";
import GeneratedResultGrid from "../../components/user/GeneratedResultGrid";
import LowCreditBanner from "../../components/user/LowCreditBanner";
import ThemeGlow from "../../components/common/ThemeGlow";

const GeneratePage = () => {
  const dispatch = useDispatch();
  const { prompt, aspectRatio, count, enhance, isGenerating, currentResults } =
    useSelector((s) => s.generation);

  // Refresh credit balance when arriving here
  useEffect(() => {
    dispatch(fetchBalance());
  }, [dispatch]);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt first.");
      return;
    }
    try {
      const result = await dispatch(
        runGeneration({ prompt, aspectRatio, count, enhance }),
      ).unwrap();

      // Refresh balance + prepend new images to gallery cache
      dispatch(fetchBalance());
      if (result?.images?.length) dispatch(prependImages(result.images));

      toast.success(
        `✨ ${result.images.length} image${result.images.length > 1 ? "s" : ""} ready!`,
      );
    } catch {
      /* slice toasts handled */
    }
  };

  return (
    <div className="relative">
      <ThemeGlow intensity="subtle" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3"
        >
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-1.5">
              Generate <span className="text-gradient">Image</span>
            </h1>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
              Describe what you want — the AI does the rest.
            </p>
          </div>
          <ModelBadge />
        </motion.div>

        <LowCreditBanner />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Workspace (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="lg:col-span-3 space-y-5"
          >
            <PromptInput />

            {/* Enhance toggle */}
            <div className="card p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--color-cyan-glow)]/15 text-[var(--color-cyan-glow)] shrink-0">
                  <HiOutlineSparkles />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">
                    Auto-enhance prompt before generating
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Uses gpt-5.5 to enrich your prompt with detail.
                  </p>
                </div>
              </div>
              <button
                onClick={() => dispatch(setEnhance(!enhance))}
                className="relative w-12 h-6 rounded-full transition-colors shrink-0"
                style={{
                  background: enhance
                    ? "linear-gradient(90deg, var(--color-violet-glow), var(--color-magenta-glow))"
                    : "var(--color-surface-3)",
                }}
                aria-pressed={enhance}
              >
                <motion.span
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 32 }}
                  className="absolute top-1 w-4 h-4 rounded-full bg-white"
                  style={{ left: enhance ? "calc(100% - 1.25rem)" : "0.25rem" }}
                />
              </button>
            </div>

            <DimensionSelector />
            <VariationCountSelector />
          </motion.div>

          {/* Sidebar (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="lg:col-span-2 space-y-4 lg:sticky lg:top-24 lg:self-start"
          >
            <GenerationCostPreview />

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="btn-primary w-full text-base py-4"
            >
              <HiOutlineSparkles className="text-xl" />
              {isGenerating ? "Generating..." : "Generate"}
            </button>

            <p className="text-xs text-center text-[var(--color-text-dim)]">
              Generations typically take 5–15 seconds.
            </p>
          </motion.div>
        </div>

        {/* Results area */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="progress"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <GenerationProgress />
              </motion.div>
            ) : currentResults.length > 0 ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-bold">Your results</h2>
                  <button
                    onClick={() => dispatch(clearResults())}
                    className="text-sm text-[var(--color-text-muted)] hover:text-white transition-colors"
                  >
                    Clear
                  </button>
                </div>
                <GeneratedResultGrid />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default GeneratePage;
