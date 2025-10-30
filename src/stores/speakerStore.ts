import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Speaker } from "../types/Speaker";
import * as speakerApi from "../routes/speakerRoutes";

interface SpeakerState {
  speakers: Speaker[];
  getSpeakers: () => Promise<void>;
  createSpeaker: (
    formData: FormData
  ) => Promise<{ success: boolean; error?: string }>;
  editSpeaker: (
    speakerId: number,
    formData: FormData
  ) => Promise<{ success: boolean; error?: string }>;
  deleteSpeaker: (
    speakerId: number
  ) => Promise<{ success: boolean; error?: string }>;
  clearSpeakers: () => void;
}

export const useSpeakerStore = create<SpeakerState>()(
  persist(
    (set) => ({
      speakers: [],

      clearSpeakers: () => set({ speakers: [] }),

      getSpeakers: async () => {
        try {
          const fetchedSpeakers = await speakerApi.getSpeakers();
          set({ speakers: fetchedSpeakers });
        } catch (err) {
          console.error("Failed to fetch speakers:", err);
          set({ speakers: [] });
        }
      },

      createSpeaker: async (formData: FormData) => {
        try {
          const newSpeaker = await speakerApi.createSpeaker(formData);

          if (newSpeaker.profile_image) {
            newSpeaker.profile_image += `?ts=${Date.now()}`;
          }

          set((state) => ({
            speakers: [...state.speakers, newSpeaker],
          }));

          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Create Speaker failed",
          };
        }
      },

      editSpeaker: async (speakerId: number, formData: FormData) => {
        try {
          const updatedSpeaker = await speakerApi.editSpeaker(
            speakerId,
            formData
          );

          if (updatedSpeaker.profile_image) {
            updatedSpeaker.profile_image += `?ts=${Date.now()}`;
          }

          set((state) => ({
            speakers: state.speakers.map((s) =>
              s.speaker_id === speakerId ? updatedSpeaker : s
            ),
          }));

          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Edit Speaker failed",
          };
        }
      },

      deleteSpeaker: async (speakerId: number) => {
        try {
          await speakerApi.deleteSpeaker(speakerId);

          set((state) => ({
            speakers: state.speakers.filter((s) => s.speaker_id !== speakerId),
          }));

          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Delete Speaker failed",
          };
        }
      },
    }),

    {
      name: "speaker-storage",
      partialize: (state) => ({
        speakers: state.speakers,
      }),
    }
  )
);
