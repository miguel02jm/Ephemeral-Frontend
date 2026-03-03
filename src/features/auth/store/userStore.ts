import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  User,
  EditProfileData,
  PresignedUrlResponse,
} from "../types/User";
import * as userApi from "../services/UserRoutes";
import { useAuthStore } from "./authStore";

export type ProfileImageAction = "none" | "upload" | "delete";

interface UserState {
  user: User | null;
  setUser: (user: User | null) => void;
  clearUser: () => void;
  fetchUser: () => Promise<void>;
  getPresignedUploadUrl: (contentType: string) => Promise<PresignedUrlResponse>;
  editProfile: (
    userData: EditProfileData,
  ) => Promise<{ success: boolean; error?: string }>;
  deleteAccount: () => Promise<{ success: boolean; error?: string }>;

  pendingProfileImageFile: File | null;
  pendingProfileImagePreviewUrl: string | null;
  pendingProfileImageAction: ProfileImageAction;
  setPendingProfileImage: (file: File) => void;
  setDeleteProfileImage: () => void;
  clearPendingProfileImage: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => {
        get().clearPendingProfileImage();
        set({ user: null });
      },

      pendingProfileImageFile: null,
      pendingProfileImagePreviewUrl: null,
      pendingProfileImageAction: "none",

      setPendingProfileImage: (file: File) => {
        const prevUrl = get().pendingProfileImagePreviewUrl;
        if (prevUrl) URL.revokeObjectURL(prevUrl);
        const previewUrl = URL.createObjectURL(file);
        set({
          pendingProfileImageFile: file,
          pendingProfileImagePreviewUrl: previewUrl,
          pendingProfileImageAction: "upload",
        });
      },

      setDeleteProfileImage: () => {
        const prevUrl = get().pendingProfileImagePreviewUrl;
        if (prevUrl) URL.revokeObjectURL(prevUrl);
        set({
          pendingProfileImageFile: null,
          pendingProfileImagePreviewUrl: null,
          pendingProfileImageAction: "delete",
        });
      },

      clearPendingProfileImage: () => {
        const prevUrl = get().pendingProfileImagePreviewUrl;
        if (prevUrl) URL.revokeObjectURL(prevUrl);
        set({
          pendingProfileImageFile: null,
          pendingProfileImagePreviewUrl: null,
          pendingProfileImageAction: "none",
        });
      },

      fetchUser: async () => {
        try {
          const fetchedUser = await userApi.getProfile();
          set({ user: fetchedUser });
        } catch (err) {
          console.error("Failed to fetch user:", err);
          get().clearUser();
          useAuthStore.getState().logout();
        }
      },

      getPresignedUploadUrl: async (contentType: string) => {
        try {
          const response = await userApi.getPresignedUploadUrl(contentType);
          return response;
        } catch (err: any) {
          throw new Error(
            err.message || "Failed to get presigned URL from store",
          );
        }
      },

      editProfile: async (userData: EditProfileData) => {
        try {
          const updatedUser = await userApi.editProfile(userData);

          set({ user: updatedUser });
          get().clearPendingProfileImage();

          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Edit Profile failed",
          };
        }
      },

      deleteAccount: async () => {
        try {
          await userApi.deleteAccount();
          get().clearPendingProfileImage();
          set({ user: null });
          useAuthStore.getState().setAccessToken(null);
          useAuthStore.getState().setIsAuthenticated(false);
          useAuthStore.getState().setEmail("");
          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Delete Account failed",
          };
        }
      },
    }),
    {
      name: "user-storage",
      partialize: (state) => ({
        user: state.user,
      }),
    },
  ),
);
