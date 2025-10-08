// src/components/modals/LoginForm.tsx
import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, Controller } from "react-hook-form";

import { useAuthStore } from "../../../stores/authStore";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import PrimaryButton from "../../buttons/PrimaryButton";
import GoogleIcon from "../../../assets/icons/google.svg?react";
import PrimaryInput from "../../inputs/PrimaryInput";
import PasswordInput from "../../inputs/PasswordInput";
import type { LoginFormValues } from "../../../schemas/authSchema";
import { loginSchema } from "../../../schemas/authSchema";
import ErrorMessage from "../../ErrorMessage";
import { redirectToGoogleLogin } from "../../../routes/AuthRoutes";
import Divider from "../../Divider";

interface LoginFormProps {
  switchView: (view: "register" | "email") => void;
  closeModal: () => void;
  setMode: (mode: "resetPassword" | "verificationAccount") => void;
}

export default function LoginForm({ switchView, closeModal }: LoginFormProps) {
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
      <DialogTitle className="text-3xl text-text-primary font-bold mb-2">
        Sign In
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4">
        Enter your credentials
      </DialogDescription>

      <form onSubmit={handleSubmit(onSubmit)} className="">
        <PrimaryInput
          placeholder="Username"
          {...register("username")}
          className="mb-2"
        />

        <Controller
          name="password"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <PasswordInput placeholder="Password" className="mb-2" {...field} />
          )}
        />
        {(errors.username?.message || errors.password?.message) && (
          <ErrorMessage message="Required fields are missing or they have an incorrect format"></ErrorMessage>
        )}
        {error && <ErrorMessage message={error} />}

        <div className="flex gap-1">
          <p className="text-text-tertiary">Did you forgot your credentials?</p>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              switchView("email");
            }}
            className="hover:underline cursor-pointer text-text-tertiary mb-4"
          >
            Click Here
          </a>
        </div>

        <PrimaryButton
          type="submit"
          text="Sign In"
          disabled={isSubmitting}
          className={`px-4 py-2 bg-primary text-text-secondary font-bold mb-2 block w-full ${
            isSubmitting ? "opacity-50 cursor-not-allowed" : ""
          }`}
        />

        <Divider></Divider>

        <PrimaryButton
          type="button"
          onClick={handleGoogleLogin}
          icon={<GoogleIcon className="w-8 h-8" />}
          className="px-4 py-2 bg-black mb-4 block w-full"
        />
      </form>

      <div className="flex gap-1">
        <p className="text-text-tertiary">Don´t have an account?</p>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            switchView("register");
          }}
          className="hover:underline cursor-pointer text-text-tertiary"
        >
          Sign Up
        </a>
      </div>
    </div>
  );
}
