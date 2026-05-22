import api from "./axios";

export const adminAPI = {
  getDashboard: () => api.get("/admin/dashboard/dashboard"),
  getRevenueChart: (days = 30) =>
    api.get("/admin/dashboard/charts/revenue", { params: { days } }),
  getGenerationsChart: (days = 30) =>
    api.get("/admin/dashboard/charts/generations", { params: { days } }),
  getTopUsers: (limit = 5) =>
    api.get("/admin/dashboard/charts/top-users", { params: { limit } }),
};
