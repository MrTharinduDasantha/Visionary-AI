// Single Axios instance for the entire app.
// Uses withCredentials so HTTP-only auth cookies flow with every request.

import axios from "axios";
import { toast } from "react-toastify";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL || "https://visionary-ai-theta.vercel.app/api",
  withCredentials: true, // include cookies (JWT lives there)
});

// ────────────────────────────────────────────────────────────
// REQUEST interceptor
// ────────────────────────────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    // Set the right Content-Type when sending FormData
    if (config.data instanceof FormData) {
      config.headers["Content-Type"] = "multipart/form-data";
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ────────────────────────────────────────────────────────────
// RESPONSE interceptor
// ────────────────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const message =
      error.response?.data?.message || error.message || "Something went wrong.";

    // Silent for auth-probe endpoints to avoid noisy toasts on first load
    const silentEndpoints = ["/auth/me"];
    const isSilent = silentEndpoints.some((p) =>
      error.config?.url?.includes(p),
    );

    if (!isSilent) {
      if (status === 401) {
        // Don't spam toasts on session expiry — let routes redirect to login
        if (!error.config?.url?.includes("/auth/login")) {
          toast.error("Session expired. Please log in again.");
        }
      } else if (status === 402) {
        toast.error(message); // insufficient credits
      } else if (status === 403) {
        toast.error(message);
      } else if (status >= 500) {
        toast.error("Server error. Please try again.");
      } else if (status !== 404) {
        toast.error(message);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
