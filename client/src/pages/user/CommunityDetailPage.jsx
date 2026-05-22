// Full view of a single community post — image, prompt, author, likes.

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineArrowLeft,
  HiOutlineUser,
  HiOutlineCalendar,
} from "react-icons/hi";

import { communityAPI } from "../../api/community.api";
import LikeButton from "../../components/user/LikeButton";
import PromptCopyButton from "../../components/user/PromptCopyButton";
import Loader from "../../components/common/Loader";
import { formatDateTime } from "../../utils/formatDate";

const CommunityDetailPage = () => {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    communityAPI
      .getPost(postId)
      .then((res) => active && setPost(res.data.data.post))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [postId]);

  const handleToggleLike = async () => {
    if (!post) return;
    try {
      if (post.likedByMe) {
        await communityAPI.unlike(post._id);
      } else {
        await communityAPI.like(post._id);
      }
      setPost((p) => ({
        ...p,
        likedByMe: !p.likedByMe,
        likesCount: p.likedByMe ? p.likesCount - 1 : p.likesCount + 1,
      }));
    } catch {
      /* axios toast */
    }
  };

  if (loading) return <Loader fullScreen label="Loading post..." />;
  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="text-[var(--color-text-muted)]">Post not found.</p>
        <Link to="/community" className="btn-ghost mt-4 inline-flex">
          Back to community
        </Link>
      </div>
    );
  }

  const author = post.user || {};
  const image = post.image || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <Link
        to="/community"
        className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white mb-6 transition-colors"
      >
        <HiOutlineArrowLeft /> Back to community
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-3"
        >
          <div className="relative rounded-2xl overflow-hidden border border-[var(--color-border-soft)] bg-black">
            <img
              src={image.cloudinary?.url}
              alt={image.prompt}
              className="w-full h-auto"
            />
          </div>
        </motion.div>

        {/* Details */}
        <div className="lg:col-span-2 space-y-5">
          {/* Author */}
          <div className="card p-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-[var(--color-surface-1)] border border-[var(--color-border-soft)] flex items-center justify-center text-[var(--color-violet-glow)] shrink-0">
                {author.profilePhoto?.url ? (
                  <img
                    src={author.profilePhoto.url}
                    alt={author.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <HiOutlineUser />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-white truncate">
                  {author.name || "Anonymous"}
                </p>
                <p className="text-xs text-[var(--color-text-muted)] flex items-center gap-1">
                  <HiOutlineCalendar />
                  {formatDateTime(post.publishedAt)}
                </p>
              </div>
            </div>
            <LikeButton
              liked={post.likedByMe}
              count={post.likesCount}
              onClick={handleToggleLike}
              size="lg"
            />
          </div>

          {/* Caption */}
          {post.caption && (
            <div className="card p-5">
              <p className="text-white">{post.caption}</p>
            </div>
          )}

          {/* Prompt */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-violet-glow)]">
                Prompt
              </h3>
              <PromptCopyButton text={image.prompt} />
            </div>
            <p className="text-white leading-relaxed">{image.prompt}</p>
          </div>

          {/* Meta */}
          <div className="card p-5 space-y-3 text-sm">
            <Row label="Type" value={image.type} />
            <Row
              label="Dimensions"
              value={`${image.dimensions?.width} × ${image.dimensions?.height}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const Row = ({ label, value }) => (
  <div className="flex items-center justify-between gap-3">
    <span className="text-[var(--color-text-muted)]">{label}</span>
    <span className="text-white font-medium">{value}</span>
  </div>
);

export default CommunityDetailPage;
