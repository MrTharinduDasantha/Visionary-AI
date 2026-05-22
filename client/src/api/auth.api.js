import api from "./axios";

export const authAPI = {
  register: (formData) => api.post("/auth/register", formData),
  login: (data) => api.post("/auth/login", data),
  adminLogin: (data) => api.post("/auth/admin-login", data),
  logout: () => api.post("/auth/logout"),
  me: () => api.get("/auth/me"),
  forgotPassword: (data) => api.post("/auth/forgot-password", data),
  verifyOtp: (data) => api.post("/auth/verify-otp", data),
  resetPassword: (data) => api.post("/auth/reset-password", data),
};
