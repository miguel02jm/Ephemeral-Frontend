import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { Mail, UserIcon } from "lucide-react";

import { useAuthStore } from "@/features/auth/store/authStore";
import { redirectToGoogleLogin } from "@/features/auth/client/authApi";
import { useCreateAccountMutation } from "@/features/auth/api/index";
import {
  registerSchema,
  type RegisterFormValues,
} from "@/features/auth/schemas/authSchema";
import ErrorMessage from "@/components/ErrorMessage";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import InputPassword from "@/components/shadcn-studio/input/InputPassword";
import GoogleIcon from "@/assets/icons/google.svg?react";
import type { BaseAuthFormProps } from "@/features/auth/types/auth";

export default function RegisterForm({
  switchView,
  closeModal,
}: BaseAuthFormProps) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);

  const setEmail = useAuthStore((state) => state.setEmail);
  const createAccountMutation = useCreateAccountMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setServerError(null);

    try {
      await createAccountMutation.mutateAsync(data);
      setEmail(data.email);
      switchView("otp");
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Register failed",
      );
    }
  };

  return (
    <div className="space-y-6 text-foreground">
      <div>
        <DialogTitle className="text-6xl font-bold uppercase font-heading">
          {t("auth.signup")}
        </DialogTitle>
        <DialogDescription className="text-muted-foreground mt-1">
          {t("auth.signup_description")}
        </DialogDescription>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <InputStartIcon
            placeholder={t("auth.email")}
            icon={<Mail className="size-4" />}
            {...register("email")}
          />
          {errors.email && <ErrorMessage message={errors.email.message} />}
        </div>

        <div>
          <InputStartIcon
            placeholder={t("auth.username")}
            icon={<UserIcon className="size-4" />}
            {...register("username")}
          />
          {errors.username && (
            <ErrorMessage message={errors.username.message} />
          )}
        </div>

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
          text={t("auth.signup")}
          disabled={isSubmitting}
          className="w-full"
        />

        <ButtonRippleEffect
          type="button"
          onClick={() => {
            closeModal();
            redirectToGoogleLogin();
          }}
          icon={<GoogleIcon className="size-5" />}
          variant="outline"
          text={t("auth.continue_with_google")}
          className="w-full"
        />
      </form>

      <div className="text-center">
        <span className="text-muted-foreground">
          {t("auth.login_question")}{" "}
        </span>
        <button
          type="button"
          onClick={() => switchView("login")}
          className="text-primary font-medium hover:underline cursor-pointer"
        >
          {t("login")}
        </button>
      </div>
    </div>
  );
}
