import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import api from "../lib/api";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      // ── State ──────────────────────────────────────────────
      user: null,            // { id, email } from the backend
      isAuthenticated: false, // derived flag for quick guards
      isLoading: false,       // true while a network request is in flight
      error: null,           // string | null — last error message

      // ── Actions ────────────────────────────────────────────

      /**
       * Authenticate with email + password.
       * On success: saves token to AsyncStorage, updates user state.
       * On failure: sets error message, does NOT modify auth state.
       *
       * Returns `true` on success, `false` on failure.
       */
      login: async (email, password) => {
        set({ isLoading: true, error: null });

        try {
          const { data } = await api.post("/v1/login", { email, password });

          // Persist the token so Axios interceptor can pick it up
          await AsyncStorage.setItem("authToken", data.token);

          set({
            user: data.user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          return true;
        } catch (error) {
          const message =
            error.response?.data?.message ||
            error.message ||
            "Login failed. Check your connection and try again.";

          set({ isLoading: false, error: message });
          return false;
        }
      },

      /**
       * Clear the session: remove token from storage and reset state.
       */
      logout: async () => {
        await AsyncStorage.removeItem("authToken");
        set({ user: null, isAuthenticated: false, error: null });
      },

      /**
       * Verify the existing token is still valid by calling GET /v1/profile.
       * Call this on app launch to restore (or reject) a persisted session.
       *
       * Returns `true` if the token is valid, `false` otherwise.
       */
      checkAuth: async () => {
        const token = await AsyncStorage.getItem("authToken");
        if (!token) {
          set({ isAuthenticated: false, user: null });
          return false;
        }

        try {
          const { data } = await api.get("/v1/profile");

          // Normalize the user shape — GET /v1/profile returns a Mongoose
          // document { _id, email, … } while POST /v1/login returns
          // { id, email }. Map _id → id so downstream screens always
          // reference user.id.
          const raw = data.user;
          const user = {
            id: raw._id || raw.id,
            email: raw.email,
          };

          set({ user, isAuthenticated: true });
          return true;
        } catch {
          // Token is expired or invalid — clean up
          await AsyncStorage.removeItem("authToken");
          set({ user: null, isAuthenticated: false });
          return false;
        }
      },

      /**
       * Clear any displayed error (e.g. when the user starts typing again).
       */
      clearError: () => set({ error: null }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => AsyncStorage),
      // Only persist these fields — not isLoading or error
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
