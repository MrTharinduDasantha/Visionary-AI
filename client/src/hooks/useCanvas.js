// Canvas-drawing primitives for the inpainting mask painter.
// The "mask" is a black image where the WHITE strokes mark editable regions.

import { useEffect, useRef, useState, useCallback } from "react";

export const useCanvas = ({
  width = 1024,
  height = 1024,
  brushSize = 40,
} = {}) => {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentBrush, setCurrentBrush] = useState(brushSize);

  // Initialize the canvas with a fully OPAQUE BLACK background.
  // Strokes will paint WHITE — yielding a proper OpenAI inpainting mask.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, width, height);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#fff";
    ctxRef.current = ctx;
  }, [width, height]);

  // Convert a pointer event to canvas-space coordinates
  const getPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches?.[0]?.clientX ?? e.clientX;
    const clientY = e.touches?.[0]?.clientY ?? e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const startDrawing = (e) => {
    const { x, y } = getPos(e);
    ctxRef.current.beginPath();
    ctxRef.current.moveTo(x, y);
    ctxRef.current.lineWidth = currentBrush;
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const { x, y } = getPos(e);
    ctxRef.current.lineTo(x, y);
    ctxRef.current.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    ctxRef.current.closePath();
    setIsDrawing(false);
  };

  const clearMask = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = "#fff";
  }, [width, height]);

  // Returns the mask as a PNG Blob ready to POST to the server
  const exportMaskBlob = useCallback(
    () =>
      new Promise((resolve) => {
        canvasRef.current.toBlob((blob) => resolve(blob), "image/png");
      }),
    [],
  );

  return {
    canvasRef,
    isDrawing,
    currentBrush,
    setCurrentBrush,
    startDrawing,
    draw,
    stopDrawing,
    clearMask,
    exportMaskBlob,
  };
};
