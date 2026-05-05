import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@api/client";

interface AuthState {
  token: string | null;
  user: any | null;            // ✅ store full user object
  loading: boolean;
  error: string | null;
  successMessage: string | null; // ✅ store backend message
}

const initialState: AuthState = {
  token: localStorage.getItem("token"),// 👈
  user: JSON.parse(localStorage.getItem("user") || "null"), // 👈
  loading: false,
  error: null,
  successMessage: null,
};

export const login = createAsyncThunk(
  "auth/login",
  async ({ identifier, password, rememberMe }: {
    identifier: string; // 👈 was email
    password: string;
    rememberMe: boolean;
  }, thunkAPI) => {
    try {
      const response = await api.post("/login", { identifier, password, rememberMe }); // 👈
      return response.data;
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Login failed, wrong credentials man"
      );
    }
  }
);

// Logout thunk (calls backend /auth/logout)
export const logoutThunk = createAsyncThunk(
  "auth/logout",
  async (_, thunkAPI) => {
    try {
      await api.post("/auth/logout"); // backend route
      return true;
    } catch (err) {
      return thunkAPI.rejectWithValue("Logout failed");
    }
  }
);


export const fetchUser = createAsyncThunk(
  "auth/fetchUser",
  async (_, thunkAPI) => {
    try {
      const response = await api.get("/auth/loggeduser");
      return response.data;
    } catch {
      return thunkAPI.rejectWithValue("Not authenticated");
    }
  }
);

export const checkAuth = createAsyncThunk(
  "auth/checkAuth",
  async (_, thunkAPI) => {
    try {
      const response = await api.get("/auth/check");
      return response.data;
    } catch {
      return thunkAPI.rejectWithValue("Session expired");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;

        state.successMessage = `${action.payload.message}, ${action.payload.user?.fullname}!
        ID : ${action.payload.user?.id}`;

        // 👈 always localStorage, rememberMe only affects token expiry (backend)
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("user", JSON.stringify(action.payload.user)); // 👈

      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(logoutThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // Logout cases
      .addCase(logoutThunk.fulfilled, (state) => {
        state.loading = false;
        state.token = null;
        state.user = null;

        // ✅ success message
        state.successMessage = "Logout successful";
        localStorage.removeItem("token");   // 👈
        localStorage.removeItem("user"); // 👈

      })

    .addCase(logoutThunk.rejected, (state) => {
      // ✅ clear everything regardless - token is expired/invalid anyway
      state.loading = false;
      state.token = null;
      state.user = null;
      state.error = null;
      state.successMessage = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    })
    .addCase(fetchUser.fulfilled, (state, action) => {
      state.user = action.payload.user;
    })
    .addCase(fetchUser.rejected, (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem("token"); // token invalid, clean up
        localStorage.removeItem("user"); // 👈 missing

    })

  .addCase(checkAuth.fulfilled, (state, action) => {
    state.token = localStorage.getItem("token");
    state.user = action.payload.user ?? state.user;
  })
  .addCase(checkAuth.rejected, (state) => {
    state.token = null;
    state.user = null;
    state.error = null;
    state.successMessage = null;
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  })




  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
