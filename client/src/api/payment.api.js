import api from "./axios";

export const paymentAPI = {
  checkout: (data) => api.post("/payment/checkout", data),
  verify: (sessionId) => api.get(`/payment/verify/${sessionId}`),
  history: (params) => api.get("/payment/history", { params }),
};
