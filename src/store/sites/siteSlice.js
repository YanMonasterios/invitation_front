import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sites: [],
  errorMessage: null,
};

export const siteSlice = createSlice({
  name: "sites",
  initialState,
  reducers: {
    onLoadSites: (state, { payload }) => {
      state.sites = payload;
    },
    onAddSite: (state, { payload }) => {
      state.sites.push(payload);
    },
    onDeleteSite: (state, { payload }) => {
      state.sites = state.sites.filter(site => site.id !== payload);
    },
    onSetError: (state, { payload }) => {
      state.errorMessage = payload;
    },
    onClearError: (state) => {
      state.errorMessage = null;
    }
  },
});

export const {
  onLoadSites,
  onAddSite,
  onDeleteSite,
  onSetError,
  onClearError
} = siteSlice.actions;
