// Share popover with social channels + copy-link.

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTwitter,
  FaFacebook,
  FaWhatsapp,
  FaPinterest,
  FaLinkedinIn,
} from "react-icons/fa";
import { HiOutlineLink } from "react-icons/hi";

import {
  buildTwitterShare,
  buildFacebookShare,
  buildLinkedInShare,
  buildPinterestShare,
  buildWhatsAppShare,
  copyToClipboard,
} from "../../utils/shareLinks";

const ShareMenu = ({ image, onClose, anchor = "right" }) => {
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose?.();
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [onClose]);

  // For sharing we use the Cloudinary URL of the image
  const shareUrl = image.cloudinary?.url || window.location.href;
  const text = `Check out this AI artwork I made with Visionary AI: "${image.prompt?.slice(0, 80)}..."`;

  const channels = [
    {
      icon: <FaTwitter />,
      label: "Twitter",
      onClick: () => window.open(buildTwitterShare(shareUrl, text), "_blank"),
      color: "#1DA1F2",
    },
    {
      icon: <FaFacebook />,
      label: "Facebook",
      onClick: () => window.open(buildFacebookShare(shareUrl), "_blank"),
      color: "#1877F2",
    },
    {
      icon: <FaLinkedinIn />,
      label: "LinkedIn",
      onClick: () => window.open(buildLinkedInShare(shareUrl, text), "_blank"),
      color: "#0A66C2",
    },
    {
      icon: <FaPinterest />,
      label: "Pinterest",
      onClick: () =>
        window.open(buildPinterestShare(shareUrl, shareUrl, text), "_blank"),
      color: "#E60023",
    },
    {
      icon: <FaWhatsapp />,
      label: "WhatsApp",
      onClick: () => window.open(buildWhatsAppShare(shareUrl, text), "_blank"),
      color: "#25D366",
    },
    {
      icon: <HiOutlineLink />,
      label: "Copy link",
      onClick: () => {
        copyToClipboard(shareUrl, "Link copied to clipboard");
        onClose?.();
      },
      color: "#A855F7",
    },
  ];

  const positions = {
    right: "right-3 bottom-14",
    bottom: "right-0 top-full mt-2",
    left: "left-3 bottom-14",
  };

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.92, y: 6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 6 }}
        transition={{ duration: 0.18 }}
        className={`absolute ${positions[anchor]} z-30 min-w-[200px] glass-card rounded-xl overflow-hidden shadow-xl p-2`}
        onClick={(e) => e.stopPropagation()}
      >
        {channels.map((c) => (
          <button
            key={c.label}
            onClick={c.onClick}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-white hover:bg-white/5 transition-colors"
          >
            <span className="text-lg" style={{ color: c.color }}>
              {c.icon}
            </span>
            {c.label}
          </button>
        ))}
      </motion.div>
    </AnimatePresence>
  );
};

export default ShareMenu;
