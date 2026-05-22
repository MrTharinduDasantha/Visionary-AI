// Aspect-ratio presets + helpers.

export const ASPECT_RATIOS = [
  {
    key: "square",
    label: "Square",
    icon: "1:1",
    width: 1024,
    height: 1024,
    description: "Perfect for social posts and avatars",
  },
  {
    key: "portrait",
    label: "Portrait",
    icon: "2:3",
    width: 1024,
    height: 1536,
    description: "Mobile wallpapers, posters, vertical art",
  },
  {
    key: "landscape",
    label: "Landscape",
    icon: "3:2",
    width: 1536,
    height: 1024,
    description: "Banners, hero images, desktop wallpapers",
  },
];

export const getAspectRatio = (key) =>
  ASPECT_RATIOS.find((r) => r.key === key) || ASPECT_RATIOS[0];

// CSS aspect-ratio value (e.g. "1024 / 1536")
export const aspectCss = (key) => {
  const r = getAspectRatio(key);
  return `${r.width} / ${r.height}`;
};
