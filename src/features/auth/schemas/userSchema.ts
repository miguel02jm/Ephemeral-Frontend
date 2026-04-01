import { z } from "zod";

export const editProfileSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid Email format"),
  username: z
    .string()
    .min(1, "Username is required")
    .min(3, "At least 3 characters"),
  password: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value && value.length > 0 ? value : null))
    .refine(
      (value) => value === null || value.length >= 8,
      "At least 8 characters",
    ),
  description: z
    .string()
    .max(250, "You exceeded the 250 characters")
    .optional()
    .default(""),
});

export type EditProfileFormInput = z.input<typeof editProfileSchema>;
export type EditProfileFormValues = z.output<typeof editProfileSchema>;
