import api from "./axios";

export const editAPI = {
  // multipart: sourceImageId, prompt, mask (file), image? (file)
  inpaint: (formData) => api.post("/edit", formData),
};
