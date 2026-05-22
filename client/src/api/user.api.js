import api from "./axios";

export const userAPI = {
  getProfile: () => api.get("/user/profile"),
  updateProfile: (formData) => api.put("/user/profile", formData),
  changePassword: (data) => api.put("/user/password", data),
  deleteAccount: (data) => api.delete("/user/account", { data }),
};
