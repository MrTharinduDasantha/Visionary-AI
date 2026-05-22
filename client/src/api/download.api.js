import api from "./axios";

export const downloadAPI = {
  // Returns a Blob; format = 'jpg' | 'png'
  download: (id, format = "png") =>
    api.get(`/download/${id}`, {
      params: { format },
      responseType: "blob",
    }),
};
