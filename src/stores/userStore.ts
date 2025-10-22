import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "../types/User";
import * as userApi from "../routes/UserRoutes";
import { useAuthStore } from "./authStore";

interface UserState {
  user: User | null;
  setUser: (user: User | null) => void;
  clearUser: () => void;
  editProfile: (
    formData: FormData,
    accessToken: string | null
  ) => Promise<{ success: boolean; error?: string }>;
  deleteAccount: (
    accessToken: string | null
  ) => Promise<{ success: boolean; error?: string }>;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),

      editProfile: async (formData: FormData) => {
        try {
          const updatedUser = await userApi.editProfile(formData);

          if (updatedUser.profile_image) {
            updatedUser.profile_image += `?ts=${Date.now()}`;
          }
          if (updatedUser.header_image) {
            updatedUser.header_image += `?ts=${Date.now()}`;
          }

          set({ user: updatedUser });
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
