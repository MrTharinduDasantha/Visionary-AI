// Generate stylistic variations from an existing or uploaded image.

import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { HiOutlineSparkles, HiOutlineArrowLeft } from "react-icons/hi";
import { toast } from "react-toastify";

import { imageAPI } from "../../api/image.api";
import { variationAPI } from "../../api/variation.api";
import { fetchBalance } from "../../app/features/creditSlice";
import { prependImages } from "../../app/features/gallerySlice";

import VariationUploader from "../../components/user/VariationUploader";
import VariationCountSelector from "../../components/user/VariationCountSelector";
import GenerationProgress from "../../components/user/GenerationProgress";
import GeneratedResultGrid from "../../components/user/GeneratedResultGrid";
import Loader from "../../components/common/Loader";
import { clearResults, setCount } from "../../app/features/generationSlice";
import { useSelector } from "react-redux";

const VariationsPage = () => {
  const { sourceId } = useParams(); // optional — set when navigating from gallery
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { count, isGenerating, currentResults } = useSelector(
    (s) => s.generation,
  );

  const [sourceImage, setSourceImage] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // If we have a sourceId from URL, load the existing image
  useEffect(() => {
    if (!sourceId) return;
    setLoading(true);
    imageAPI
      .getById(sourceId)
      .then((res) => setSourceImage(res.data.data.image))
      .finally(() => setLoading(false));
  }, [sourceId]);

  // Clear results on mount
  useEffect(() => {
    dispatch(clearResults());
  }, [dispatch]);

  const handleGenerate = async () => {
    if (!sourceImage && !uploadedFile) {
      toast.error("Choose a source image first.");
      return;
    }

    try {
      let res;
      if (uploadedFile) {
        const fd = new FormData();
        fd.append("referenceImage", uploadedFile);
        fd.append("count", count);
        res = await variationAPI.create(fd);
      } else {
        res = await variationAPI.create({
          sourceImageId: sourceImage._id,
          count,
        });
      }
      dispatch(fetchBalance());
      const images = res.data.data.images;
      dispatch(prependImages(images));
      // Stash results in generation slice for the result grid
      dispatch({
        type: "generation/runGeneration/fulfilled",
        payload: { generation: res.data.data.generation, images },
      });
      toast.success(
        `${images.length} variation${images.length > 1 ? "s" : ""} ready!`,
      );
    } catch {
      /* axios toast */
    }
  };

  if (loading) return <Loader fullScreen label="Loading source image..." />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {sourceImage && (
        <Link
          to={`/gallery/${sourceImage._id}`}
          className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white mb-6 transition-colors"
        >
          <HiOutlineArrowLeft /> Back to source image
        </Link>
      )}

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl sm:text-4xl font-bold mb-2"
      >
        Create <span className="text-gradient">Variations</span>
      </motion.h1>
      <p className="text-[var(--color-text-muted)] mb-8">
        Generate stylistic remixes of any image — uploaded or from your gallery.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Source */}
        <div className="lg:col-span-3 space-y-5">
          {sourceImage ? (
            <div className="card overflow-hidden">
              <p className="text-xs uppercase tracking-wider text-[var(--color-cyan-glow)] px-4 pt-4">
                Source from gallery
              </p>
              <img
                src={sourceImage.cloudinary.url}
                alt={sourceImage.prompt}
                className="w-full h-auto"
              />
            </div>
          ) : (
            <VariationUploader
              file={uploadedFile}
              onFileSelected={setUploadedFile}
            />
          )}
        </div>

        {/* Controls */}
        <div className="lg:col-span-2 space-y-5 lg:sticky lg:top-24 lg:self-start">
          <VariationCountSelector />

          <button
            onClick={handleGenerate}
            disabled={isGenerating || (!sourceImage && !uploadedFile)}
            className="btn-primary w-full text-base py-4"
          >
            <HiOutlineSparkles />{" "}
            {isGenerating ? "Generating..." : "Generate Variations"}
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="mt-10">
        {isGenerating ? (
          <GenerationProgress />
        ) : currentResults.length > 0 ? (
          <>
            <h2 className="text-xl font-bold mb-5">Variations</h2>
            <GeneratedResultGrid />
          </>
        ) : null}
      </div>
    </div>
  );
};

export default VariationsPage;
