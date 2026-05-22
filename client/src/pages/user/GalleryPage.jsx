// Personal image gallery with filters, pagination, and deletion.

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { HiOutlinePhotograph } from "react-icons/hi";

import {
  fetchGallery,
  deleteGalleryImage,
} from "../../app/features/gallerySlice";
import { useDebounce } from "../../hooks/useDebounce";

import GalleryFilterBar from "../../components/user/GalleryFilterBar";
import ImageCard from "../../components/user/ImageCard";
import Loader from "../../components/common/Loader";
import emptyGallery from "../../assets/empty-gallery.png";

const GalleryPage = () => {
  const dispatch = useDispatch();
  const { images, isLoading, pagination, filters } = useSelector(
    (s) => s.gallery,
  );
  const debouncedSearch = useDebounce(filters.search, 400);

  useEffect(() => {
    dispatch(
      fetchGallery({
        search: debouncedSearch,
        type: filters.type,
        aspectRatio: filters.aspectRatio,
        sort: filters.sort,
        limit: 12,
      }),
    );
  }, [
    debouncedSearch,
    filters.type,
    filters.aspectRatio,
    filters.sort,
    dispatch,
  ]);

  const handleDelete = async (id) => {
    await dispatch(deleteGalleryImage(id));
  };

  const handleLoadMore = () => {
    const next = (pagination?.page || 1) + 1;
    dispatch(
      fetchGallery({
        search: debouncedSearch,
        type: filters.type,
        aspectRatio: filters.aspectRatio,
        sort: filters.sort,
        limit: 12,
        page: next,
      }),
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-1.5">
              My <span className="text-gradient">Gallery</span>
            </h1>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
              {pagination?.total !== undefined
                ? `${pagination.total} image${pagination.total === 1 ? "" : "s"}`
                : "Your creative library"}
            </p>
          </div>
          <HiOutlinePhotograph className="text-3xl text-[var(--color-violet-glow)] hidden sm:block" />
        </div>
      </motion.div>

      <div className="mb-6">
        <GalleryFilterBar />
      </div>

      {isLoading && images.length === 0 ? (
        <Loader label="Loading your gallery..." />
      ) : images.length === 0 ? (
        <div className="text-center py-16">
          <img
            src={emptyGallery}
            alt=""
            className="mx-auto w-40 mb-6 opacity-80"
          />
          <h3 className="text-xl font-bold mb-2">No images yet</h3>
          <p className="text-[var(--color-text-muted)] mb-6">
            Start creating to see your masterpieces here.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
            {images.map((img) => (
              <ImageCard key={img._id} image={img} onDelete={handleDelete} />
            ))}
          </div>

          {pagination && pagination.page < pagination.totalPages && (
            <div className="flex justify-center mt-10">
              <button
                onClick={handleLoadMore}
                disabled={isLoading}
                className="btn-ghost"
              >
                {isLoading ? "Loading..." : "Load more"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default GalleryPage;
