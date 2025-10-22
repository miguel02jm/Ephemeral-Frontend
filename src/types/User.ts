export interface ResetPasswordRequest {
  email: string;
  new_password: string;
}

export interface EditProfileRequest {
  email: string;
  username: string;
  new_password: string;
  description: string;
  profilePicture?: File | null;
  headerPicture?: File | null;
}

export interface User {
  user_id: number;
  username: string;
  email: string;
  description: string;
  profile_image?: string | null;
  header_image?: string | null;
  created_at: string;
}
