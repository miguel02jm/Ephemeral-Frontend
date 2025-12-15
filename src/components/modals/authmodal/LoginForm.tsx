import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { UserIcon } from "lucide-react";

import { useAuthStore } from "@/stores/authStore";
import { redirectToGoogleLogin } from "@/routes/AuthRoutes";
import type { LoginFormValues } from "@/schemas/authSchema";
import { loginSchema } from "@/schemas/authSchema";
import ErrorMessage from "@/components/ErrorMessage";
import Divider from "@/components/Divider";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import InputPassword from "@/components/shadcn-studio/input/InputPassword";
import GoogleIcon from "@/assets/icons/google.svg?react";

interface LoginFormProps {
  switchView: (view: "register" | "email") => void;
  closeModal: () => void;
  setMode: (mode: "resetPassword" | "verificationAccount") => void;
}

export default function LoginForm({
  switchView,
  closeModal,
  setMode,
}: LoginFormProps) {
  const { t } = useTranslation();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    mode: "onSubmit",
  });

  const login = useAuthStore((state) => state.login);

  const onSubmit = async (data: LoginFormValues) => {
    setError(null);

    const result = await login(data);

    if (result.success) {
      closeModal();
    } else {
      setError(result.error || "Login failed");
    }
  };

  const handleGoogleLogin = () => {
    closeModal();
    redirectToGoogleLogin();
  };

  const hasValidationErrors = errors.username || errors.password;

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-4xl text-text-primary font-bold font-heading uppercase mb-2">
        {t("login")}
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4">
        {t("login_description")}
      </DialogDescription>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <InputStartIcon
          placeholder={t("username")}
          icon={<UserIcon className="size-4" />}
          {...register("username")}
        />

        <Controller
          name="password"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <InputPassword placeholder={t("password")} {...field} />
          )}
        />

        {hasValidationErrors && (
          <ErrorMessage message="Required fields are missing or they have an incorrect format" />
        )}

        {error && <ErrorMessage message={error} />}

        <div className="flex gap-1 text-sm">
          <p className="text-text-tertiary">{t("reset_credential_question")}</p>
          <button
            type="button"
            onClick={() => switchView("email")}
            className="hover:underline cursor-pointer text-text-tertiary"
          >
            {t("click_here")}
          </button>
        </div>

        <ButtonRippleEffect
          type="submit"
          text={t("login")}
          disabled={isSubmitting}
          variant="default"
          size="default"
          className={`w-full ${
            isSubmitting ? "opacity-50 cursor-not-allowed" : ""
          }`}
        />

        <Divider text={t("or")} />

        <ButtonRippleEffect
          type="button"
          onClick={handleGoogleLogin}
          icon={<GoogleIcon className="w-8 h-8" />}
          variant="outline"
          size="default"
          className="w-full bg-black hover:bg-black/90"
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
