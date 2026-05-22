// Lightweight date formatters built on date-fns.
import { format, formatDistanceToNow, parseISO } from "date-fns";

const toDate = (input) => (typeof input === "string" ? parseISO(input) : input);

// "Mar 14, 2026"
export const formatDate = (input) => {
  if (!input) return "";
  return format(toDate(input), "MMM d, yyyy");
};

// "Mar 14, 2026 · 4:32 PM"
export const formatDateTime = (input) => {
  if (!input) return "";
  return format(toDate(input), "MMM d, yyyy · h:mm a");
};

// "3 hours ago"
export const formatRelative = (input) => {
  if (!input) return "";
  return formatDistanceToNow(toDate(input), { addSuffix: true });
};

// "2026-03-14"
export const formatISODate = (input) => {
  if (!input) return "";
  return format(toDate(input), "yyyy-MM-dd");
};
