import { useState } from "react";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import PrimaryButton from "../../buttons/PrimaryButton";
import PasswordInput from "../../inputs/PasswordInput";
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
      <DialogTitle className="text-3xl font-bold text-text-primary mb-2">
        Password Reset
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4">
        Create a new password for your account
      </DialogDescription>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="password"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <PasswordInput placeholder="Password" className="mb-4" {...field} />
          )}
        />

        {errors.password?.message && (
          <ErrorMessage message={errors.password.message}></ErrorMessage>
        )}
        {error && <ErrorMessage message={error} />}
        <PrimaryButton
          text="Confirm new password"
          className="px-4 py-2 bg-primary text-text-secondary rounded mb-4 w-full block"
        ></PrimaryButton>
      </form>

      <div className="flex gap-2 text-text-tertiary">
        <p>Don´t have an account?</p>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            switchView("register");
          }}
          className="hover:underline cursor-pointer"
        >
          Sign Up
        </a>
      </div>
    </div>
  );
}
