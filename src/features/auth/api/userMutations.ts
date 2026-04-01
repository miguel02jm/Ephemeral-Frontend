import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  EditProfileData,
  PresignedUrlResponse,
  User,
} from "../types/User";
import * as userApi from "../client/userApi";
import { useUserStore } from "../store/userStore";
import { authQueryKeys } from "./queryKeys";
import { clearClientSessionState } from "./sessionUtils";

export function usePresignedUploadUrlMutation() {
  return useMutation<PresignedUrlResponse, Error, string>({
    mutationFn: (contentType: string) =>
      userApi.getPresignedUploadUrl(contentType),
  });
}

export function useEditProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation<User, Error, EditProfileData>({
    mutationFn: (payload: EditProfileData) => userApi.editProfile(payload),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(authQueryKeys.profile, updatedUser);
      useUserStore.getState().clearPendingProfileImage();
    },
  });
}

export function useDeleteAccountMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => userApi.deleteAccount(),
    onSettled: () => {
      clearClientSessionState(queryClient);
    },
  });
}
