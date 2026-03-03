import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { Mail } from "lucide-react";

import { useAuthStore } from "../../store/authStore";
import ErrorMessage from "@/components/ErrorMessage";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import InputStartIcon from "@/components/shadcn-studio/input/InputStartIcon";
import {
  resetPasswordEmailSchema,
  type resetPasswordEmailFormValues,
} from "../../schemas/authSchema";
import type { BaseAuthFormProps } from "../../types/auth";

export default function EmailForm({ switchView, setMode }: BaseAuthFormProps) {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState<string | null>(null);

  const { sendOtpCode, setEmail } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<resetPasswordEmailFormValues>({
    resolver: yupResolver(resetPasswordEmailSchema),
  });

  const onSubmit = async (data: resetPasswordEmailFormValues) => {
    setServerError(null);
    const result = await sendOtpCode(data.email);

    if (result.success) {
      setEmail(data.email);
      setMode?.("resetPassword");
      switchView("otp");
    } else {
      setServerError(result.error || "Failed to send reset code");
    }
  };

  return (
    <div className="space-y-6 text-foreground">
      <div>
        <DialogTitle className="text-6xl font-bold uppercase font-heading">
          {t("auth.recovery_email")}
        </DialogTitle>
        <DialogDescription className="text-muted-foreground mt-1">
          {t("auth.recovery_email_description")}
        </DialogDescription>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <InputStartIcon
            placeholder={t("auth.email")}
            icon={<Mail className="size-4" />}
            {...register("email")}
          />
          {errors.email && <ErrorMessage message={errors.email.message} />}
        </div>

        {serverError && <ErrorMessage message={serverError} />}

        <ButtonRippleEffect
          type="submit"
          text={t("auth.send_code")}
          disabled={isSubmitting}
          className="w-full"
        />
      </form>

      <div className="text-center text-sm">
        <span className="text-muted-foreground">
          {t("auth.signup_question")}{" "}
        </span>
        <button
          type="button"
          onClick={() => switchView("register")}
          className="text-primary font-medium hover:underline"
        >
          {t("auth.signup")}
        </button>
      </div>
    </div>
  );
}
