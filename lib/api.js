import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// API base URL — configured via EXPO_PUBLIC_API_URL env variable.
// Create a .env file in the project root with:
//   EXPO_PUBLIC_API_URL=http://localhost:3000
//
// Common values:
// - Local dev / iOS simulator: http://localhost:3000
// - Android emulator:          http://10.0.2.2:3000
// - Physical device:           http://<your-machine-ip>:3000
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000";

// Simple event emitter for session expiry — lets the root layout
// listen and redirect to login when the token is invalidated.
const sessionListeners = new Set();

export const authEvents = {
  onSessionExpired: (callback) => {
    sessionListeners.add(callback);
    return () => sessionListeners.delete(callback);
  },
  emitSessionExpired: () => {
    sessionListeners.forEach((cb) => cb());
  },
};

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

// ── Request interceptor: attach JWT token ──────────────────────
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ── Response interceptor: handle 401 (token expired/invalid) ───
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem("authToken");
      authEvents.emitSessionExpired();
    }
    return Promise.reject(error);
  },
);

export default api;
