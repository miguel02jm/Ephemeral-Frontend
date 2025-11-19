import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, Controller } from "react-hook-form";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { useTranslation } from "react-i18next";

import { useAuthStore } from "../../../stores/authStore";
import ButtonRippleEffect from "../../shadcn-studio/button/ButtonRippleEffect";
import GoogleIcon from "../../../assets/icons/google.svg?react";
import InputStartIcon from "../../shadcn-studio/input/InputStartIcon";
import InputPassword from "../../shadcn-studio/input/InputPassword";
import type { RegisterFormValues } from "../../../schemas/authSchema";
import { registerSchema } from "../../../schemas/authSchema";
import ErrorMessage from "../../ErrorMessage";
import { redirectToGoogleLogin } from "../../../routes/AuthRoutes";
import Divider from "../../Divider";
import { Mail, UserIcon } from "lucide-react";

interface RegisterFormProps {
  switchView: (view: "login" | "register" | "otp" | "email") => void;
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
    try {
      const result = await registerUser(data);
      if (result.success) {
        setEmail(data.email);
        switchView("otp");
      } else {
        setError(result.error || "Register failed");
      }
    } catch (err: any) {
      setError(err.message || "Register failed");
    }
  };

  const handleGoogleLogin = () => {
    closeModal();
    redirectToGoogleLogin();
  };

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-3xl text-text-primary font-bold font-secondary uppercase mb-2">
        {t("signup")}
      </DialogTitle>
      <DialogDescription className="text-gray-500 mb-4">
        {t("signup_description")}
      </DialogDescription>

      <form onSubmit={handleSubmit(onSubmit)}>
        <InputStartIcon
          placeholder={t("email")}
          icon={<Mail className="size-4" />}
          {...register("email")}
          className="mb-2"
        />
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
              className="mb-4"
              {...field}
            />
          )}
        />
        {(errors.email?.message ||
          errors.username?.message ||
          errors.password?.message) && (
          <ErrorMessage message="Required fields are missing or they have an incorrect format"></ErrorMessage>
        )}
        {error && <ErrorMessage message={error} />}

        <ButtonRippleEffect
          type="submit"
          text={t("signup")}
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
        <p className="text-text-tertiary">{t("login_description")}</p>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            switchView("login");
          }}
          className="hover:underline cursor-pointer text-text-tertiary"
        >
          {t("login")}
        </a>
      </div>
    </div>
  );
}
