import api from "./axios";

export const aiConfigAPI = {
  get: () => api.get("/admin/ai-config"),
  update: (data) => api.put("/admin/ai-config", data),
};
