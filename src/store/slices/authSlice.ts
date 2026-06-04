import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginApi } from "../../service/api/authService";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (
    {
      userId,
      password,
    }: {
      userId: string;
      password: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await loginApi(
        userId,
        password
      );

      localStorage.setItem(
        "token",
        response?.data?.token
      );

      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error?.response?.data?.message ||
          "Login Failed"
      );
    }
  }
);

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: null,
    token: localStorage.getItem("token"),
    loading: false,
    error: null as string | null,
  },

  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;

      localStorage.removeItem("token");
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;

        state.user = action.payload.user;
        state.token = action.payload.token;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      });
  },
});

export const { logout } =
  authSlice.actions;

export default authSlice.reducer;