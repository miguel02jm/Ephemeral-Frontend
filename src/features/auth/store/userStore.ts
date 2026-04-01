import { create } from "zustand";

export type ProfileImageAction = "none" | "upload" | "delete";

interface UserState {
  clearUser: () => void;
  pendingProfileImageFile: File | null;
  pendingProfileImagePreviewUrl: string | null;
  pendingProfileImageAction: ProfileImageAction;
  setPendingProfileImage: (file: File) => void;
  setDeleteProfileImage: () => void;
  clearPendingProfileImage: () => void;
}

export const useUserStore = create<UserState>()((set, get) => ({
  clearUser: () => {
    get().clearPendingProfileImage();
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
}));
