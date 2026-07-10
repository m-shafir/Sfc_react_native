import { create } from "zustand";

import { employeeService } from "../lib/services/employeeService";

export const useEmployeeStore = create((set) => ({
  /** @type {Array<object>} */
  employees: [],
  isLoading: false,
  isCreating: false,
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
   * Create an employee via the API and prepend it to the local list.
   * Returns the created employee on success, or null on failure.
   *
   * @param {object} employeeData - Employee data matching the API schema.
   * @returns {Promise<object|null>}
   */
  createEmployee: async (employeeData) => {
    set({ isCreating: true, error: null });

    try {
      const { data } = await employeeService.create(employeeData);
      const created = data.employee;

      set((state) => ({
        employees: [created, ...state.employees],
        isCreating: false,
      }));

      return created;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to create employee.";

      set({ isCreating: false, error: message });
      return null;
    }
  },

  /**
   * Clear any error state.
   */
  clearError: () => set({ error: null }),
}));
