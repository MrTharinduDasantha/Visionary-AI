// Manages the active workspace: current prompt, settings, in-flight job, results.

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { generationAPI } from "../../api/generation.api";
import { enhanceAPI } from "../../api/enhance.api";

export const runGeneration = createAsyncThunk(
  "generation/run",
  async (payload, thunkAPI) => {
    try {
      const { data } = await generationAPI.create(payload);
      return data.data; // { generation, images }
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Generation failed",
      );
    }
  },
);

export const runEnhance = createAsyncThunk(
  "generation/enhance",
  async (prompt, thunkAPI) => {
    try {
      const { data } = await enhanceAPI.enhance(prompt);
      return data.data; // { original, enhanced, cost }
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Enhance failed",
      );
    }
  },
);

const generationSlice = createSlice({
  name: "generation",
  initialState: {
    prompt: "",
    aspectRatio: "square",
    count: 1,
    enhance: false,
    enhancedPrompt: "",
    isEnhancing: false,
    isGenerating: false,
    currentGeneration: null,
    currentResults: [], // freshly generated images for the result grid
    error: null,
  },
  reducers: {
    setPrompt: (state, action) => {
      state.prompt = action.payload;
    },
    setAspectRatio: (state, action) => {
      state.aspectRatio = action.payload;
    },
    setCount: (state, action) => {
      state.count = Math.max(1, Math.min(4, action.payload));
    },
    setEnhance: (state, action) => {
      state.enhance = Boolean(action.payload);
    },
    clearResults: (state) => {
      state.currentResults = [];
      state.currentGeneration = null;
    },
    resetWorkspace: (state) => {
      state.prompt = "";
      state.aspectRatio = "square";
      state.count = 1;
      state.enhance = false;
      state.enhancedPrompt = "";
      state.currentResults = [];
      state.currentGeneration = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Generation
      .addCase(runGeneration.pending, (state) => {
        state.isGenerating = true;
        state.error = null;
      })
      .addCase(runGeneration.fulfilled, (state, action) => {
        state.isGenerating = false;
        state.currentGeneration = action.payload.generation;
        state.currentResults = action.payload.images;
      })
      .addCase(runGeneration.rejected, (state, action) => {
        state.isGenerating = false;
        state.error = action.payload;
      })
      // Enhance
      .addCase(runEnhance.pending, (state) => {
        state.isEnhancing = true;
      })
      .addCase(runEnhance.fulfilled, (state, action) => {
        state.isEnhancing = false;
        state.enhancedPrompt = action.payload.enhanced;
        state.prompt = action.payload.enhanced; // auto-replace
      })
      .addCase(runEnhance.rejected, (state) => {
        state.isEnhancing = false;
      });
  },
});

export const {
  setPrompt,
  setAspectRatio,
  setCount,
  setEnhance,
  clearResults,
  resetWorkspace,
} = generationSlice.actions;

export default generationSlice.reducer;
