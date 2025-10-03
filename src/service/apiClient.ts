"use client";
import axios from "axios";

// Production-ready Axios instance with Authorization and basic 401 handling
const apiClient = axios.create({
  baseURL: "",
  withCredentials: false,
  timeout: 20000,
});

apiClient.interceptors.request.use((config) => {
  try {
    // Prefer token from in-memory store if available
    const getAuthStore = (globalThis as any)?.useAuthStore as
      | (() => { token?: string })
      | undefined;
    const tokenFromStore = typeof getAuthStore === "function" ? getAuthStore()?.token : undefined;

    // Fallback to cookie
    let token = tokenFromStore;
    if (!token && typeof document !== "undefined") {
      const match = document.cookie.match(/(?:^|; )jwt=([^;]*)/);
      token = match ? decodeURIComponent(match[1]) : undefined;
    }

    if (token) {
      config.headers = {
        ...(config.headers || {}),
        Authorization: `Bearer ${token}`,
      } as any;
    }

    // Normalize request URL: force absolute API paths
    const url = config.url ?? "";
    const isAbsolute = /^https?:\/\//i.test(url);
    const isApiPath = url.startsWith("/api/");
    if (!isAbsolute && !isApiPath) {
      config.url = "/api/" + url.replace(/^\/+/g, "");
    }
  } catch {
    // no-op: never block the request
  }
  return config;
});

apiClient.interceptors.response.use(
  (resp) => resp,
  (error) => {
    if (error?.response?.status === 401) {
      if (typeof window !== "undefined") {
        // Optional: redirect to sign-in preserving path
        const current = window.location.pathname + window.location.search;
        const signin = "/Auth/SignIn?next=" + encodeURIComponent(current);
        if (!window.location.pathname.startsWith("/Auth")) {
          window.location.href = signin;
        }
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;


