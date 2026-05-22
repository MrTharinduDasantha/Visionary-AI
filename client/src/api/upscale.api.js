import api from "./axios";

export const upscaleAPI = {
  // body: { sourceImageId, factor }  OR  FormData with image + factor
  upscale: (payload) => api.post("/upscale", payload),
};
