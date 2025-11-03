import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Speaker } from "../types/Speaker";
import * as speakerApi from "../routes/speakerRoutes";
import type {
  CreateSpeakerData,
  EditSpeakerData,
  PresignedUrlResponse,
} from "../types/Speaker";

interface SpeakerState {
  speakers: Speaker[];
  getPresignedUploadUrl: (contentType: string) => Promise<PresignedUrlResponse>;
  getSpeakers: () => Promise<void>;
  createSpeaker: (
    speakerData: CreateSpeakerData
  ) => Promise<{ success: boolean; error?: string }>;
  editSpeaker: (
    speakerId: number,
    speakerData: EditSpeakerData
  ) => Promise<{ success: boolean; error?: string }>;
  deleteSpeaker: (
    speakerId: number
  ) => Promise<{ success: boolean; error?: string }>;
  clearSpeakers: () => void;
}

export const useSpeakerStore = create<SpeakerState>()(
  persist(
    (set, get) => ({
      speakers: [],

      clearSpeakers: () => set({ speakers: [] }),

      getPresignedUploadUrl: async (contentType: string) => {
        try {
          const response = await speakerApi.getPresignedUploadUrl(contentType);
          return response;
        } catch (err: any) {
          throw new Error(
            err.message || "Failed to get presigned URL from store"
          );
        }
      },

      getSpeakers: async () => {
        try {
          const fetchedSpeakers = await speakerApi.getSpeakers();
          console.log("Speakers recibidos desde la API:", fetchedSpeakers);
          set({ speakers: fetchedSpeakers });
        } catch (err) {
          console.error("Failed to fetch speakers:", err);
          set({ speakers: [] });
        }
      },

      createSpeaker: async (speakerData: CreateSpeakerData) => {
        try {
          await speakerApi.createSpeaker(speakerData);

          await get().getSpeakers();

          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Create Speaker failed",
          };
        }
      },

      editSpeaker: async (speakerId: number, speakerData: EditSpeakerData) => {
        try {
          await speakerApi.editSpeaker(speakerId, speakerData);

          await get().getSpeakers();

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

          await get().getSpeakers();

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
