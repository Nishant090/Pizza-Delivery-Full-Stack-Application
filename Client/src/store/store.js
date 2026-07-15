import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import cartReducer from './cartSlice';
import adminAuthReducer from './adminAuthSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    adminAuth: adminAuthReducer, // now accessible as state.adminAuth
  },
});