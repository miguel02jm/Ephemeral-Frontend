export type AuthView = "login" | "register" | "otp" | "email" | "resetPassword";
export type AuthMode = "resetPassword" | "verificationAccount";

export interface BaseAuthFormProps {
  switchView: (view: AuthView) => void;
  closeModal: () => void;
  setMode?: (mode: AuthMode) => void;
  mode?: AuthMode;
  onLoginSuccess?: () => Promise<void>;
}

export interface CreateAccountRequest {
  email: string;
  username: string;
  password: string;
}

export interface RegisterAccountRequest {
  email: string;
  otp_code: string;
}

export interface VerifyPasswordResetOtpRequest {
  email: string;
  otp_code: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface ResetPasswordRequest {
  email: string;
  otp_code: string;
  new_password: string;
}
