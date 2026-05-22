import api from "./axios";

export const adminUserAPI = {
  list: (params) => api.get("/admin/users", { params }),
  getById: (id) => api.get(`/admin/users/${id}`),
  update: (id, data) => api.put(`/admin/users/${id}`, data),
  toggleStatus: (id, isActive) =>
    api.patch(`/admin/users/${id}/status`, { isActive }),
  adjustCredits: (id, data) => api.post(`/admin/users/${id}/credits`, data),
  getCreditHistory: (id, params) =>
    api.get(`/admin/users/${id}/credit-history`, { params }),
  getPayments: (id) => api.get(`/admin/users/${id}/payments`),
  delete: (id) => api.delete(`/admin/users/${id}`),
};
