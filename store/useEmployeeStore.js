import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useEmployeeStore = create(
  persist(
    (set) => ({
      employees: [],

      // Persist employee records so newly added staff remain visible after navigation.
      addEmployee: (employee) =>
        set((state) => ({
          employees: [employee, ...state.employees],
        })),
    }),
    {
      name: "employee-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
