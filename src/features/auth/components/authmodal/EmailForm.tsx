import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { Mail } from "lucide-react";

import { useAuthStore } from "../../store/authStore";
import { useRequestPasswordResetOtpMutation } from "@/features/auth/api/index";
import ErrorMessage from "@/components/ErrorMessage";
import RippleEffectButton from "@/components/shadcn-studio/button/RippleEffectButton";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import {
  resetPasswordEmailSchema,
  type ResetPasswordEmailFormValues,
} from "../../schemas/authSchema";
import type { BaseAuthFormProps } from "../../types/auth";

export default function EmailForm({ switchView, setMode }: BaseAuthFormProps) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);

  const setEmail = useAuthStore((state) => state.setEmail);
  const requestOtpMutation = useRequestPasswordResetOtpMutation();

  const inputClassName =
    "h-11 border-border bg-surface-page/80 text-foreground placeholder:text-text-tertiary focus-visible:border-focus-ring focus-visible:ring-2 focus-visible:ring-focus-ring/30";

  const primaryButtonClassName =
    "h-10 w-full rounded-md border border-border bg-brand-orange px-4 py-2 text-base text-surface-page font-body font-black uppercase tracking-[0.14em] transition-colors hover:bg-brand-orange/90 hover:text-surface-page";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordEmailFormValues>({
    resolver: zodResolver(resetPasswordEmailSchema),
  });

  const onSubmit = async (data: ResetPasswordEmailFormValues) => {
    setServerError(null);

    try {
      await requestOtpMutation.mutateAsync(data.email);
      setEmail(data.email);
      setMode?.("resetPassword");
      switchView("otp");
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : t("auth.send_reset_code_failed"),
      );
    }
  };

  return (
    <div className="space-y-6 text-foreground">
      <div>
        <DialogTitle className="font-heading text-4xl font-black leading-none tracking-[0.08em] uppercase md:text-5xl">
          {t("auth.recovery_email")}
        </DialogTitle>
        <DialogDescription className="mt-2 font-body text-base tracking-[0.12em] uppercase text-text-secondary">
          {t("auth.recovery_email_description")}
        </DialogDescription>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <InputStartIcon
            placeholder={t("auth.email")}
            icon={<Mail className="size-4" />}
            className={inputClassName}
            {...register("email")}
          />
          {errors.email && <ErrorMessage message={errors.email.message} />}
        </div>

        {serverError && <ErrorMessage message={serverError} />}

        <RippleEffectButton
          type="submit"
          text={t("auth.send_code")}
          disabled={isSubmitting}
          className={primaryButtonClassName}
        />
      </form>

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
