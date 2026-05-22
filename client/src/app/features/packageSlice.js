// Holds the list of credit packages and the user's current selection.

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { packageAPI } from "../../api/package.api";

export const fetchPackages = createAsyncThunk("package/fetch", async () => {
  const { data } = await packageAPI.list();
  return data.data.packages;
});

const packageSlice = createSlice({
  name: "package",
  initialState: {
    packages: [],
    selected: null,
    isLoading: false,
  },
  reducers: {
    selectPackage: (state, action) => {
      state.selected = action.payload;
    },
    clearSelection: (state) => {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPackages.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchPackages.fulfilled, (state, action) => {
        state.packages = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchPackages.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { selectPackage, clearSelection } = packageSlice.actions;
export default packageSlice.reducer;
