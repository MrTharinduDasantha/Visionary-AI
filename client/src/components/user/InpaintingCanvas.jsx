// Canvas-based mask painter for inpainting. Wraps useCanvas with UI controls.

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineRefresh,
  HiOutlineMinus,
  HiOutlinePlus,
} from "react-icons/hi";
import { useCanvas } from "../../hooks/useCanvas";

const InpaintingCanvas = ({
  sourceUrl,
  width = 1024,
  height = 1024,
  onMaskReady,
}) => {
  const {
    canvasRef,
    currentBrush,
    setCurrentBrush,
    startDrawing,
    draw,
    stopDrawing,
    clearMask,
    exportMaskBlob,
  } = useCanvas({ width, height, brushSize: 60 });

  const [maskOpacity, setMaskOpacity] = useState(0.55);

  // Whenever the user stops drawing, emit the latest mask blob
  const handlePointerUp = async (e) => {
    stopDrawing(e);
    if (onMaskReady) {
      const blob = await exportMaskBlob();
      onMaskReady(blob);
    }
  };

  const handleClear = async () => {
    clearMask();
    if (onMaskReady) {
      const blob = await exportMaskBlob();
      onMaskReady(blob);
    }
  };

  return (
    <div className="space-y-4">
      {/* Canvas surface */}
      <div className="relative w-full rounded-2xl overflow-hidden border border-[var(--color-border-soft)] bg-black select-none">
        {/* Source image underneath */}
        <img
          src={sourceUrl}
          alt="Source for editing"
          className="block w-full h-auto pointer-events-none select-none"
          draggable={false}
        />

        {/* Mask canvas — same size, layered on top */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
          style={{ opacity: maskOpacity, mixBlendMode: "screen" }}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={handlePointerUp}
        />
      </div>

      {/* Tools */}
      <motion.div
        layout
        className="glass-card rounded-xl p-4 flex flex-wrap items-center gap-4"
      >
        {/* Brush size */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-[var(--color-text-muted)]">Brush</span>
          <button
            onClick={() => setCurrentBrush((s) => Math.max(10, s - 10))}
            className="p-1.5 rounded-md text-white hover:bg-white/5"
            aria-label="Decrease brush size"
          >
            <HiOutlineMinus />
          </button>
          <span className="text-sm font-semibold tabular-nums w-10 text-center">
            {currentBrush}
          </span>
          <button
            onClick={() => setCurrentBrush((s) => Math.min(180, s + 10))}
            className="p-1.5 rounded-md text-white hover:bg-white/5"
            aria-label="Increase brush size"
          >
            <HiOutlinePlus />
          </button>
        </div>

        {/* Opacity slider */}
        <div className="flex items-center gap-3 flex-1 min-w-[180px]">
          <span className="text-sm text-[var(--color-text-muted)] shrink-0">
            Mask preview
          </span>
          <input
            type="range"
            min="0.2"
            max="0.9"
            step="0.05"
            value={maskOpacity}
            onChange={(e) => setMaskOpacity(Number(e.target.value))}
            className="flex-1 accent-[var(--color-violet-glow)]"
          />
        </div>

        {/* Clear */}
        <button
          onClick={handleClear}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm text-[var(--color-magenta-glow)] hover:bg-[var(--color-magenta-glow)]/10 transition-colors"
        >
          <HiOutlineRefresh /> Clear mask
        </button>
      </motion.div>

      <p className="text-xs text-[var(--color-text-dim)] text-center">
        💡 Paint over the area you want to change, then write a prompt for the
        new content.
      </p>
    </div>
  );
};

export default InpaintingCanvas;
