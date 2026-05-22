import api from "./axios";

export const imageAPI = {
  list: (params) => api.get("/image", { params }),
  getById: (id) => api.get(`/image/${id}`),
  update: (id, data) => api.put(`/image/${id}`, data),
  delete: (id) => api.delete(`/image/${id}`),
};
