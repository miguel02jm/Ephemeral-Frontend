import { z } from "zod";

export const otpSchema = z.object({
  otp_code: z
    .string()
    .min(1, "OTP is required")
    .length(6, "OTP must be 6 characters")
    .regex(/^[0-9]+$/, "OTP must contain only digits"),
});

export type OtpFormValues = z.infer<typeof otpSchema>;
