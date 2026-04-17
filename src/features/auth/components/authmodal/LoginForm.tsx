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

  const inputClassName =
    "h-10 rounded-none border-retro-ink/20 bg-retro-canvas/70 text-retro-ink placeholder:text-retro-ink/40 focus-visible:border-retro-ink/50 focus-visible:ring-retro-ink/20";

  const primaryButtonClassName =
    "h-12 w-full rounded-none border border-retro-ink bg-retro-ink text-sm text-retro-canvas font-heading font-black uppercase tracking-[0.14em] hover:bg-retro-ink/90 hover:text-retro-canvas";

  const secondaryButtonClassName =
    "h-12 w-full rounded-none border border-retro-ink/45 bg-transparent text-sm text-retro-ink font-heading font-black uppercase tracking-[0.12em] hover:bg-retro-ink/10";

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
    <div className="space-y-6 text-retro-ink">
      <div>
        <DialogTitle className="font-heading text-5xl font-black leading-none tracking-widest uppercase md:text-6xl">
          {t("auth.signin")}
        </DialogTitle>
        <DialogDescription className="mt-2 font-mono text-xs tracking-[0.12em] uppercase text-retro-ink/55">
          {t("auth.login_description")}
        </DialogDescription>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <InputStartIcon
            placeholder={t("auth.username")}
            icon={<UserIcon className="size-4" />}
            className={inputClassName}
            {...register("username")}
          />
          {errors.username && (
            <ErrorMessage message={errors.username.message} />
          )}
        </div>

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

        <div className="flex justify-between text-sm">
          <span className="text-retro-ink/55">
            {t("auth.reset_credential_question")}
          </span>
          <button
            type="button"
            onClick={() => {
              setMode?.("resetPassword");
              switchView("email");
            }}
            className="cursor-pointer font-heading text-sm font-black uppercase tracking-widest text-retro-ink hover:text-retro-ink/75"
          >
            {t("auth.click_here")}
          </button>
        </div>

        <ButtonRippleEffect
          type="submit"
          text={t("auth.signin")}
          disabled={isSubmitting}
          className={primaryButtonClassName}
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
          className={secondaryButtonClassName}
        />
      </form>

      <div className="text-center text-sm">
        <span className="font-mono text-xs uppercase tracking-widest text-retro-ink/55">
          {t("auth.signup_question")}{" "}
        </span>
        <button
          type="button"
          onClick={() => switchView("register")}
          className="cursor-pointer font-heading text-sm font-black uppercase tracking-widest text-retro-ink hover:text-retro-ink/75"
        >
          {t("auth.signup")}
        </button>
      </div>
    </div>
  );
}
