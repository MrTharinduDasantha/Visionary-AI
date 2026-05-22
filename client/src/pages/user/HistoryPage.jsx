// Generation audit trail.

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineClock, HiOutlineTrash } from "react-icons/hi";
import { toast } from "react-toastify";

import { historyAPI } from "../../api/history.api";
import HistoryRow from "../../components/user/HistoryRow";
import Loader from "../../components/common/Loader";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import emptyHistory from "../../assets/empty-history.png";

const TYPE_FILTERS = [
  { value: "", label: "All" },
  { value: "text-to-image", label: "Generations" },
  { value: "variation", label: "Variations" },
  { value: "edit", label: "Edits" },
  { value: "upscale", label: "Upscales" },
];

const HistoryPage = () => {
  const [generations, setGenerations] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState("");
  const [clearOpen, setClearOpen] = useState(false);
  const [clearing, setClearing] = useState(false);

  const fetchHistory = async (page = 1) => {
    setLoading(true);
    try {
      const res = await historyAPI.list({ type: typeFilter, page, limit: 10 });
      setGenerations(res.data.data.generations);
      setPagination(res.data.data.pagination);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typeFilter]);

  const handleClear = async () => {
    setClearing(true);
    try {
      await historyAPI.clear();
      setGenerations([]);
      setPagination(null);
      toast.success("History cleared.");
    } finally {
      setClearing(false);
      setClearOpen(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-1.5">
            <span className="text-gradient">History</span>
          </h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            Every generation, edit, and upscale you've made.
          </p>
        </div>
        <HiOutlineClock className="text-3xl text-[var(--color-violet-glow)] hidden sm:block" />
      </motion.div>

      {/* Filters + clear */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div className="flex gap-2 overflow-x-auto -mx-1 px-1">
          {TYPE_FILTERS.map((t) => (
            <button
              key={t.value}
              onClick={() => setTypeFilter(t.value)}
              className="px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all"
              style={{
                background:
                  typeFilter === t.value
                    ? "linear-gradient(135deg, var(--color-violet-glow), var(--color-magenta-glow))"
                    : "var(--color-surface-2)",
                color:
                  typeFilter === t.value ? "white" : "var(--color-text-muted)",
                border:
                  typeFilter === t.value
                    ? "1px solid transparent"
                    : "1px solid var(--color-border-soft)",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {generations.length > 0 && (
          <button
            onClick={() => setClearOpen(true)}
            className="inline-flex items-center gap-1.5 text-sm text-[var(--color-magenta-glow)] hover:underline shrink-0"
          >
            <HiOutlineTrash /> Clear all
          </button>
        )}
      </div>

      {/* List */}
      {loading ? (
        <Loader />
      ) : generations.length === 0 ? (
        <div className="text-center py-16">
          <img
            src={emptyHistory}
            alt=""
            className="mx-auto w-40 mb-6 opacity-80"
          />
          <h3 className="text-xl font-bold mb-2">No history yet</h3>
          <p className="text-[var(--color-text-muted)]">
            Your generations will appear here.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {generations.map((g) => (
              <HistoryRow key={g._id} generation={g} />
            ))}
          </div>

          {pagination && pagination.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: pagination.totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => fetchHistory(i + 1)}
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

      <ConfirmDialog
        isOpen={clearOpen}
        onClose={() => setClearOpen(false)}
        onConfirm={handleClear}
        title="Clear history?"
        message="This removes all history entries from your account. Your generated images stay safe in your gallery."
        confirmLabel="Clear history"
        danger
        isLoading={clearing}
      />
    </div>
  );
};

export default HistoryPage;
