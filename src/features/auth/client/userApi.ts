import { z } from "zod";
import type {
  EditProfileData,
  PresignedUrlResponse,
  User,
} from "../types/User";
import { apiClient } from "@/lib/axios";
import { toApiErrorMessage } from "@/lib/apiError";

const userSchema: z.ZodType<User> = z.object({
  user_id: z.string(),
  username: z.string(),
  email: z.string().email(),
  description: z.string().nullable().optional(),
  file_key: z.string().nullable().optional(),
  profile_picture_url: z.string().nullable().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});

const presignedUploadUrlSchema: z.ZodType<PresignedUrlResponse> = z.object({
  presigned_url: z.string().url(),
  file_key: z.string(),
});

const editAccountResponseSchema = z.object({
  message: z.string(),
  user: userSchema,
});

const statusResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
});

export async function getPresignedUploadUrl(contentType: string) {
  try {
    const response = await apiClient.post("/users/presigned-upload-url", null, {
      params: {
        content_type: contentType,
      },
    });

    return presignedUploadUrlSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to get upload URL"));
  }
}

export async function getProfile() {
  try {
    const response = await apiClient.get("/users/me");
    return userSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to fetch profile"));
  }
}

export async function editProfile(userData: EditProfileData) {
  try {
    const response = await apiClient.patch("/users/edit-account", userData);
    const parsed = editAccountResponseSchema.parse(response.data);
    return parsed.user;
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Edit account failed"));
  }
}

export async function deleteAccount() {
  try {
    const response = await apiClient.delete("/users/delete-account");
    return statusResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Delete account failed"));
  }
}
