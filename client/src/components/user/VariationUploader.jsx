// Drag-and-drop reference image picker for variations.

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineUpload,
  HiOutlinePhotograph,
  HiOutlineX,
} from "react-icons/hi";

const VariationUploader = ({ onFileSelected, file }) => {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (f) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      alert("Please upload an image file.");
      return;
    }
    setPreview(URL.createObjectURL(f));
    onFileSelected?.(f);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const reset = () => {
    setPreview(null);
    onFileSelected?.(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div>
      <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-3">
        Reference image
      </label>

      {preview ? (
        // Preview state
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative rounded-2xl overflow-hidden border border-[var(--color-violet-glow)]/40"
        >
          <img src={preview} alt="Reference" className="w-full h-auto" />
          <button
            onClick={reset}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 backdrop-blur-md text-white hover:bg-red-500/80 transition-colors flex items-center justify-center"
            aria-label="Remove image"
          >
            <HiOutlineX />
          </button>
          {file?.name && (
            <div className="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black/85 text-xs text-[var(--color-text-muted)] truncate">
              {file.name}
            </div>
          )}
        </motion.div>
      ) : (
        // Empty / drop zone state
        <motion.div
          whileHover={{ scale: 1.01 }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          className="relative flex flex-col items-center justify-center gap-3 p-8 sm:p-10 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300"
          style={{
            borderColor: isDragging
              ? "var(--color-violet-glow)"
              : "var(--color-border-soft)",
            background: isDragging
              ? "rgba(168, 85, 247, 0.08)"
              : "var(--color-surface-1)",
          }}
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(168,85,247,0.15), rgba(236,72,153,0.15))",
            }}
          >
            <HiOutlinePhotograph className="text-3xl text-[var(--color-violet-glow)]" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-white">
              Drop an image here, or{" "}
              <span className="text-[var(--color-violet-glow)]">browse</span>
            </p>
            <p className="text-xs text-[var(--color-text-dim)] mt-1">
              JPG, PNG, WEBP · max 10 MB
            </p>
          </div>
        </motion.div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
};

export default VariationUploader;
