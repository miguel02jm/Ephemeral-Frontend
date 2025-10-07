// src/components/modals/AuthModal.tsx
import { Dialog, DialogPanel } from "@headlessui/react";
import { motion } from "motion/react";
import { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import OtpVerification from "./OtpVerificationForm";
import EmailForm from "./EmailForm";
import ResetPasswordForm from "./ResetPasswordForm";
import { useAuthStore } from "../../../stores/authStore";
import PrimaryButton from "../../buttons/PrimaryButton";

type View = "login" | "register" | "otp" | "email" | "resetPassword";
type Mode = "resetPassword" | "verificationAccount";

export default function AuthModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<View>("login");
  const [mode, setMode] = useState<Mode>("verificationAccount");
  const [error, setError] = useState<string | null>(null);

  const logout = useAuthStore((state) => state.logout);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const openModal = () => setIsOpen(true);
  const closeModal = () => {
    setIsOpen(false);
    setError(null);
  };

  const handleLogout = async () => {
    try {
      const result = await logout();
      if (!result.success) {
        setError(result.error || "Logout failed");
      }
    } catch (err: any) {
      setError(err.message || "Logout failed");
    }
  };

  return (
    <>
      {!isAuthenticated ? (
        <PrimaryButton
          onClick={openModal}
          className="bg-primary text-text-secondary font-bold px-4 py-2 rounded"
          text="Sign In"
        ></PrimaryButton>
      ) : (
        <PrimaryButton
          onClick={handleLogout}
          className="bg-primary text-text-secondary font-bold px-4 py-2 rounded"
          text="Logout"
        ></PrimaryButton>
      )}

      {error && <div className="text-red-500 text-sm mt-2">{error}</div>}

      <Dialog open={isOpen} onClose={closeModal} className="relative z-50">
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="max-w-md w-full bg-bg-primary p-8 rounded shadow"
          >
            <DialogPanel>
              {view === "login" && (
                <LoginForm
                  switchView={setView}
                  closeModal={closeModal}
                  setMode={setMode}
                />
              )}
              {view === "register" && (
                <RegisterForm switchView={setView} closeModal={closeModal} />
              )}
              {view === "otp" && (
                <OtpVerification
                  switchView={setView}
                  closeModal={closeModal}
                  mode={mode}
                />
              )}
              {view === "email" && (
                <EmailForm switchView={setView} setMode={setMode} />
              )}
              {view === "resetPassword" && (
                <ResetPasswordForm
                  switchView={setView}
                  closeModal={closeModal}
                />
              )}
            </DialogPanel>
          </motion.div>
        </div>
      </Dialog>
    </>
  );
}
