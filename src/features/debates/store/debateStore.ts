import { create } from "zustand";
import { persist } from "zustand/middleware";

interface DebateUIState {
  activeDebateId: string | null;
  setActiveDebateId: (debateId: string | null) => void;
  clearDebatesUI: () => void;
}

export const useDebateStore = create<DebateUIState>()(
  persist(
    (set) => ({
      activeDebateId: null,
      setActiveDebateId: (debateId) => set({ activeDebateId: debateId }),
      clearDebatesUI: () => set({ activeDebateId: null }),
    }),
    {
      name: "debate-ui-storage",
      partialize: (state) => ({
        activeDebateId: state.activeDebateId,
      }),
    },
  ),
);
