import api from "./axios";

export const communityAPI = {
  list: (params) => api.get("/community", { params }),
  getPost: (postId) => api.get(`/community/${postId}`),
  publish: (data) => api.post("/community/publish", data),
  unpublish: (imageId) => api.delete(`/community/unpublish/${imageId}`),
  like: (postId) => api.post(`/community/${postId}/like`),
  unlike: (postId) => api.delete(`/community/${postId}/like`),
};
