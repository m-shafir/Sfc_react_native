import { create } from "zustand";

import { dashboardService } from "../lib/services/dashboardService";

export const useDashboardStore = create((set) => ({
  /** @type {object|null} */
  data: null,
  isLoading: false,
  error: null,

  /**
   * Fetch dashboard data from the backend.
   * Handles loading, error, and success states.
   */
  fetchDashboard: async () => {
    set({ isLoading: true, error: null });

    try {
      const { data } = await dashboardService.get();
      set({ data: data.dashboard, isLoading: false });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to load dashboard data.";

      set({ isLoading: false, error: message });
    }
  },
}));
