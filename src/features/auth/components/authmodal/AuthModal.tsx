import { Dialog, DialogPanel } from "@headlessui/react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import OtpVerificationForm from "./OtpVerificationForm";
import EmailForm from "./EmailForm";
import ResetPasswordForm from "./ResetPasswordForm";
import type { AuthView, AuthMode } from "../../types/auth";

interface AuthModalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onLoginSuccess?: () => Promise<void>;
  initialView?: AuthView;
  onLoginDismiss?: () => void;
}

export default function AuthModal({
  isOpen,
  setIsOpen,
  onLoginSuccess,
  initialView = "login",
  onLoginDismiss,
}: AuthModalProps) {
  const [view, setView] = useState<AuthView>(initialView);
  const [mode, setMode] = useState<AuthMode>("verificationAccount");

  useEffect(() => {
    if (isOpen) {
      setView(initialView);
      setMode("verificationAccount");
    }
  }, [isOpen, initialView]);

  const props = {
    switchView: setView,
    closeModal: () => setIsOpen(false),
    setMode,
    mode,
    onLoginSuccess,
  };

  const views = {
    login: <LoginForm {...props} />,
    register: <RegisterForm {...props} />,
    otp: <OtpVerificationForm {...props} />,
    email: <EmailForm {...props} />,
    resetPassword: <ResetPasswordForm {...props} />,
  };

  return (
    <Dialog
      open={isOpen}
      onClose={() => {
        props.closeModal();
        onLoginDismiss?.();
      }}
      className="relative z-70"
    >
      <div
        className="fixed inset-0 bg-bg-scrim backdrop-blur-[2px]"
        aria-hidden="true"
      />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel
          as={motion.div}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md overflow-hidden rounded-md border border-border bg-surface-page/95 p-6 text-foreground shadow-floating backdrop-blur-md md:p-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.18 }}
            >
              {views[view]}
            </motion.div>
          </AnimatePresence>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
