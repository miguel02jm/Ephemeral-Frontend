import { useState } from "react";
import ButtonRippleEffect from "../../shadcn-studio/button/ButtonRippleEffect";
import InputOTPOutlined from "../../shadcn-studio/input-otp/inputOTP";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";

import { useAuthStore } from "../../../stores/authStore";
import type { OtpFormValues } from "../../../schemas/otpSchema";
import { otpSchema } from "../../../schemas/otpSchema";
import ErrorMessage from "../../ErrorMessage";

interface CodeVerificationFormProps {
  closeModal: () => void;
  switchView: (view: "login" | "register" | "otp" | "resetPassword") => void;
  mode: "verificationAccount" | "resetPassword";
}

const CODE_LENGTH = 6;

export default function OtpVerificationForm({
  closeModal,
  switchView,
  mode,
}: CodeVerificationFormProps) {
  const [error, setError] = useState<string | null>(null);

  const { t } = useTranslation();

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<OtpFormValues>({
    resolver: yupResolver(otpSchema),
    mode: "onSubmit",
  });

  const verifyAccount = useAuthStore((state) => state.verifyAccount);
  const verifyResetOtp = useAuthStore((state) => state.verifyResetOtp);
  const email = useAuthStore((state) => state.email);

  const onSubmit = async (data: OtpFormValues) => {
    try {
      if (mode === "verificationAccount") {
        const result = await verifyAccount({ email, otp: data.otp });
        if (result.success) {
          closeModal();
        } else {
          setError(result.error || "Error verifying OTP code");
        }
      } else if (mode === "resetPassword") {
        const result = await verifyResetOtp({ email, otp: data.otp });
        if (result.success) {
          switchView("resetPassword");
        } else {
          setError(result.error || "Error verifying OTP code");
        }
      }
    } catch (err: any) {
      setError(err.message || "Error verifying OTP code");
    }
  };

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-3xl font-bold text-text-primary font-secondary uppercase mb-2">
        {t("verification_code")}
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4">
        {t("verification_code_description")}
      </DialogDescription>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex justify-center mb-2">
          <Controller
            name="otp"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <InputOTPOutlined
                maxLength={CODE_LENGTH}
                value={field.value}
                onChange={field.onChange}
                className="mb-2"
              />
            )}
          />
        </div>

        {errors.otp?.message && (
          <ErrorMessage message={errors.otp?.message}></ErrorMessage>
        )}
        {error && <ErrorMessage message={error} />}

        <ButtonRippleEffect
          type="submit"
          text={t("verify_code")}
          disabled={isSubmitting}
          variant="default"
          size="default"
          className={`w-full mb-4 ${
            isSubmitting ? "opacity-50 cursor-not-allowed" : ""
          }`}
        />
      </form>

      <div className="flex gap-2 text-text-tertiary">
        <p>{t("signup_question")}</p>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            switchView("register");
          }}
          className="hover:underline cursor-pointer"
        >
          {t("signup")}
        </a>
      </div>
    </div>
  );
}
