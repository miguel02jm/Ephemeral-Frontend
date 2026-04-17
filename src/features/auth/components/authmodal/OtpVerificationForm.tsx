import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { DialogTitle, DialogDescription } from "@headlessui/react";

import { useAuthStore } from "@/features/auth/store/authStore";
import {
  useRegisterAccountMutation,
  useVerifyPasswordResetOtpMutation,
} from "@/features/auth/api/index";
import {
  otpSchema,
  type OtpFormValues,
} from "@/features/auth/schemas/otpSchema";
import ErrorMessage from "@/components/ErrorMessage";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import InputOTPOutlined from "@/components/shadcn-studio/input-otp/inputOTP";
import type { BaseAuthFormProps } from "@/features/auth/types/auth";

export default function OtpVerificationForm({
  closeModal,
  switchView,
  setMode,
  mode,
  onLoginSuccess,
}: BaseAuthFormProps) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);

  const registerAccountMutation = useRegisterAccountMutation();
  const verifyPasswordResetOtpMutation = useVerifyPasswordResetOtpMutation();
  const setResetOtpCode = useAuthStore((state) => state.setResetOtpCode);

  const primaryButtonClassName =
    "h-12 w-full rounded-none border border-retro-ink bg-retro-ink text-sm text-retro-canvas font-heading font-black uppercase tracking-[0.14em] hover:bg-retro-ink/90 hover:text-retro-canvas";

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
  });

  const onSubmit = async (data: OtpFormValues) => {
    setServerError(null);
    const currentEmail = useAuthStore.getState().email;

    if (!currentEmail) {
      setServerError(
        mode === "resetPassword"
          ? "Session expired. Please enter your email again to reset your password."
          : "Session expired. Please register again to verify your account.",
      );
      if (mode === "resetPassword") {
        setMode?.("resetPassword");
        switchView("email");
      } else {
        switchView("register");
      }
      return;
    }

    try {
      if (mode === "verificationAccount") {
        await registerAccountMutation.mutateAsync({
          email: currentEmail,
          otp_code: data.otp_code,
        });

        if (onLoginSuccess) {
          await onLoginSuccess();
        }
        closeModal();
      } else {
        await verifyPasswordResetOtpMutation.mutateAsync({
          email: currentEmail,
          otp_code: data.otp_code,
        });
        setResetOtpCode(data.otp_code);
        switchView("resetPassword");
      }
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Error verifying OTP code",
      );
    }
  };

  return (
    <div className="space-y-6 text-retro-ink">
      <div>
        <DialogTitle className="font-heading text-4xl font-black leading-none tracking-widest uppercase md:text-5xl">
          {t("auth.verification_code")}
        </DialogTitle>
        <DialogDescription className="mt-2 font-mono text-xs tracking-[0.12em] uppercase text-retro-ink/55">
          {t("auth.verification_code_description")}
        </DialogDescription>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex justify-center">
          <Controller
            name="otp_code"
            control={control}
            render={({ field }) => (
              <InputOTPOutlined
                maxLength={6}
                value={field.value}
                onChange={field.onChange}
                className="**:data-[slot=input-otp-slot]:h-11 **:data-[slot=input-otp-slot]:w-11 **:data-[slot=input-otp-slot]:rounded-none **:data-[slot=input-otp-slot]:border-retro-ink/25 **:data-[slot=input-otp-slot]:bg-retro-canvas/70 **:data-[slot=input-otp-slot]:text-retro-ink **:data-[slot=input-otp-slot]:shadow-none"
              />
            )}
          />
        </div>

        {errors.otp_code && <ErrorMessage message={errors.otp_code.message} />}
        {serverError && <ErrorMessage message={serverError} />}

        <ButtonRippleEffect
          type="submit"
          text={t("auth.verify_code")}
          disabled={isSubmitting}
          className={`${primaryButtonClassName} mt-2`}
        />
      </form>

      <div className="text-center text-sm">
        <span className="font-mono text-xs uppercase tracking-widest text-retro-ink/55">
          {t("auth.signup_question")}{" "}
        </span>
        <button
          type="button"
          onClick={() => switchView("register")}
          className="cursor-pointer font-heading text-sm font-black uppercase tracking-widest text-retro-ink hover:text-retro-ink/75"
        >
          {t("auth.signup")}
        </button>
      </div>
    </div>
  );
}
