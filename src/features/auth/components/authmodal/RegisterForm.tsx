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
import RippleEffectButton from "@/components/shadcn-studio/button/RippleEffectButton";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import InputPassword from "@/components/shadcn-studio/input/InputPassword";
import GoogleIcon from "@/assets/icons/google.svg?react";
import type { BaseAuthFormProps } from "@/features/auth/types/auth";

export default function RegisterForm({
  switchView,
  closeModal,
  setMode,
}: BaseAuthFormProps) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);

  const setEmail = useAuthStore((state) => state.setEmail);
  const createAccountMutation = useCreateAccountMutation();

  const inputClassName =
    "h-11 border-border bg-surface-page/80 text-foreground placeholder:text-text-tertiary focus-visible:border-focus-ring focus-visible:ring-2 focus-visible:ring-focus-ring/30";

  const primaryButtonClassName =
    "h-12 w-full rounded-md border border-border bg-brand-orange px-10 py-5 text-2xl text-surface-page font-heading font-black uppercase tracking-[0.14em] transition-colors hover:bg-brand-orange/90 hover:text-surface-page";

  const secondaryButtonClassName =
    "h-12 w-full rounded-md border border-border bg-surface-page/70 px-10 py-5 text-2xl text-black dark:text-white font-heading font-black uppercase tracking-[0.12em] transition-colors hover:bg-surface-quiet hover:text-brand-orange";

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
      setMode?.("verificationAccount");
      switchView("otp");
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : t("auth.register_failed"),
      );
    }
  };

  return (
    <div className="space-y-6 text-foreground">
      <div>
        <DialogTitle className="font-heading text-4xl font-black leading-none tracking-[0.08em] uppercase md:text-5xl">
          {t("auth.signup")}
        </DialogTitle>
        <DialogDescription className="mt-2 font-body text-xs tracking-[0.12em] uppercase text-text-secondary">
          {t("auth.signup_description")}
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

        <RippleEffectButton
          type="submit"
          text={t("auth.signup")}
          disabled={isSubmitting}
          className={primaryButtonClassName}
        />

        <RippleEffectButton
          type="button"
          onClick={() => {
            closeModal();
            redirectToGoogleLogin();
          }}
          icon={<GoogleIcon className="size-5 text-black dark:text-white" />}
          variant="outline"
          text={t("auth.continue_with_google")}
          className={secondaryButtonClassName}
        />
      </form>

<div className="text-center">
        <span className="font-body text-sm tracking-wide text-text-secondary">
          {t("auth.login_question")} {" "}
        </span>
        <button
          type="button"
          onClick={() => {
            setMode?.("verificationAccount");
            switchView("login");
          }}
          className="cursor-pointer font-heading text-base font-black uppercase tracking-widest text-foreground transition-colors hover:text-brand-orange"
        >
          {t("auth.signin")}
        </button>
      </div>
    </div>
  );
}
