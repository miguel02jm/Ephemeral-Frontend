import { useRef, useState } from "react";
import PrimaryButton from "../../../components/buttons/PrimaryButton";
import { DialogTitle, DialogDescription } from "@headlessui/react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";

import { useAuthStore } from "../../../stores/authStore";
import type { OtpFormValues } from "../../../schemas/otpSchema";
import { otpSchema } from "../../../schemas/otpSchema";
import ErrorMessage from "../../ErrorMessage";

interface CodeVerificationFormProps {
  closeModal: () => void;
  switchView: (view: "login" | "register" | "otp" | "resetPassword") => void;
  mode: "verificationAccount" | "resetPassword";
}

const CODE_LENGTH = 6;

export default function OtpVerificationForm({
  closeModal,
  switchView,
  mode,
}: CodeVerificationFormProps) {
  const [error, setError] = useState<string | null>(null);

  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<OtpFormValues>({
    resolver: yupResolver(otpSchema),
    mode: "onSubmit",
  });

  const otp = watch("otp") || "".padEnd(CODE_LENGTH, "");
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const verifyAccount = useAuthStore((state) => state.verifyAccount);
  const verifyResetOtp = useAuthStore((state) => state.verifyResetOtp);
  const email = useAuthStore((state) => state.email);

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("Text").slice(0, CODE_LENGTH);
    const newOtp = pasted.padEnd(CODE_LENGTH, "");
    setValue("otp", newOtp);

    const lastIndex = Math.min(pasted.length, CODE_LENGTH) - 1;
    if (inputsRef.current[lastIndex]) {
      inputsRef.current[lastIndex]?.focus();
    }
  };

  const handleChange = (index: number, value: string) => {
    if (!/^[0-9]?$/.test(value)) return;
    const otpArray = otp.split("");
    otpArray[index] = value;
    setValue("otp", otpArray.join(""));

    if (value && index < CODE_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const onSubmit = async (data: OtpFormValues) => {
    try {
      if (mode === "verificationAccount") {
        const result = await verifyAccount({ email, otp: data.otp });
        if (result.success) {
          closeModal();
        } else {
          setError(result.error || "Error verifying OTP code");
        }
      } else if (mode === "resetPassword") {
        const result = await verifyResetOtp({ email, otp: data.otp });
        if (result.success) {
          switchView("resetPassword");
        } else {
          setError(result.error || "Error verifying OTP code");
        }
      }
    } catch (err: any) {
      setError(err.message || "Error verifying OTP code");
    }
  };

  return (
    <div className="flex flex-col">
      <DialogTitle className="text-3xl font-bold text-text-primary font-secondary uppercase mb-2">
        {t("verification_code")}
      </DialogTitle>
      <DialogDescription className="text-text-tertiary mb-4">
        {t("verification_code_description")}
      </DialogDescription>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex justify-center gap-2 mb-2">
          {Array.from({ length: CODE_LENGTH }).map((_, i) => (
            <input
              key={i}
              ref={(el) => {
                inputsRef.current[i] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={otp[i] || ""}
              onPaste={handlePaste}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              autoFocus={i === 0}
              className="w-12 h-12 text-2xl text-center rounded outline-none text-text-primary focus:ring-2 focus:ring-primary bg-bg-secondary mb-2"
            />
          ))}
        </div>

        {errors.otp?.message && (
          <ErrorMessage message={errors.otp?.message}></ErrorMessage>
        )}
        {error && <ErrorMessage message={error} />}

        <PrimaryButton
          text="Verify Code"
          className="w-full px-4 py-2 bg-primary text-text-secondary font-bold mb-4"
        />
      </form>

      <div className="flex gap-2 text-text-tertiary">
        <p>Don´t have an account? {t("signup_question")}</p>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            switchView("register");
          }}
          className="hover:underline cursor-pointer"
        >
          Sign Up
          {t("signup")}
        </a>
      </div>
    </div>
  );
}
