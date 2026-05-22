import api from "./axios";

export const enhanceAPI = {
  enhance: (prompt) => api.post("/enhance", { prompt }),
};
