// Platform-wide image moderation — browse, inspect, delete, disable users.

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineSearch, HiOutlineShieldExclamation } from "react-icons/hi";
import { toast } from "react-toastify";

import { moderationAPI } from "../../api/moderation.api";
import { useDebounce } from "../../hooks/useDebounce";
import ModerationTable from "../../components/admin/ModerationTable";
import ModerationDetailModal from "../../components/admin/ModerationDetailModal";
import Loader from "../../components/common/Loader";

const TYPE_FILTERS = [
  { value: "", label: "All" },
  { value: "text-to-image", label: "Generations" },
  { value: "variation", label: "Variations" },
  { value: "edit", label: "Edits" },
  { value: "upscale", label: "Upscales" },
];

const VISIBILITY_FILTERS = [
  { value: "", label: "All" },
  { value: "true", label: "Public" },
  { value: "false", label: "Private" },
];

const ModerationPage = () => {
  const [images, setImages] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [isPublic, setIsPublic] = useState("");
  const [page, setPage] = useState(1);

  // Detail modal
  const [selected, setSelected] = useState(null);

  const debouncedSearch = useDebounce(search, 400);

  const fetchImages = async () => {
    setLoading(true);
    try {
      const res = await moderationAPI.listImages({
        search: debouncedSearch,
        type,
        isPublic,
        page,
        limit: 20,
      });
      setImages(res.data.data.images);
      setPagination(res.data.data.pagination);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, type, isPublic, page]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, type, isPublic]);

  const handleView = (image) => setSelected(image);

  const handleDeleteImage = async (image) => {
    try {
      await moderationAPI.deleteImage(image._id);
      toast.success("Image deleted.");
      setImages((list) => list.filter((i) => i._id !== image._id));
    } catch {
      /* axios toast */
    }
  };

  const handleDisableUser = async (user) => {
    try {
      await moderationAPI.disableUser(user._id);
      toast.success(`${user.name} has been disabled.`);
      // Refresh the list so the user's images show updated status
      fetchImages();
    } catch {
      /* axios toast */
    }
  };

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-1 flex items-center gap-2">
            <HiOutlineShieldExclamation className="text-[var(--color-magenta-glow)]" />
            Moderation
          </h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            {pagination?.total !== undefined
              ? `${pagination.total} image${pagination.total === 1 ? "" : "s"} on the platform`
              : "Inspect and moderate every image."}
          </p>
        </div>
      </motion.div>

      {/* Toolbar */}
      <div className="glass-card rounded-2xl p-3 sm:p-4 flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] text-lg" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by prompt..."
            className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] text-white placeholder-[var(--color-text-dim)] focus:border-[var(--color-violet-glow)] outline-none transition"
          />
        </div>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] text-sm text-white focus:border-[var(--color-violet-glow)] outline-none transition cursor-pointer"
        >
          {TYPE_FILTERS.map((f) => (
            <option
              key={f.value}
              value={f.value}
              className="bg-[var(--color-surface-2)]"
            >
              {f.label}
            </option>
          ))}
        </select>

        <select
          value={isPublic}
          onChange={(e) => setIsPublic(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] text-sm text-white focus:border-[var(--color-violet-glow)] outline-none transition cursor-pointer"
        >
          {VISIBILITY_FILTERS.map((f) => (
            <option
              key={f.value}
              value={f.value}
              className="bg-[var(--color-surface-2)]"
            >
              {f.label}
            </option>
          ))}
        </select>
      </div>

      {/* Grid */}
      {loading ? (
        <Loader />
      ) : (
        <>
          <ModerationTable
            images={images}
            onView={handleView}
            onDelete={handleDeleteImage}
          />

          {pagination && pagination.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: pagination.totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className="w-9 h-9 rounded-lg text-sm font-semibold transition-all"
                  style={{
                    background:
                      pagination.page === i + 1
                        ? "linear-gradient(135deg, var(--color-violet-glow), var(--color-magenta-glow))"
                        : "var(--color-surface-2)",
                    color:
                      pagination.page === i + 1
                        ? "white"
                        : "var(--color-text-muted)",
                  }}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      <ModerationDetailModal
        image={selected}
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        onDeleteImage={handleDeleteImage}
        onDisableUser={handleDisableUser}
      />
    </div>
  );
};

export default ModerationPage;
