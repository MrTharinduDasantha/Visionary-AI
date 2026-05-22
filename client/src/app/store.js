import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./features/authSlice";
import creditReducer from "./features/creditSlice";
import generationReducer from "./features/generationSlice";
import galleryReducer from "./features/gallerySlice";
import communityReducer from "./features/communitySlice";
import packageReducer from "./features/packageSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    credit: creditReducer,
    generation: generationReducer,
    gallery: galleryReducer,
    community: communityReducer,
    package: packageReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Allow non-serializable Blob/File objects in upload actions
      serializableCheck: {
        ignoredActions: [
          "generation/setReferenceImage",
          "generation/setMaskBlob",
        ],
      },
    }),
});

export default store;
