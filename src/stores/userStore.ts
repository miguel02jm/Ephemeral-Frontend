import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  User,
  EditProfileData,
  PresignedUrlResponse,
} from "../types/User";
import * as userApi from "../routes/UserRoutes";
import { useAuthStore } from "./authStore";

interface UserState {
  user: User | null;
  setUser: (user: User | null) => void;
  clearUser: () => void;
  fetchUser: () => Promise<void>;
  getPresignedUploadUrl: (contentType: string) => Promise<PresignedUrlResponse>;
  editProfile: (
    userData: EditProfileData
  ) => Promise<{ success: boolean; error?: string }>;
  deleteAccount: () => Promise<{ success: boolean; error?: string }>;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),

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
            err.message || "Failed to get presigned URL from store"
          );
        }
      },

      editProfile: async (userData: EditProfileData) => {
        try {
          await userApi.editProfile(userData);

          await get().fetchUser();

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
    }
  )
);
