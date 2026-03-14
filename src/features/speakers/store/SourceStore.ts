import { create } from "zustand";
import { persist } from "zustand/middleware";

import * as sourceApi from "../services/sourceRoutes";
import type {
  Source,
  CreateSourceData,
  UpdateSourceData,
  PresignedUrlResponseSource,
} from "../types/Source";

interface SourceState {
  sources: Source[];
  getPresignedUploadUrl: (
    contentType: string,
  ) => Promise<PresignedUrlResponseSource>;
  getSources: () => Promise<void>;
  createSource: (
    data: CreateSourceData,
  ) => Promise<{ success: boolean; error?: string }>;
  updateSource: (
    sourceId: string,
    data: UpdateSourceData,
  ) => Promise<{ success: boolean; error?: string }>;
  deleteSource: (
    sourceId: string,
  ) => Promise<{ success: boolean; error?: string }>;
  clearSources: () => void;
}

export const useSourceStore = create<SourceState>()(
  persist(
    (set, get) => ({
      sources: [],

      clearSources: () => set({ sources: [] }),

      getPresignedUploadUrl: async (contentType: string) => {
        try {
          const response =
            await sourceApi.getPresignedUploadUrlSource(contentType);
          return response;
        } catch (err: any) {
          throw new Error(
            err.message || "Failed to get presigned URL from store",
          );
        }
      },

      getSources: async () => {
        try {
          const fetched = await sourceApi.getSources();
          set({ sources: fetched });
        } catch {
          set({ sources: [] });
        }
      },

      createSource: async (data: CreateSourceData) => {
        try {
          await sourceApi.createSource(data);
          await get().getSources();
          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Failed to create source",
          };
        }
      },

      updateSource: async (sourceId: string, data: UpdateSourceData) => {
        try {
          await sourceApi.updateSource(sourceId, data);
          await get().getSources();
          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Failed to update source",
          };
        }
      },

      deleteSource: async (sourceId: string) => {
        try {
          await sourceApi.deleteSource(sourceId);
          await get().getSources();
          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Failed to delete source",
          };
        }
      },
    }),
    {
      name: "source-storage",
      partialize: (state) => ({
        sources: state.sources,
      }),
    },
  ),
);

(async () => {
  try {
    const { useAuthStore } = await import("../../auth/store/authStore");

    useAuthStore.subscribe((state) => {
      if (state.isAuthenticated) {
        useSourceStore
          .getState()
          .getSources()
          .catch((err) =>
            console.error("❌ Failed to refresh sources after auth:", err),
          );
      } else {
        useSourceStore.getState().clearSources();
      }
    });
  } catch (err) {
    console.error("❌ Failed to register sourceStore auth subscription:", err);
  }
})();
