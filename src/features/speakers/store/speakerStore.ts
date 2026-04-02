import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SpeakerState {
  selectedSpeakerId: string | null;
  setSelectedSpeakerId: (speakerId: string | null) => void;
  clearSpeakers: () => void;
}

export const useSpeakerStore = create<SpeakerState>()(
  persist(
    (set) => ({
      selectedSpeakerId: null,
      setSelectedSpeakerId: (speakerId) => set({ selectedSpeakerId: speakerId }),
      clearSpeakers: () => set({ selectedSpeakerId: null }),
    }),

    {
      name: "speaker-storage",
      partialize: (state) => ({
        selectedSpeakerId: state.selectedSpeakerId,
      }),
    },
  ),
);
