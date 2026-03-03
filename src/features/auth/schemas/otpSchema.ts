import * as yup from "yup";

export const otpSchema = yup.object({
  otp_code: yup
    .string()
    .required("OTP is required")
    .length(6, "OTP must be 6 characters")
    .matches(/^[0-9]+$/, "OTP must contain only digits"),
});

export type OtpFormValues = yup.InferType<typeof otpSchema>;
