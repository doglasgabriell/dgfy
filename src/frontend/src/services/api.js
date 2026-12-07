import axios from "axios";
import { clearSession, getToken } from "../utils/auth";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { Accept: "application/json" },
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url ?? "";
    const isAuthRoute = url.includes("login") || url.includes("register");
    if (error.response?.status === 401 && !isAuthRoute) {
      clearSession();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export default api;
