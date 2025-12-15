import { useState } from "react";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";

import { useAuthStore } from "@/stores/authStore";
import type { ResetPasswordFormValues } from "@/schemas/authSchema";
import { resetPasswordSchema } from "@/schemas/authSchema";
import ErrorMessage from "@/components/ErrorMessage";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import PasswordInput from "@/components/shadcn-studio/input/InputPassword";

interface ResetPasswordFormProps {
  switchView: (view: "register") => void;
  closeModal: () => void;
}

export default function ResetPasswordForm({
  switchView,
  closeModal,
}: ResetPasswordFormProps) {
  const { t } = useTranslation();
  const [error, setError] = useState<string | null>(null);

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: yupResolver(resetPasswordSchema),
    mode: "onSubmit",
  });

  const resetPassword = useAuthStore((state) => state.resetPassword);
  const email = useAuthStore((state) => state.email);

  const onSubmit = async (data: ResetPasswordFormValues) => {
    setError(null);

    const result = await resetPassword({ email, new_password: data.password });

    if (result.success) {
      closeModal();
    } else {
      setError(result.error || "Failed to reset password");
    }
  };

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-4xl text-text-primary font-bold font-heading uppercase mb-2">
        {t("reset_password")}
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4">
        {t("password_reset_description")}
      </DialogDescription>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Controller
          name="password"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <PasswordInput placeholder={t("password")} {...field} />
          )}
        />

        {errors.password?.message && (
          <ErrorMessage message={errors.password.message} />
        )}

        {error && <ErrorMessage message={error} />}

        <ButtonRippleEffect
          type="submit"
          text={t("confirm_new_password")}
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
