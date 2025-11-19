// src/components/modals/LoginForm.tsx
import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { useAuthStore } from "../../../stores/authStore";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import GoogleIcon from "../../../assets/icons/google.svg?react";
import type { LoginFormValues } from "../../../schemas/authSchema";
import { loginSchema } from "../../../schemas/authSchema";
import ErrorMessage from "../../ErrorMessage";
import { redirectToGoogleLogin } from "../../../routes/AuthRoutes";
import Divider from "../../Divider";
import ButtonRippleEffect from "../../shadcn-studio/button/ButtonRippleEffect";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import { UserIcon } from "lucide-react";
import InputPassword from "@/components/shadcn-studio/input/InputPassword";

interface LoginFormProps {
  switchView: (view: "register" | "email") => void;
  closeModal: () => void;
  setMode: (mode: "resetPassword" | "verificationAccount") => void;
}

export default function LoginForm({ switchView, closeModal }: LoginFormProps) {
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
    try {
      const result = await login(data);
      if (result.success) {
        closeModal();
      } else {
        setError(result.error || "Login failed");
      }
    } catch (err: any) {
      setError(err.message || "Login failed");
    }
  };

  const handleGoogleLogin = () => {
    closeModal();
    redirectToGoogleLogin();
  };

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-4xl text-text-primary font-bold font-secondary uppercase mb-2">
        {t("login")}
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4">
        {t("login_description")}
      </DialogDescription>

      <form onSubmit={handleSubmit(onSubmit)} className="">
        <InputStartIcon
          placeholder={t("username")}
          icon={<UserIcon className="size-4" />}
          {...register("username")}
          className="mb-2"
        />

        <Controller
          name="password"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <InputPassword
              placeholder={t("password")}
              className="mb-2"
              {...field}
            />
          )}
        />
        {(errors.username?.message || errors.password?.message) && (
          <ErrorMessage message="Required fields are missing or they have an incorrect format"></ErrorMessage>
        )}
        {error && <ErrorMessage message={error} />}

        <div className="flex gap-1">
          <p className="text-text-tertiary">{t("reset_credential_question")}</p>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              switchView("email");
            }}
            className="hover:underline cursor-pointer text-text-tertiary mb-4"
          >
            {t("click_here")}
          </a>
        </div>

        <ButtonRippleEffect
          type="submit"
          text={t("login")}
          disabled={isSubmitting}
          variant="default"
          size="default"
          className={`w-full mb-2 ${
            isSubmitting ? "opacity-50 cursor-not-allowed" : ""
          }`}
        />

        <Divider text={t("or")}></Divider>

        <ButtonRippleEffect
          type="button"
          onClick={handleGoogleLogin}
          icon={<GoogleIcon className="w-8 h-8" />}
          variant="outline"
          size="default"
          className="w-full mb-4 bg-black hover:bg-black/90"
        />
      </form>

      <div className="flex gap-1">
        <p className="text-text-tertiary">{t("signup_question")}</p>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            switchView("register");
          }}
          className="hover:underline cursor-pointer text-text-tertiary"
        >
          {t("signup")}
        </a>
      </div>
    </div>
  );
}
