import api from "./axios";

export const generationAPI = {
  // body: { prompt, aspectRatio, count, enhance }
  create: (data) => api.post("/generation", data),
  getById: (id) => api.get(`/generation/${id}`),
};
