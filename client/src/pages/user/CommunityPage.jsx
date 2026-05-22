// Public community feed with sort tabs and infinite-style pagination.

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { HiOutlineSparkles, HiOutlineGlobe } from "react-icons/hi";

import {
  fetchFeed,
  setSort,
  togglePostLike,
} from "../../app/features/communitySlice";
import CommunityPostCard from "../../components/user/CommunityPostCard";
import Loader from "../../components/common/Loader";
import ThemeGlow from "../../components/common/ThemeGlow";
import emptyCommunity from "../../assets/empty-community.png";

const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "trending", label: "Trending" },
];

const CommunityPage = () => {
  const dispatch = useDispatch();
  const { posts, isLoading, sort, pagination } = useSelector(
    (s) => s.community,
  );

  useEffect(() => {
    dispatch(fetchFeed({ sort, limit: 12 }));
  }, [dispatch, sort]);

  const handleSort = (val) => {
    dispatch(setSort(val));
  };

  const handleLoadMore = () => {
    const next = (pagination?.page || 1) + 1;
    dispatch(fetchFeed({ sort, limit: 12, page: next }));
  };

  return (
    <div className="relative pb-20">
      {/* Header */}
      <div className="relative overflow-hidden">
        <ThemeGlow intensity="subtle" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full text-sm font-medium border border-[var(--color-violet-glow)]/40 text-[var(--color-violet-soft)]"
                style={{ background: "rgba(168, 85, 247, 0.10)" }}
              >
                <HiOutlineGlobe className="text-[var(--color-cyan-glow)]" />
                Community
              </motion.span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                Inspired by{" "}
                <span className="text-gradient">creators worldwide</span>.
              </h1>
              <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
                Browse, like, and discover prompts from the Visionary AI
                community.
              </p>
            </div>

            <div className="flex bg-[var(--color-surface-1)] rounded-lg p-1">
              {SORTS.map((s) => (
                <button
                  key={s.value}
                  onClick={() => handleSort(s.value)}
                  className={`px-4 py-2 text-sm font-semibold rounded-md transition-all ${
                    sort === s.value
                      ? "bg-[var(--color-violet-glow)]/20 text-[var(--color-violet-glow)]"
                      : "text-[var(--color-text-muted)] hover:text-white"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading && posts.length === 0 ? (
          <Loader label="Loading community feed..." />
        ) : posts.length === 0 ? (
          <div className="text-center py-16">
            <img
              src={emptyCommunity}
              alt=""
              className="mx-auto w-40 mb-6 opacity-80"
            />
            <h3 className="text-xl font-bold mb-2">Nothing here yet</h3>
            <p className="text-[var(--color-text-muted)]">
              Be the first to publish an artwork to the community.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
              {posts.map((post) => (
                <CommunityPostCard
                  key={post._id}
                  post={post}
                  onToggleLike={(p) => dispatch(togglePostLike(p))}
                />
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
    </div>
  );
};

export default CommunityPage;
