import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  baseUrl: "https://www.dbooks.org/api",
};

const apiSlice = createSlice({
  name: "api",
  initialState,
  reducers: {
    setBaseUrl: (state, action) => {
      state.baseUrl = action.payload;
    },
  },
});

export const { setBaseUrl } = apiSlice.actions;

export const selectApiUrls = (state) => {
  const baseUrl = state.api.baseUrl;
  return {
    baseUrl,
    resetBooksUrl: `${baseUrl}/recent`,
    bookDetail: `${baseUrl}/book`,
    searchBaseUrl: `${baseUrl}/search`,
  };
};

export default apiSlice.reducer;
