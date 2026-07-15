import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { adminLoginApi, adminLogoutApi, adminCheckAuthApi } from '../api/adminAuth';


export const checkAdminAuth = createAsyncThunk('adminAuth/checkAdminAuth', async (_, thunkAPI) => {
  try {
    const res = await adminCheckAuthApi();
    console.log(res.admin)
    return res.admin;
  } catch{
    return thunkAPI.rejectWithValue(null);
  }
});

export const adminLogin = createAsyncThunk('adminAuth/adminLogin', async ({ email, password }, thunkAPI) => {
  try {
    const res = await adminLoginApi(email, password);
    return res.admin;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || 'Login failed');
  }
});

export const adminLogout = createAsyncThunk('adminAuth/adminLogout', async () => {
  await adminLogoutApi();
  return null;
});

const adminAuthSlice = createSlice({
  name: 'adminAuth',
  initialState: {
    admin: null,
    loading: true, // same reasoning as user auth: unknown-until-checked, not "logged out"
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(checkAdminAuth.pending, (state) => {
        state.loading = true;
      })
      .addCase(checkAdminAuth.fulfilled, (state, action) => {
        state.admin = action.payload;
        state.loading = false;
      })
      .addCase(checkAdminAuth.rejected, (state) => {
        state.admin = null;
        state.loading = false;
      })
      .addCase(adminLogin.fulfilled, (state, action) => {
        state.admin = action.payload;
        state.error = null;
      })
      .addCase(adminLogin.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(adminLogout.fulfilled, (state) => {
        state.admin = null;
      });
  },
});

export default adminAuthSlice.reducer;