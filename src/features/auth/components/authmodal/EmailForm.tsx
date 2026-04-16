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
    "h-10 rounded-none border-[#E8E8C6]/20 bg-[#252525]/70 text-[#E8E8C6] placeholder:text-[#E8E8C6]/40 focus-visible:border-[#E8E8C6]/50 focus-visible:ring-[#E8E8C6]/20";

  const primaryButtonClassName =
    "h-12 w-full rounded-none border border-[#E8E8C6] bg-[#E8E8C6] text-sm text-[#252525] font-heading font-black uppercase tracking-[0.14em] hover:bg-[#E8E8C6]/90 hover:text-[#252525]";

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
    <div className="space-y-6 text-[#E8E8C6]">
      <div>
        <DialogTitle className="font-heading text-5xl font-black leading-none tracking-widest uppercase md:text-6xl">
          {t("auth.recovery_email")}
        </DialogTitle>
        <DialogDescription className="mt-2 font-mono text-xs tracking-[0.12em] uppercase text-[#E8E8C6]/55">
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
        <span className="font-mono text-xs uppercase tracking-widest text-[#E8E8C6]/55">
          {t("auth.signup_question")}{" "}
        </span>
        <button
          type="button"
          onClick={() => switchView("register")}
          className="font-heading text-sm font-black uppercase tracking-widest text-[#E8E8C6] hover:text-[#E8E8C6]/75"
        >
          {t("auth.signup")}
        </button>
      </div>
    </div>
  );
}
