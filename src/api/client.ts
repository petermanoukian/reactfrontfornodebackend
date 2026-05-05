// src/api/client.ts
import axios from "axios";
import { API_BASE_URL } from "@config/config";
import store from "@store/index";
import { logout } from "@store/authSlice"; // adjust path if needed

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Request interceptor - attach token
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  }

  return config;
});

// Response interceptor - handle expired token
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLogoutRoute = error.config?.url?.includes("/auth/logout");

    if (error.response?.status === 401 && !isLogoutRoute) {
      store.dispatch(logout());
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;
