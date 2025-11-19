import { useState } from "react";
import { DialogTitle, DialogDescription, Button } from "@headlessui/react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";

import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import PasswordInput from "@/components/shadcn-studio/input/InputPassword";
import { useAuthStore } from "../../../stores/authStore";
import type { ResetPasswordFormValues } from "../../../schemas/authSchema";
import { resetPasswordSchema } from "../../../schemas/authSchema";
import ErrorMessage from "../../ErrorMessage";

interface ResetPasswordProps {
  switchView: (view: "login" | "register" | "otp" | "email") => void;
  closeModal: () => void;
}

export default function ResetPasswordForm({
  switchView,
  closeModal,
}: ResetPasswordProps) {
  const [error, setError] = useState<string | null>(null);

  const { t } = useTranslation();

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: yupResolver(resetPasswordSchema),
    mode: "onSubmit",
  });

  const resetPassword = useAuthStore((state) => state.resetPassword);
  const email = useAuthStore((state) => state.email);

  const onSubmit = async (data: ResetPasswordFormValues) => {
    try {
      await resetPassword({ email, new_password: data.password });
      closeModal();
    } catch (err: any) {
      setError(err.message || "Invalid credentials");
    }
  };

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-3xl font-bold text-text-primary font-secondary uppercase mb-2">
        {t("reset_password")}
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4">
        {t("password_reset_description")}
      </DialogDescription>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="password"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <PasswordInput
              placeholder={t("password")}
              className="mb-4"
              {...field}
            />
          )}
        />

        {errors.password?.message && (
          <ErrorMessage message={errors.password.message}></ErrorMessage>
        )}
        {error && <ErrorMessage message={error} />}
        <ButtonRippleEffect
          text={t("confirm_new_password")}
          className="px-4 py-2 bg-primary text-text-secondary rounded mb-4 w-full block"
        ></ButtonRippleEffect>
      </form>

      <div className="flex gap-2 text-text-tertiary">
        <p>{t("signup_question")}</p>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            switchView("register");
          }}
          className="hover:underline cursor-pointer"
        >
          {t("signup")}
        </a>
      </div>
    </div>
  );
}
