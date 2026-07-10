import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Update this to your backend server address.
// - Local dev: http://localhost:3000
// - Android emulator: http://10.0.2.2:3000
// - iOS simulator: http://localhost:3000
// - Physical device: http://<your-machine-ip>:3000
// ── For web / emulator testing keep localhost ──
// ── For physical device: change to your machine's local IP (e.g. http://192.168.x.x:3000) ──
export const API_BASE_URL = "http://localhost:3000";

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
