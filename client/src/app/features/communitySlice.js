import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { communityAPI } from "../../api/community.api";

export const fetchFeed = createAsyncThunk(
  "community/feed",
  async (params = {}) => {
    const { data } = await communityAPI.list(params);
    return data.data; // { posts, pagination }
  },
);

export const togglePostLike = createAsyncThunk(
  "community/toggleLike",
  async ({ postId, liked }, thunkAPI) => {
    try {
      if (liked) {
        await communityAPI.unlike(postId);
        return { postId, liked: false };
      }
      await communityAPI.like(postId);
      return { postId, liked: true };
    } catch (err) {
      return thunkAPI.rejectWithValue(postId);
    }
  },
);

const communitySlice = createSlice({
  name: "community",
  initialState: {
    posts: [],
    pagination: null,
    sort: "newest",
    isLoading: false,
  },
  reducers: {
    setSort: (state, action) => {
      state.sort = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeed.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchFeed.fulfilled, (state, action) => {
        state.posts = action.payload.posts;
        state.pagination = action.payload.pagination;
        state.isLoading = false;
      })
      .addCase(fetchFeed.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(togglePostLike.fulfilled, (state, action) => {
        const { postId, liked } = action.payload;
        state.posts = state.posts.map((p) => {
          if (p._id !== postId) return p;
          return {
            ...p,
            likedByMe: liked,
            likesCount: liked
              ? p.likesCount + 1
              : Math.max(0, p.likesCount - 1),
          };
        });
      });
  },
});

export const { setSort } = communitySlice.actions;
export default communitySlice.reducer;
