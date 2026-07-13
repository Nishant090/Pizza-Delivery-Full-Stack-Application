import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../api/axiosInstance";


export const checkAuth = createAsyncThunk(
  "auth/checkAuth",
  async (_, thunkApi) => {
    try {
      const res = await axiosInstance.get("/auth/me");
      return res.data.user;
    } catch {
      return thunkApi.rejectWithValue(null);
    }
  },
);

export const login = createAsyncThunk(
  "/auth/login",
  async ({ email, password }, thunkApi) => {
    try {
      const res = await axiosInstance.post("/auth/login", { email, password });
      return res.data.user;
    } catch (err) {
      return thunkApi.rejectWithValue(
        err?.response?.data?.message || "Login Failed",
      );
    }
  },
);

export const register = createAsyncThunk(
  "/auth/register",
  async ({ username, email, password }, thunkApi) => {
    try {
      const res = await axiosInstance.post("/auth/register", {
        username,
        email,
        password,
      });
      
      return res.data.message;
     
    } catch (err) {
      return thunkApi.rejectWithValue(
        err?.response?.data?.message || "Registration Failed",
      );
    }
  },
);

export const logout = createAsyncThunk("/auth/logout", async () => {
  await axiosInstance.post("/auth/logout");
  return null;
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: true,
    error: null,
  },

  // reducers: for SYNCHRONOUS state changes only (none needed here yet)

  reducers: {},
  // extraReducers: handles the pending/fulfilled/rejected cases generated
  // automatically by our createAsyncThunk calls above
  extraReducers: (builder) => {
    builder
      // checkAuth
      .addCase(checkAuth.pending, (state) => {
        state.loading = true;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.user = action.payload; // action.payload = whatever the thunk returned
        state.loading = false;
      })
      .addCase(checkAuth.rejected, (state) => {
        state.user = null; // not logged in — not a real error, so we don't set `error`
        state.loading = false;
      })
      // login
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.error = action.payload; // the message we passed via rejectWithValue
      })
      // register
      .addCase(register.rejected, (state, action) => {
        state.error = action.payload;
      })
      // logout
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export default authSlice.reducer;