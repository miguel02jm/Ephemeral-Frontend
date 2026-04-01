import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { UserIcon } from "lucide-react";

import { redirectToGoogleLogin } from "@/features/auth/client/authApi";
import { useLoginMutation } from "@/features/auth/api/index";
import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/schemas/authSchema";
import ErrorMessage from "@/components/ErrorMessage";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import InputPassword from "@/components/shadcn-studio/input/InputPassword";
import GoogleIcon from "@/assets/icons/google.svg?react";
import type { BaseAuthFormProps } from "@/features/auth/types/auth";

export default function LoginForm({
  switchView,
  closeModal,
  setMode,
  onLoginSuccess,
}: BaseAuthFormProps) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);

  const loginMutation = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setServerError(null);

    try {
      await loginMutation.mutateAsync(data);
      if (onLoginSuccess) {
        await onLoginSuccess();
      }
      closeModal();
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Login failed");
    }
  };

  return (
    <div className="space-y-6 text-foreground">
      <div>
        <DialogTitle className="text-6xl font-bold uppercase font-heading">
          {t("auth.signin")}
        </DialogTitle>
        <DialogDescription className="text-muted-foreground mt-1">
          {t("auth.login_description")}
        </DialogDescription>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            {t("auth.reset_credential_question")}
          </span>
          <button
            type="button"
            onClick={() => {
              setMode?.("resetPassword");
              switchView("email");
            }}
            className="text-primary hover:underline font-medium cursor-pointer"
          >
            {t("auth.click_here")}
          </button>
        </div>

        <ButtonRippleEffect
          type="submit"
          text={t("auth.signin")}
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

      <div className="text-center text-sm">
        <span className="text-muted-foreground">
          {t("auth.signup_question")}{" "}
        </span>
        <button
          type="button"
          onClick={() => switchView("register")}
          className="text-primary font-medium hover:underline cursor-pointer"
        >
          {t("auth.signup")}
        </button>
      </div>
    </div>
  );
}
