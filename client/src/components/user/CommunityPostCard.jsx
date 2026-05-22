// Tile for a public community post with author, like button, and prompt-peek.

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineUser } from "react-icons/hi";
import { formatRelative } from "../../utils/formatDate";
import LikeButton from "./LikeButton";

const CommunityPostCard = ({ post, onToggleLike }) => {
  const author = post.user || {};
  const image = post.image || {};

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group relative rounded-2xl overflow-hidden border border-[var(--color-border-soft)] bg-[var(--color-surface-1)] hover:border-[var(--color-violet-glow)]/50 transition-colors"
    >
      {/* Image */}
      <Link to={`/community/${post._id}`} className="block relative">
        <img
          src={image.cloudinary?.url}
          alt={image.prompt || "Community artwork"}
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Prompt peek on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <p className="text-sm text-white line-clamp-3">{image.prompt}</p>
        </div>
      </Link>

      {/* Meta footer */}
      <div className="flex items-center justify-between p-3 sm:p-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[var(--color-border-soft)] shrink-0 bg-[var(--color-surface-2)] flex items-center justify-center text-[var(--color-violet-glow)]">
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
            <p className="text-sm font-semibold text-white truncate">
              {author.name || "Anonymous"}
            </p>
            <p className="text-xs text-[var(--color-text-dim)]">
              {formatRelative(post.publishedAt)}
            </p>
          </div>
        </div>

        <LikeButton
          liked={post.likedByMe}
          count={post.likesCount}
          onClick={() =>
            onToggleLike?.({ postId: post._id, liked: post.likedByMe })
          }
        />
      </div>
    </motion.div>
  );
};

export default CommunityPostCard;
