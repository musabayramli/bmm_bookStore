
import { configureStore } from "@reduxjs/toolkit";
import apiReducer from "./apiSlice";
import wishlistReducer from "./wishlistSlice";

export const store = configureStore({
  reducer: {
    api: apiReducer,
    wishlist: wishlistReducer,
  },
});
