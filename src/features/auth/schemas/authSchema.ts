import * as yup from "yup";

export const registerSchema = yup
  .object({
    email: yup
      .string()
      .required("Email is required")
      .email("Invalid Email format"),
    username: yup
      .string()
      .required("Username is required")
      .min(3, "At least 3 characters"),
    password: yup
      .string()
      .required("Password is required")
      .min(6, "At least 6 characters"),
  })
  .required();

export type RegisterFormValues = yup.InferType<typeof registerSchema>;

export const loginSchema = yup
  .object({
    username: yup
      .string()
      .required("Username is required")
      .min(3, "At least 3 characters"),
    password: yup
      .string()
      .required("Password is required")
      .min(6, "At least 6 characters"),
  })
  .required();

export type LoginFormValues = yup.InferType<typeof loginSchema>;

export const resetPasswordEmailSchema = yup.object({
  email: yup
    .string()
    .required("Email is required")
    .email("Invalid Email format"),
});

export type resetPasswordEmailFormValues = yup.InferType<
  typeof resetPasswordEmailSchema
>;

export const resetPasswordSchema = yup.object({
  password: yup
    .string()
    .required("Password is required")
    .min(6, "At least 6 characters"),
});

export type ResetPasswordFormValues = yup.InferType<typeof resetPasswordSchema>;
