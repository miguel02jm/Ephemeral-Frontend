import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { DialogTitle, DialogDescription } from "@headlessui/react";

import { useAuthStore } from "@/features/auth/store/authStore";
import { useResetPasswordMutation } from "@/features/auth/api/index";
import type { ResetPasswordFormValues } from "@/features/auth/schemas/authSchema";
import { resetPasswordSchema } from "@/features/auth/schemas/authSchema";
import ErrorMessage from "@/components/ErrorMessage";
import RippleEffectButton from "@/components/shadcn-studio/button/RippleEffectButton";
import InputPassword from "@/components/shadcn-studio/input/InputPassword";
import type { BaseAuthFormProps } from "../../types/auth";

export default function ResetPasswordForm({
  switchView,
  closeModal,
  setMode,
}: BaseAuthFormProps) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);

  const email = useAuthStore((state) => state.email);
  const resetOtpCode = useAuthStore((state) => state.resetOtpCode);
  const setResetOtpCode = useAuthStore((state) => state.setResetOtpCode);
  const resetPasswordMutation = useResetPasswordMutation();

  const inputClassName =
    "h-11 border-border bg-surface-page/80 text-foreground placeholder:text-text-tertiary focus-visible:border-focus-ring focus-visible:ring-2 focus-visible:ring-focus-ring/30";

  const primaryButtonClassName =
    "h-12 w-full rounded-md border border-border bg-brand-orange px-10 py-5 text-2xl text-surface-page font-heading font-black uppercase tracking-[0.14em] transition-colors hover:bg-brand-orange/90 hover:text-surface-page";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordFormValues) => {
    setServerError(null);

    try {
      await resetPasswordMutation.mutateAsync({
        email,
        otp_code: resetOtpCode,
        new_password: data.password,
      });
      setResetOtpCode("");
      closeModal();
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : t("auth.reset_password_failed"),
      );
    }
  };

  return (
    <div className="space-y-6 text-foreground">
      <div>
        <DialogTitle className="font-heading text-4xl font-black leading-none tracking-[0.08em] uppercase md:text-5xl">
          {t("auth.reset_password")}
        </DialogTitle>
        <DialogDescription className="mt-2 font-body text-xs tracking-[0.12em] uppercase text-text-secondary">
          {t("auth.reset_password_description")}
        </DialogDescription>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <InputPassword
            placeholder={t("auth.password")}
            className={inputClassName}
            {...register("password")}
          />
          {errors.password && (
            <ErrorMessage message={errors.password.message} />
          )}
        </div>

        {serverError && <ErrorMessage message={serverError} />}

        <RippleEffectButton
          type="submit"
          text={t("auth.confirm_new_password")}
          disabled={isSubmitting}
          className={primaryButtonClassName}
        />
      </form>

      <div className="text-center text-sm">
        <button
          type="button"
          onClick={() => {
            setMode?.("resetPassword");
            switchView("email");
          }}
          className="font-heading text-sm font-black uppercase tracking-widest text-foreground transition-colors hover:text-brand-orange"
        >
          {t("auth.back_to_email")}
        </button>
      </div>
    </div>
  );
}
