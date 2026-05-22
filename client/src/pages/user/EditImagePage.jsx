// Two-tab editor: Inpainting (mask painter + prompt) and Upscaling (2x/4x).

import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlinePencilAlt,
  HiOutlineArrowsExpand,
  HiOutlineArrowLeft,
  HiOutlineSparkles,
} from "react-icons/hi";
import { toast } from "react-toastify";

import { imageAPI } from "../../api/image.api";
import { editAPI } from "../../api/edit.api";
import { upscaleAPI } from "../../api/upscale.api";
import { fetchBalance } from "../../app/features/creditSlice";
import { useDispatch } from "react-redux";

import InpaintingCanvas from "../../components/user/InpaintingCanvas";
import UpscaleControls from "../../components/user/UpscaleControls";
import Loader from "../../components/common/Loader";

const EditImagePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("inpaint"); // 'inpaint' | 'upscale'

  // Inpaint state
  const [editPrompt, setEditPrompt] = useState("");
  const [maskBlob, setMaskBlob] = useState(null);
  const [editing, setEditing] = useState(false);

  // Upscale state
  const [factor, setFactor] = useState(2);
  const [upscaling, setUpscaling] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    imageAPI
      .getById(id)
      .then((res) => active && setImage(res.data.data.image))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  const handleInpaint = async () => {
    if (!editPrompt.trim())
      return toast.error("Enter a prompt for the masked area.");
    if (!maskBlob) return toast.error("Paint a mask first.");

    setEditing(true);
    try {
      const fd = new FormData();
      fd.append("sourceImageId", image._id);
      fd.append("prompt", editPrompt);
      fd.append("mask", maskBlob, "mask.png");

      const res = await editAPI.inpaint(fd);
      dispatch(fetchBalance());
      toast.success("✨ Edit applied!");
      navigate(`/gallery/${res.data.data.image._id}`);
    } catch {
      /* axios toast */
    } finally {
      setEditing(false);
    }
  };

  const handleUpscale = async () => {
    setUpscaling(true);
    try {
      const res = await upscaleAPI.upscale({
        sourceImageId: image._id,
        factor,
      });
      dispatch(fetchBalance());
      toast.success(`Image upscaled ${factor}×! ✨`);
      navigate(`/gallery/${res.data.data.image._id}`);
    } catch {
      /* axios toast */
    } finally {
      setUpscaling(false);
    }
  };

  if (loading) return <Loader fullScreen label="Loading editor..." />;
  if (!image) {
    return (
      <div className="text-center py-20">
        <p className="text-[var(--color-text-muted)]">Image not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <Link
        to={`/gallery/${image._id}`}
        className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white mb-6 transition-colors"
      >
        <HiOutlineArrowLeft /> Back to image
      </Link>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl sm:text-4xl font-bold mb-2"
      >
        Edit <span className="text-gradient">Image</span>
      </motion.h1>
      <p className="text-[var(--color-text-muted)] mb-6">
        Refine your masterpiece — repaint regions or upscale to higher detail.
      </p>

      {/* Tabs */}
      <div className="inline-flex bg-[var(--color-surface-1)] rounded-xl p-1 mb-6">
        <TabBtn
          icon={<HiOutlinePencilAlt />}
          label="Inpainting"
          active={tab === "inpaint"}
          onClick={() => setTab("inpaint")}
        />
        <TabBtn
          icon={<HiOutlineArrowsExpand />}
          label="Upscaling"
          active={tab === "upscale"}
          onClick={() => setTab("upscale")}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Canvas area */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {tab === "inpaint" ? (
              <motion.div
                key="inpaint-canvas"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <InpaintingCanvas
                  sourceUrl={image.cloudinary.url}
                  width={image.dimensions.width}
                  height={image.dimensions.height}
                  onMaskReady={setMaskBlob}
                />
              </motion.div>
            ) : (
              <motion.div
                key="upscale-preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl overflow-hidden border border-[var(--color-border-soft)] bg-black"
              >
                <img
                  src={image.cloudinary.url}
                  alt={image.prompt}
                  className="w-full h-auto"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar controls */}
        <div className="lg:col-span-2 space-y-4">
          {tab === "inpaint" ? (
            <>
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Prompt for the masked area
                </label>
                <textarea
                  value={editPrompt}
                  onChange={(e) => setEditPrompt(e.target.value)}
                  placeholder="Describe what should appear where you painted..."
                  className="input-field resize-none"
                  rows={5}
                />
              </div>

              <button
                onClick={handleInpaint}
                disabled={editing || !editPrompt.trim() || !maskBlob}
                className="btn-primary w-full"
              >
                <HiOutlineSparkles />{" "}
                {editing ? "Applying edit..." : "Apply Edit"}
              </button>
            </>
          ) : (
            <>
              <UpscaleControls
                factor={factor}
                onChange={setFactor}
                disabled={upscaling}
              />

              <div className="card p-4 text-sm text-[var(--color-text-muted)]">
                Current size:{" "}
                <span className="text-white font-semibold">
                  {image.dimensions.width} × {image.dimensions.height}
                </span>
                <br />
                After {factor}× upscale:{" "}
                <span className="text-[var(--color-cyan-glow)] font-semibold">
                  {image.dimensions.width * factor} ×{" "}
                  {image.dimensions.height * factor}
                </span>
              </div>

              <button
                onClick={handleUpscale}
                disabled={upscaling}
                className="btn-primary w-full"
              >
                <HiOutlineArrowsExpand />{" "}
                {upscaling ? "Upscaling..." : `Upscale ${factor}×`}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const TabBtn = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
    style={{
      background: active
        ? "linear-gradient(135deg, var(--color-violet-glow)/30, var(--color-magenta-glow)/20)"
        : "transparent",
      color: active ? "white" : "var(--color-text-muted)",
    }}
  >
    {icon} {label}
  </button>
);

export default EditImagePage;
