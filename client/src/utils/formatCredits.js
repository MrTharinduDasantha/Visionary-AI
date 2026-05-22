// "1,250 credits" / "−5" formatting helpers.

export const formatCredits = (amount, options = {}) => {
  const { withSuffix = true, signed = false } = options;
  const num = Number(amount) || 0;
  const sign = signed && num > 0 ? "+" : "";
  const formatted = `${sign}${num.toLocaleString("en-US")}`;
  return withSuffix
    ? `${formatted} ${Math.abs(num) === 1 ? "credit" : "credits"}`
    : formatted;
};

// Compact for chips/badges — "1.2k", "999", "12"
export const formatCreditsCompact = (amount) => {
  const num = Number(amount) || 0;
  if (num < 1000) return num.toString();
  if (num < 1_000_000) return `${(num / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
};
