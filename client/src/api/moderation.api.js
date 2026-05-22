import api from "./axios";

export const moderationAPI = {
  listImages: (params) => api.get("/admin/moderation/images", { params }),
  getImage: (id) => api.get(`/admin/moderation/images/${id}`),
  deleteImage: (id) => api.delete(`/admin/moderation/images/${id}`),
  disableUser: (id) => api.patch(`/admin/moderation/users/${id}/disable`),
};
