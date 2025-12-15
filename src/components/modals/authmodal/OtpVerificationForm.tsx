import { useState } from "react";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";

import { useAuthStore } from "@/stores/authStore";
import type { OtpFormValues } from "@/schemas/otpSchema";
import { otpSchema } from "@/schemas/otpSchema";
import ErrorMessage from "@/components/ErrorMessage";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import InputOTPOutlined from "@/components/shadcn-studio/input-otp/inputOTP";

interface OtpVerificationFormProps {
  closeModal: () => void;
  switchView: (view: "register" | "resetPassword") => void;
  mode: "verificationAccount" | "resetPassword";
}

const CODE_LENGTH = 6;

export default function OtpVerificationForm({
  closeModal,
  switchView,
  mode,
}: OtpVerificationFormProps) {
  const { t } = useTranslation();
  const [error, setError] = useState<string | null>(null);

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
    setError(null);

    const result =
      mode === "verificationAccount"
        ? await verifyAccount({ email, otp: data.otp })
        : await verifyResetOtp({ email, otp: data.otp });

    if (result.success) {
      if (mode === "verificationAccount") {
        closeModal();
      } else {
        switchView("resetPassword");
      }
    } else {
      setError(result.error || "Error verifying OTP code");
    }
  };

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-4xl text-text-primary font-bold font-heading uppercase mb-2">
        {t("verification_code")}
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4">
        {t("verification_code_description")}
      </DialogDescription>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex justify-center">
          <Controller
            name="otp"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <InputOTPOutlined
                maxLength={CODE_LENGTH}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
        </div>

        {errors.otp?.message && <ErrorMessage message={errors.otp.message} />}

        {error && <ErrorMessage message={error} />}

        <ButtonRippleEffect
          type="submit"
          text={t("verify_code")}
          disabled={isSubmitting}
          variant="default"
          size="default"
          className={`w-full ${
            isSubmitting ? "opacity-50 cursor-not-allowed" : ""
          }`}
        />
      </form>

      <div className="flex gap-1 text-sm mt-4">
        <p className="text-text-tertiary">{t("signup_question")}</p>
        <button
          type="button"
          onClick={() => switchView("register")}
          className="hover:underline cursor-pointer text-text-tertiary"
        >
          {t("signup")}
        </button>
      </div>
    </div>
  );
}
