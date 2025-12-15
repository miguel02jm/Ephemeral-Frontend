import { useState } from "react";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Mail } from "lucide-react";

import { useAuthStore } from "@/stores/authStore";
import ErrorMessage from "@/components/ErrorMessage";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import {
  resetPasswordEmailSchema,
  type resetPasswordEmailFormValues,
} from "@/schemas/authSchema";

type Mode = "resetPassword" | "verificationAccount";

interface EmailFormProps {
  switchView: (view: "login" | "register" | "otp") => void;
  setMode: (mode: Mode) => void;
}

export default function EmailForm({ switchView, setMode }: EmailFormProps) {
  const { t } = useTranslation();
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
    setError(null);

    const result = await sendOtpCode(data.email);

    if (result.success) {
      setEmail(data.email);
      setMode("resetPassword");
      switchView("otp");
    } else {
      setError(result.error || "Reset password process failed");
    }
  };

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-4xl text-text-primary font-bold font-heading uppercase mb-2">
        {t("recovery_email")}
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4">
        {t("recovery_email_description")}
      </DialogDescription>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <InputStartIcon
          placeholder={t("email")}
          icon={<Mail className="size-4" />}
          {...register("email")}
        />

        {errors.email?.message && (
          <ErrorMessage message={errors.email.message} />
        )}

        {error && <ErrorMessage message={error} />}

        <ButtonRippleEffect
          type="submit"
          text={t("send_code")}
          disabled={isSubmitting}
          variant="default"
          size="default"
          className={`w-full ${
            isSubmitting ? "opacity-50 cursor-not-allowed" : ""
          }`}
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
