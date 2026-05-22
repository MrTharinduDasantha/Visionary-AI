import api from "./axios";

export const pricingAPI = {
  getRules: () => api.get("/admin/pricing/rules"),
  updateRules: (data) => api.put("/admin/pricing/rules", data),

  listPackages: () => api.get("/admin/pricing/packages"),
  createPackage: (data) => api.post("/admin/pricing/packages", data),
  updatePackage: (id, data) => api.put(`/admin/pricing/packages/${id}`, data),
  deletePackage: (id) => api.delete(`/admin/pricing/packages/${id}`),
};
