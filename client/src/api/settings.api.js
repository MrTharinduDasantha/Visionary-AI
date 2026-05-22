import api from "./axios";

export const settingsAPI = {
  getPublic: () => api.get("/settings/public"),
  getAdmin: () => api.get("/settings/admin"),
  // formData when uploading logo/favicon
  update: (formData) => api.put("/settings/admin", formData),
};
