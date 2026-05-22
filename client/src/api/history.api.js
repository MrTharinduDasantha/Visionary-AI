import api from "./axios";

export const historyAPI = {
  list: (params) => api.get("/history", { params }),
  getById: (id) => api.get(`/history/${id}`),
  clear: () => api.delete("/history"),
};
