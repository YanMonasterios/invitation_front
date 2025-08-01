import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  invitations: [],
  errorMessage: null,
};

export const invitationSlice = createSlice({
  name: "invitation",
  initialState,
  reducers: {
    onLoadInvitations: (state, { payload }) => {
      state.invitations = payload;
    },
    onAddInvitation: (state, { payload }) => {   
      state.invitations.push(payload);
    },
    onSetError: (state, { payload }) => {
      state.errorMessage = payload;
    },
    onClearError: (state) => {
      state.errorMessage = null;
    },
  },
});

export const {
  onLoadInvitations,
  onAddInvitation,  
  onSetError,
  onClearError,
} = invitationSlice.actions;
