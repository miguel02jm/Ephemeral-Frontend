import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid Email format"),
  username: z
    .string()
    .min(1, "Username is required")
    .min(3, "At least 3 characters")
    .regex(
      /^[a-z0-9_-]+$/,
      "Username must contain only lowercase letters, numbers, hyphens (-) and underscores (_)",
    ),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "At least 8 characters"),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  username: z
    .string()
    .min(1, "Username is required")
    .min(3, "At least 3 characters")
    .regex(
      /^[a-z0-9_-]+$/,
      "Username must contain only lowercase letters, numbers, hyphens (-) and underscores (_)",
    ),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "At least 8 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const resetPasswordEmailSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid Email format"),
});

export type ResetPasswordEmailFormValues = z.infer<
  typeof resetPasswordEmailSchema
>;

export const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "At least 8 characters"),
});

export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
