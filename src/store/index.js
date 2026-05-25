import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import { adminApiSlice } from './apiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [adminApiSlice.reducerPath]: adminApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(adminApiSlice.middleware),
});