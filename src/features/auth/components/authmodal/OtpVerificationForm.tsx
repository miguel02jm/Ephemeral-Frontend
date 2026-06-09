import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { DialogTitle, DialogDescription } from "@headlessui/react";

import { useAuthStore } from "@/features/auth/store/authStore";
import {
  useRegisterAccountMutation,
  useVerifyPasswordResetOtpMutation,
  useResendOtpMutation,
} from "@/features/auth/api/index";
import {
  otpSchema,
  type OtpFormValues,
} from "@/features/auth/schemas/otpSchema";
import ErrorMessage from "@/components/ErrorMessage";
import RippleEffectButton from "@/components/shadcn-studio/button/RippleEffectButton";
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
  const [resendSuccess, setResendSuccess] = useState(false);

  const registerAccountMutation = useRegisterAccountMutation();
  const verifyPasswordResetOtpMutation = useVerifyPasswordResetOtpMutation();
  const resendOtpMutation = useResendOtpMutation();
  const setResetOtpCode = useAuthStore((state) => state.setResetOtpCode);

  const primaryButtonClassName =
    "h-10 w-full rounded-md border border-border bg-brand-orange px-4 py-2 text-base text-surface-page font-body font-black uppercase tracking-[0.14em] transition-colors hover:bg-brand-orange/90 hover:text-surface-page";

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
          ? t("auth.otp_session_expired_reset")
          : t("auth.otp_session_expired_register"),
      );

      if (mode === "resetPassword") {
        setMode?.("resetPassword");
        switchView("email");
      } else {
        setMode?.("verificationAccount");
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
      const errorMessage =
        error instanceof Error ? error.message : t("auth.verify_otp_failed");

      // Max OTP attempts reached — auto-resend new code
      if (
        error instanceof Error &&
        (error.message.includes("max_otp_attempts") ||
          error.message.includes("Maximum OTP attempts"))
      ) {
        try {
          await resendOtpMutation.mutateAsync(currentEmail);
          setResendSuccess(true);
          return;
        } catch {
          setServerError(
            error instanceof Error
              ? error.message
              : t("auth.resend_otp_failed"),
          );
          return;
        }
      }

      setServerError(errorMessage);
    }
  };

  return (
    <div className="space-y-6 text-foreground">
      <div>
        <DialogTitle className="font-heading text-4xl font-black leading-none tracking-[0.08em] uppercase md:text-5xl">
          {t("auth.verification_code")}
        </DialogTitle>
        <DialogDescription className="mt-2 font-body text-base tracking-[0.12em] uppercase text-text-secondary">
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
                className="**:data-[slot=input-otp-slot]:h-11 **:data-[slot=input-otp-slot]:w-11 **:data-[slot=input-otp-slot]:rounded-md **:data-[slot=input-otp-slot]:border-border **:data-[slot=input-otp-slot]:bg-surface-page/80 **:data-[slot=input-otp-slot]:text-foreground **:data-[slot=input-otp-slot]:shadow-none"
              />
            )}
          />
        </div>

        {errors.otp_code && <ErrorMessage message={errors.otp_code.message} />}
        {serverError && <ErrorMessage message={serverError} />}

        {resendSuccess && (
          <p className="text-center text-sm text-green-500">
            {t("auth.otp_resent_success")}
          </p>
        )}

        <RippleEffectButton
          type="submit"
          text={t("auth.verify_code")}
          disabled={isSubmitting}
          className={`${primaryButtonClassName} mt-2`}
        />
      </form>

      <div className="text-center text-sm">
        <RippleEffectButton
          type="button"
          onClick={async () => {
            const currentEmail = useAuthStore.getState().email;
            if (!currentEmail) return;

            setServerError(null);
            setResendSuccess(false);

            try {
              await resendOtpMutation.mutateAsync(currentEmail);
              setResendSuccess(true);
            } catch (error) {
              setServerError(
                error instanceof Error
                  ? error.message
                  : t("auth.resend_otp_failed"),
              );
            }
          }}
          disabled={resendOtpMutation.isPending}
          text={
            resendOtpMutation.isPending
              ? t("common.sending")
              : t("auth.resend_code")
          }
          className="h-10 w-full rounded-md bg-transparent px-4 py-2 text-base font-body font-black uppercase tracking-[0.14em] text-foreground transition-colors hover:text-brand-orange"
        />
      </div>

      <div className="text-center text-sm">
        <span className="text-text-secondary text-sm tracking-wide">
          {t("auth.login_question")}{" "}
        </span>
        <button
          type="button"
          onClick={() => {
            setMode?.("verificationAccount");
            switchView("login");
          }}
          className="cursor-pointer font-body text-sm font-black uppercase tracking-widest text-brand-orange transition-colors hover:text-brand-orange/80"
        >
          {t("auth.signin")}
        </button>
      </div>
    </div>
  );
}
