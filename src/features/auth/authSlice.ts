import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

interface User {
  id: number;
  email: string;
  username: string;
  token?: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  success: string | null;
}

const initialState: AuthState = {
  user: JSON.parse(localStorage.getItem("user") || "null"), // restore session
  loading: false,
  error: null,
  success: null,
};

// 🔑 LOGIN
export const loginUser = createAsyncThunk<
  User,
  { username: string; password: string },
  { rejectValue: string }
>("auth/loginUser", async (credentials, thunkAPI) => {
  try {
    const response = await axios.post("https://fakestoreapi.com/auth/login", {
      username: credentials.username,
      password: credentials.password,
    });

    // Fakestore API just returns a token
    return {
      id: Date.now(),
      username: credentials.username,
      email: `${credentials.username}@fakestore.com`,
      token: response.data.token,
    };
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      return thunkAPI.rejectWithValue(
        err.response?.data || "Invalid username or password"
      );
    }
    return thunkAPI.rejectWithValue("An unexpected error occurred");
  }
});

// 📝 REGISTER
export const registerUser = createAsyncThunk<
  User,
  { username: string; email: string; password: string },
  { rejectValue: string }
>("auth/registerUser", async (userData, thunkAPI) => {
  try {
    const response = await axios.post("https://fakestoreapi.com/users", {
      email: userData.email,
      username: userData.username,
      password: userData.password,
    });

    return {
      id: response.data.id,
      username: response.data.username,
      email: response.data.email,
    };
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      return thunkAPI.rejectWithValue(
        err.response?.data || "Registration failed"
      );
    }
    return thunkAPI.rejectWithValue("An unexpected error occurred");
  }
});

// 🚪 LOGOUT
export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
  return true;
});

// 🔥 Slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthState: (state) => {
      state.error = null;
      state.success = null;
      state.loading = false;
    },
    logout: (state) => {
      state.user = null;
      state.error = null;
      state.success = null;
      state.loading = false;
      localStorage.removeItem("user");
    },
  },
  extraReducers: (builder) => {
    // LOGIN
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.user = action.payload;
        state.success = "Login successful!";
        localStorage.setItem("user", JSON.stringify(action.payload));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // REGISTER
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(registerUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.user = action.payload;
        state.success = "Registration successful! Please log in.";
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // LOGOUT
    builder.addCase(logoutUser.fulfilled, (state) => {
      state.user = null;
      state.error = null;
      state.success = null;
      state.loading = false;
      localStorage.removeItem("user");
    });
  },
});

export const { clearAuthState, logout } = authSlice.actions;
export default authSlice.reducer;
