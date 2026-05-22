import api from "./axios";

export const creditAPI = {
  getBalance: () => api.get("/credit/balance"),
  getTransactions: (params) => api.get("/credit/transactions", { params }),
};
