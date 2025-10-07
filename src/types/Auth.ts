import type { Dispatch, SetStateAction } from "react";

import type { User } from "./User";

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
}

export interface OtpRequest {
  email: string;
  otp: string;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  accessToken: string | null;
  setUser: Dispatch<SetStateAction<User | null>>;
  setIsAuthenticated: (auth: boolean) => void;
  setAccessToken: (token: string | null) => void;
}
