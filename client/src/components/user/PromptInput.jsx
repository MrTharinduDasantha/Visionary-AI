// Auto-resizing textarea with character counter and the Magic Enhance slot.

import { useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { HiOutlinePencilAlt } from "react-icons/hi";
import { setPrompt } from "../../app/features/generationSlice";
import EnhanceButton from "./EnhanceButton";

const MAX_LENGTH = 1000;

const PromptInput = () => {
  const dispatch = useDispatch();
  const { prompt, isGenerating } = useSelector((s) => s.generation);
  const textareaRef = useRef(null);

  // Auto-grow the textarea as the user types
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 280)}px`;
  }, [prompt]);

  return (
    <div className="relative">
      <div
        className="relative glass-card rounded-2xl overflow-hidden border-2 transition-all duration-300 focus-within:border-[var(--color-violet-glow)] focus-within:shadow-[0_0_0_4px_rgba(168,85,247,0.15)]"
        style={{ borderColor: "var(--color-border-soft)" }}
      >
        {/* Top row — icon */}
        <div className="flex items-center gap-2 px-5 pt-4 text-[var(--color-violet-glow)] text-sm font-medium">
          <HiOutlinePencilAlt />
          <span>Describe your vision</span>
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={prompt}
          onChange={(e) => dispatch(setPrompt(e.target.value))}
          disabled={isGenerating}
          maxLength={MAX_LENGTH}
          placeholder="A cyberpunk samurai under cherry blossom rain, cinematic lighting, ultra-detailed..."
          rows={3}
          className="w-full px-5 py-3 bg-transparent text-base sm:text-lg text-white placeholder-[var(--color-text-dim)] outline-none resize-none disabled:opacity-60"
          style={{ minHeight: "100px" }}
        />

        {/* Footer */}
        <div className="flex items-center justify-between px-5 pb-4 pt-1 gap-3">
          <EnhanceButton />
          <span className="text-xs text-[var(--color-text-dim)] tabular-nums">
            {prompt.length} / {MAX_LENGTH}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PromptInput;
