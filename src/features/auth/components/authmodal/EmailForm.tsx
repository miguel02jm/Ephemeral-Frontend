import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { Mail } from "lucide-react";

import { useAuthStore } from "../../store/authStore";
import { useRequestPasswordResetOtpMutation } from "@/features/auth/api/index";
import ErrorMessage from "@/components/ErrorMessage";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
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
    "h-10 rounded-none border-retro-ink/20 bg-retro-canvas/70 text-retro-ink placeholder:text-retro-ink/40 focus-visible:border-retro-ink/50 focus-visible:ring-retro-ink/20";

  const primaryButtonClassName =
    "h-12 w-full rounded-none border border-retro-ink bg-retro-ink text-sm text-retro-canvas font-heading font-black uppercase tracking-[0.14em] hover:bg-retro-ink/90 hover:text-retro-canvas";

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
        error instanceof Error ? error.message : "Failed to send reset code",
      );
    }
  };

  return (
    <div className="space-y-6 text-retro-ink">
      <div>
        <DialogTitle className="font-heading text-5xl font-black leading-none tracking-widest uppercase md:text-6xl">
          {t("auth.recovery_email")}
        </DialogTitle>
        <DialogDescription className="mt-2 font-mono text-xs tracking-[0.12em] uppercase text-retro-ink/55">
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

        <ButtonRippleEffect
          type="submit"
          text={t("auth.send_code")}
          disabled={isSubmitting}
          className={primaryButtonClassName}
        />
      </form>

      <div className="text-center text-sm">
        <span className="font-mono text-xs uppercase tracking-widest text-retro-ink/55">
          {t("auth.signup_question")}{" "}
        </span>
        <button
          type="button"
          onClick={() => switchView("register")}
          className="font-heading text-sm font-black uppercase tracking-widest text-retro-ink hover:text-retro-ink/75"
        >
          {t("auth.signup")}
        </button>
      </div>
    </div>
  );
}
