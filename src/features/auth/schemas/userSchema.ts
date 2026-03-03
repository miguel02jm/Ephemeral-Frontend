import * as yup from "yup";

export const editProfileSchema = yup.object({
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
    .optional()
    .nullable()
    .transform((v) => (v === "" ? null : v))
    .min(6, "At least 6 characters"),
  description: yup.string().max(250, "You exceeded the 250 characters"),
});

export type EditProfileFormValues = yup.InferType<typeof editProfileSchema>;
