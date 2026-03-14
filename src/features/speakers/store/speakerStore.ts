import { create } from "zustand";
import { persist } from "zustand/middleware";

import * as speakerApi from "../services/speakerRoutes";
import type {
  Speaker,
  CreateSpeakerData,
  EditSpeakerData,
  PresignedUrlResponse,
  PresignedUrlRequest,
} from "../types/Speaker";

interface SpeakerState {
  speakers: Speaker[];
  getPresignedUploadUrl: (
    request: PresignedUrlRequest,
  ) => Promise<PresignedUrlResponse>;
  getSpeakers: () => Promise<void>;
  createSpeaker: (
    speakerData: CreateSpeakerData,
  ) => Promise<{ success: boolean; error?: string }>;
  editSpeaker: (
    speakerId: string,
    speakerData: EditSpeakerData,
  ) => Promise<{ success: boolean; error?: string }>;
  deleteSpeaker: (
    speakerId: string,
  ) => Promise<{ success: boolean; error?: string }>;
  clearSpeakers: () => void;
}

export const useSpeakerStore = create<SpeakerState>()(
  persist(
    (set, get) => ({
      speakers: [],

      clearSpeakers: () => set({ speakers: [] }),

      getPresignedUploadUrl: async (request: PresignedUrlRequest) => {
        try {
          const response = await speakerApi.getPresignedUploadUrl(request);
          return response;
        } catch (err: any) {
          throw new Error(
            err.message || "Failed to get presigned URL from store",
          );
        }
      },

      getSpeakers: async () => {
        try {
          const fetchedSpeakers = await speakerApi.getSpeakers();
          set({ speakers: fetchedSpeakers });
        } catch (err) {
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

      editSpeaker: async (speakerId: string, speakerData: EditSpeakerData) => {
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

      deleteSpeaker: async (speakerId: string) => {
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
    },
  ),
);

(async () => {
  try {
    const { useAuthStore } = await import("../../auth/store/authStore");

    useAuthStore.subscribe((state) => {
      if (state.isAuthenticated) {
        useSpeakerStore
          .getState()
          .getSpeakers()
          .catch((err) =>
            console.error("❌ Failed to refresh speakers after auth:", err),
          );
      } else {
        useSpeakerStore.getState().clearSpeakers();
      }
    });
  } catch (err) {
    console.error("❌ Failed to register speakerStore auth subscription:", err);
  }
})();
