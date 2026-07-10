import { create } from "zustand";

import { employeeService } from "../lib/services/employeeService";

export const useEmployeeStore = create((set) => ({
  /** @type {Array<object>} */
  employees: [],
  isLoading: false,
  error: null,

  /**
   * Fetch employees from the backend.
   * @param {boolean} [includeInactive=false] - Whether to include inactive employees.
   */
  fetchEmployees: async (includeInactive = false) => {
    set({ isLoading: true, error: null });

    try {
      const { data } = await employeeService.list(includeInactive);
      set({ employees: data.employees, isLoading: false });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to load employees.";

      set({ isLoading: false, error: message });
    }
  },

  /**
   * Add an employee to the local list (used after creating via API or locally).
   */
  addEmployee: (employee) =>
    set((state) => ({
      employees: [employee, ...state.employees],
    })),

  /**
   * Clear any error state.
   */
  clearError: () => set({ error: null }),
}));
