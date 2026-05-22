import api from "./axios";

export const variationAPI = {
  // Two modes:
  //   - JSON body: { sourceImageId, count }
  //   - FormData:  referenceImage + count
  create: (payload) => {
    if (payload instanceof FormData) {
      return api.post("/variation", payload);
    }
    return api.post("/variation", payload);
  },
};
