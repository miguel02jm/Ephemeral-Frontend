export interface ResetPasswordRequest {
  email: string;
  new_password: string;
}

export interface User {
  user_id: number;
  username: string;
  email: string;
  profilePicture: string;
}
