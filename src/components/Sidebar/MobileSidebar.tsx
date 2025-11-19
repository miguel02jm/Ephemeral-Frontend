import { useTranslation } from "react-i18next";
import { useAuthStore } from "../../stores/authStore";
import { useUserStore } from "../../stores/userStore";
import { useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";
import React, { useState } from "react";
import logo from "../../assets/images/EphemeralLogo.png";
import { useSidebar } from "./Sidebar";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import ProfilePicture from "../ProfilePicture";
import ButtonRingHoverDemo from "../shadcn-studio/button/ButtonRingHover";
import AuthModal from "../modals/authmodal/AuthModal";
import UserModal from "../modals/usermodal/UserModal";
import { LettersPullUp } from "../animations/LettersPullUp";

// --- MOBILE SIDEBAR ---
export const MobileSidebar = ({
  className,
  children,
}: React.ComponentProps<"div">) => {
  const { t } = useTranslation();
  const { open, setOpen } = useSidebar();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useUserStore((state) => state.user);
  const location = useLocation();

  // Cierra el drawer en navegación solo en mobile
  React.useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768)
      setOpen(false);
  }, [location.pathname, setOpen]);

  return (
    <>
      {/* Header móvil cuando el sidebar está cerrado */}
      <div
        className={cn(
          "h-16 px-4 flex flex-row md:hidden items-center justify-between bg-tertiary border-b border-border w-full fixed top-0 z-40 shadow-md"
        )}
      >
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-6" />
          <LettersPullUp
            text="EPHEMERAL"
            className="text-lg font-secondary text-text-primary"
          />
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="cursor-pointer text-text-primary"
          aria-label="Toggle menu"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Drawer del sidebar */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[90] md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={cn(
                "fixed h-full w-[280px] left-0 top-0 bg-secondary border-r border-border z-[100] flex flex-col md:hidden",
                className
              )}
              role="dialog"
              aria-modal="true"
            >
              {/* Logo Section with Close Button */}
              <div className="flex flex-col items-center justify-center py-6 border-b border-border bg-tertiary relative">
                <button
                  onClick={() => setOpen(false)}
                  className="absolute top-4 right-4 text-text-primary hover:text-primary transition-colors"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
                <img src={logo} alt="Logo" className="h-12 mb-2" />
                <LettersPullUp
                  text="EPHEMERAL"
                  className="text-2xl font-secondary text-text-primary"
                />
              </div>

              {/* Profile/Login Section */}
              <div className="flex flex-col items-center justify-center py-6 border-b border-border bg-tertiary">
                {isAuthenticated ? (
                  <>
                    <div
                      onClick={() => {
                        setIsUserModalOpen(true);
                        setOpen(false);
                      }}
                      className="cursor-pointer"
                    >
                      <ProfilePicture
                        containerClassName=""
                        imgClassName="w-16 h-16 object-cover hover:opacity-80 transition-opacity"
                      />
                    </div>
                    <div className="text-center mt-3">
                      <h3 className="text-text-primary font-bold tracking-wide text-sm">
                        {user?.username || "USER NAME"}
                      </h3>
                      <p className="text-text-secondary text-xs">
                        {user?.email || "user@email.com"}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center mb-3">
                      <span className="text-primary text-2xl font-bold">?</span>
                    </div>
                    <ButtonRingHoverDemo
                      onClick={() => {
                        setIsAuthModalOpen(true);
                        setOpen(false);
                      }}
                      text={t("login")}
                      variant="default"
                      size="default"
                    />
                  </>
                )}
              </div>

              {/* Links Container */}
              <div className="flex-1 flex flex-col mt-4 overflow-y-auto">
                {children}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AuthModal isOpen={isAuthModalOpen} setIsOpen={setIsAuthModalOpen} />
      <UserModal
        isOpen={isUserModalOpen}
        setIsOpen={setIsUserModalOpen}
        initialView="view_profile"
      />
    </>
  );
};
