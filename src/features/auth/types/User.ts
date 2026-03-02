export interface User {
  user_id: string;
  username: string;
  email: string;
  description?: string | null;
  file_key?: string | null;
  profile_picture_url?: string | null;
  created_at: string;
  updated_at: string;
}

export interface EditProfileData {
  email: string;
  username: string;
  password: string | null;
  description: string;
  file_key: string | null;
}

export interface PresignedUrlResponse {
  presigned_url: string;
  file_key: string;
}
