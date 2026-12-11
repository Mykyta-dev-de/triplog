import { create } from "zustand";

import {
    createJSONStorage,
    persist,
} from "zustand/middleware";

import { storage } from "./storage";

type SortOrder = "upcoming" | "past";

interface SettingsState {
  sortOrder: SortOrder;
  hydrated: boolean;

  toggleSortOrder: () => void;
  setHydrated: (value: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      sortOrder: "upcoming",

      hydrated: false,

      toggleSortOrder: () =>
        set((state) => ({
          sortOrder:
            state.sortOrder === "upcoming"
              ? "past"
              : "upcoming",
        })),

      setHydrated: (value) =>
        set({ hydrated: value }),
    }),
    {
      name: "triplog-settings",

      storage: createJSONStorage(() => storage),

      partialize: (state) => ({
        sortOrder: state.sortOrder,
      }),

      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.error("Hydration error:", error);
        }

        state?.setHydrated(true);
      },
    }
  )
);