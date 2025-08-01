import { configureStore } from '@reduxjs/toolkit'
import { authSlice } from './auth/authSlice';
import { siteSlice } from './sites/siteSlice';
import { invitationSlice } from './invitation/invitationSlice';


export const store = configureStore({
  reducer: {
      auth: authSlice.reducer,
      sites: siteSlice.reducer,
      invitation: invitationSlice.reducer,
    
  },
  middleware: (getDefaulMiddleware) => getDefaulMiddleware({
    serializableCheck: false
  })
})