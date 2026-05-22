// Search + filters for the personal gallery. Wires into gallerySlice.

import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { HiOutlineSearch, HiOutlineX } from "react-icons/hi";
import { setFilter, resetFilters } from "../../app/features/gallerySlice";

const TYPES = [
  { value: "", label: "All Types" },
  { value: "text-to-image", label: "Generations" },
  { value: "variation", label: "Variations" },
  { value: "edit", label: "Edits" },
  { value: "upscale", label: "Upscaled" },
];

const RATIOS = [
  { value: "", label: "All Sizes" },
  { value: "square", label: "Square" },
  { value: "portrait", label: "Portrait" },
  { value: "landscape", label: "Landscape" },
];

const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
];

const GalleryFilterBar = () => {
  const dispatch = useDispatch();
  const filters = useSelector((s) => s.gallery.filters);

  const hasActive =
    filters.search ||
    filters.type ||
    filters.aspectRatio ||
    filters.sort !== "newest";

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
    >
      {/* Search */}
      <div className="relative flex-1 min-w-0">
        <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] text-lg" />
        <input
          type="text"
          value={filters.search}
          onChange={(e) =>
            dispatch(setFilter({ key: "search", value: e.target.value }))
          }
          placeholder="Search prompts, titles, tags..."
          className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] text-white placeholder-[var(--color-text-dim)] focus:border-[var(--color-violet-glow)] outline-none transition"
        />
        {filters.search && (
          <button
            onClick={() => dispatch(setFilter({ key: "search", value: "" }))}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-white"
          >
            <HiOutlineX />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <FilterSelect
          value={filters.type}
          onChange={(v) => dispatch(setFilter({ key: "type", value: v }))}
          options={TYPES}
        />
        <FilterSelect
          value={filters.aspectRatio}
          onChange={(v) =>
            dispatch(setFilter({ key: "aspectRatio", value: v }))
          }
          options={RATIOS}
        />
        <FilterSelect
          value={filters.sort}
          onChange={(v) => dispatch(setFilter({ key: "sort", value: v }))}
          options={SORTS}
        />

        {hasActive && (
          <button
            onClick={() => dispatch(resetFilters())}
            className="px-3 py-2 text-sm text-[var(--color-magenta-glow)] hover:text-white transition-colors"
          >
            Clear
          </button>
        )}
      </div>
    </motion.div>
  );
};

const FilterSelect = ({ value, onChange, options }) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="px-3 py-2.5 rounded-xl bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] text-sm text-white focus:border-[var(--color-violet-glow)] outline-none transition cursor-pointer"
  >
    {options.map((o) => (
      <option
        key={o.value}
        value={o.value}
        className="bg-[var(--color-surface-2)]"
      >
        {o.label}
      </option>
    ))}
  </select>
);

export default GalleryFilterBar;
