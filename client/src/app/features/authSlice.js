import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authAPI } from "../../api/auth.api";

// ─── Thunks ────────────────────────────────────────────────
export const loadCurrentUser = createAsyncThunk(
  "auth/loadCurrent",
  async (_, thunkAPI) => {
    try {
      const { data } = await authAPI.me();
      return data.data.user;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  },
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, thunkAPI) => {
    try {
      const { data } = await authAPI.login(credentials);
      return data.data.user;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Login failed",
      );
    }
  },
);

export const adminLoginThunk = createAsyncThunk(
  "auth/adminLogin",
  async (credentials, thunkAPI) => {
    try {
      const { data } = await authAPI.adminLogin(credentials);
      return data.data.user;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Admin login failed",
      );
    }
  },
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (formData, thunkAPI) => {
    try {
      const { data } = await authAPI.register(formData);
      return data.data.user;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Registration failed",
      );
    }
  },
);

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  await authAPI.logout();
});

// ─── Slice ─────────────────────────────────────────────────
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isLoading: false,
    isInitialized: false, // becomes true after first loadCurrentUser call
    error: null,
  },
  reducers: {
    // Local updates after profile edit / credit changes
    setUser: (state, action) => {
      state.user = action.payload;
    },
    updateUserCredits: (state, action) => {
      if (state.user) state.user.credits = action.payload;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // loadCurrentUser
      .addCase(loadCurrentUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loadCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoading = false;
        state.isInitialized = true;
      })
      .addCase(loadCurrentUser.rejected, (state) => {
        state.user = null;
        state.isLoading = false;
        state.isInitialized = true;
      })

      // login (user)
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoading = false;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // login (admin)
      .addCase(adminLoginThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(adminLoginThunk.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoading = false;
      })
      .addCase(adminLoginThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // register
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export const { setUser, updateUserCredits, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
