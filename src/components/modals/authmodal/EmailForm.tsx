import { useState } from "react";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import PrimaryButton from "../../buttons/PrimaryButton";
import PrimaryInput from "../../inputs/PrimaryInput";
import { useAuthStore } from "../../../stores/authStore";
import ErrorMessage from "../../ErrorMessage";
import {
  resetPasswordEmailSchema,
  type resetPasswordEmailFormValues,
} from "../../../schemas/authSchema";

type Mode = "resetPassword" | "verificationAccount";

interface Props {
  switchView: (view: "login" | "register" | "otp") => void;
  setMode: (mode: Mode) => void;
}

export default function EmailForm({ switchView, setMode }: Props) {
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<resetPasswordEmailFormValues>({
    resolver: yupResolver(resetPasswordEmailSchema),
    mode: "onSubmit",
  });

  const sendOtpCode = useAuthStore((state) => state.sendOtpCode);
  const setEmail = useAuthStore((state) => state.setEmail);

  const onSubmit = async (data: resetPasswordEmailFormValues) => {
    try {
      const result = await sendOtpCode(data.email);
      if (result.success) {
        setEmail(data.email);
        switchView("otp");
        setMode("resetPassword");
      } else {
        setError(result.error || "Reset Password Process failed");
      }
    } catch (err: any) {
      setError(err.message || "Reset Password Process failed");
    }
  };

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-3xl font-bold text-text-primary mb-2">
        Recovery Email
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4">
        Enter your email address to send you a code
      </DialogDescription>

      <form onSubmit={handleSubmit(onSubmit)}>
        <PrimaryInput
          placeholder="Email"
          {...register("email")}
          className="mb-2"
        />
        {errors.email?.message && (
          <ErrorMessage message={errors.email.message}></ErrorMessage>
        )}
        {error && <ErrorMessage message={error} />}

        <PrimaryButton
          type="submit"
          text="Send Code"
          disabled={isSubmitting}
          className={`px-4 py-2 bg-primary text-text-secondary font-bold mb-2 block w-full ${
            isSubmitting ? "opacity-50 cursor-not-allowed" : ""
          }`}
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
