import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { imageAPI } from "../../api/image.api";

export const fetchGallery = createAsyncThunk(
  "gallery/fetch",
  async (params = {}) => {
    const { data } = await imageAPI.list(params);
    return data.data; // { images, pagination }
  },
);

export const deleteGalleryImage = createAsyncThunk(
  "gallery/delete",
  async (id) => {
    await imageAPI.delete(id);
    return id;
  },
);

export const updateGalleryImage = createAsyncThunk(
  "gallery/update",
  async ({ id, payload }) => {
    const { data } = await imageAPI.update(id, payload);
    return data.data.image;
  },
);

const gallerySlice = createSlice({
  name: "gallery",
  initialState: {
    images: [],
    pagination: null,
    filters: {
      search: "",
      type: "",
      aspectRatio: "",
      sort: "newest",
    },
    isLoading: false,
  },
  reducers: {
    setFilter: (state, action) => {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
    resetFilters: (state) => {
      state.filters = {
        search: "",
        type: "",
        aspectRatio: "",
        sort: "newest",
      };
    },
    // Prepend freshly generated images so they appear instantly
    prependImages: (state, action) => {
      state.images = [...action.payload, ...state.images];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGallery.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchGallery.fulfilled, (state, action) => {
        state.images = action.payload.images;
        state.pagination = action.payload.pagination;
        state.isLoading = false;
      })
      .addCase(fetchGallery.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteGalleryImage.fulfilled, (state, action) => {
        state.images = state.images.filter((i) => i._id !== action.payload);
      })
      .addCase(updateGalleryImage.fulfilled, (state, action) => {
        state.images = state.images.map((i) =>
          i._id === action.payload._id ? action.payload : i,
        );
      });
  },
});

export const { setFilter, resetFilters, prependImages } = gallerySlice.actions;
export default gallerySlice.reducer;
