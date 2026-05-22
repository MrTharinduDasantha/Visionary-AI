import api from "./axios";

export const packageAPI = {
  list: () => api.get("/package"),
  getById: (id) => api.get(`/package/${id}`),
};
