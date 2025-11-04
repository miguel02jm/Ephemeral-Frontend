export interface User {
  user_id: number;
  username: string;
  email: string;
  description: string;
  profile_image?: string | null;
  profile_image_key?: string | null;
  header_image?: string | null;
  header_image_key?: string | null;
  created_at: string;
}

export interface EditProfileData {
  email: string;
  username: string;
  password: string | null;
  description: string;
  profile_image_key: string | null;
  header_image_key: string | null;
}

export interface ResetPasswordRequest {
  email: string;
  new_password: string;
}

export interface PresignedUrlResponse {
  upload_url: string;
  file_key: string;
}
