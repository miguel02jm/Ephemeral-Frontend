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
    <div className="space-y-6 text-foreground">
      <div>
        <DialogTitle className="text-6xl font-bold uppercase font-heading">
          {t("auth.reset_password")}
        </DialogTitle>
        <DialogDescription className="text-muted-foreground mt-1">
          {t("auth.reset_password_description")}
        </DialogDescription>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <InputPassword
            placeholder={t("auth.password")}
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
          className="w-full"
        />
      </form>

      <div className="text-center text-sm">
        <span className="text-muted-foreground">
          {t("auth.signup_question")}{" "}
        </span>
        <button
          type="button"
          onClick={() => switchView("register")}
          className="text-primary font-medium hover:underline"
        >
          {t("auth.signup")}
        </button>
      </div>
    </div>
  );
}
