import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, Controller } from "react-hook-form";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { useTranslation } from "react-i18next";
import { Mail, UserIcon } from "lucide-react";

import { useAuthStore } from "@/stores/authStore";
import { redirectToGoogleLogin } from "@/routes/AuthRoutes";
import type { RegisterFormValues } from "@/schemas/authSchema";
import { registerSchema } from "@/schemas/authSchema";
import ErrorMessage from "@/components/ErrorMessage";
import Divider from "@/components/Divider";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import InputPassword from "@/components/shadcn-studio/input/InputPassword";
import GoogleIcon from "@/assets/icons/google.svg?react";

interface RegisterFormProps {
  switchView: (view: "login" | "otp") => void;
  closeModal: () => void;
}

export default function RegisterForm({
  switchView,
  closeModal,
}: RegisterFormProps) {
  const { t } = useTranslation();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerSchema),
    mode: "onSubmit",
  });

  const registerUser = useAuthStore((state) => state.registerUser);
  const setEmail = useAuthStore((state) => state.setEmail);

  const onSubmit = async (data: RegisterFormValues) => {
    setError(null);

    const result = await registerUser(data);

    if (result.success) {
      setEmail(data.email);
      switchView("otp");
    } else {
      setError(result.error || "Register failed");
    }
  };

  const handleGoogleLogin = () => {
    closeModal();
    redirectToGoogleLogin();
  };

  const hasValidationErrors =
    errors.email || errors.username || errors.password;

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-4xl text-text-primary font-bold font-heading uppercase mb-2">
        {t("signup")}
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4">
        {t("signup_description")}
      </DialogDescription>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <InputStartIcon
          placeholder={t("email")}
          icon={<Mail className="size-4" />}
          {...register("email")}
        />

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

        <ButtonRippleEffect
          type="submit"
          text={t("signup")}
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
        <p className="text-text-tertiary">{t("login_description")}</p>
        <button
          type="button"
          onClick={() => switchView("login")}
          className="hover:underline cursor-pointer text-text-tertiary"
        >
          {t("login")}
        </button>
      </div>
    </div>
  );
}
