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
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import InputPassword from "@/components/shadcn-studio/input/InputPassword";
import type { BaseAuthFormProps } from "../../types/auth";

export default function ResetPasswordForm({
  switchView,
  closeModal,
}: BaseAuthFormProps) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);

  const email = useAuthStore((state) => state.email);
  const resetOtpCode = useAuthStore((state) => state.resetOtpCode);
  const setResetOtpCode = useAuthStore((state) => state.setResetOtpCode);
  const resetPasswordMutation = useResetPasswordMutation();

  const inputClassName =
    "h-10 rounded-none border-[#E8E8C6]/20 bg-[#252525]/70 text-[#E8E8C6] placeholder:text-[#E8E8C6]/40 focus-visible:border-[#E8E8C6]/50 focus-visible:ring-[#E8E8C6]/20";

  const primaryButtonClassName =
    "h-12 w-full rounded-none border border-[#E8E8C6] bg-[#E8E8C6] text-sm text-[#252525] font-heading font-black uppercase tracking-[0.14em] hover:bg-[#E8E8C6]/90 hover:text-[#252525]";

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
        error instanceof Error ? error.message : "Failed to reset password",
      );
    }
  };

  return (
    <div className="space-y-6 text-[#E8E8C6]">
      <div>
        <DialogTitle className="font-heading text-5xl font-black leading-none tracking-widest uppercase md:text-6xl">
          {t("auth.reset_password")}
        </DialogTitle>
        <DialogDescription className="mt-2 font-mono text-xs tracking-[0.12em] uppercase text-[#E8E8C6]/55">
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

        <ButtonRippleEffect
          type="submit"
          text={t("auth.confirm_new_password")}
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
