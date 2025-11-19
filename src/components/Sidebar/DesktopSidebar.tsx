import React, { useState } from "react";
import { motion } from "framer-motion";

import { useAuthStore } from "../../stores/authStore";
import { useUserStore } from "../../stores/userStore";
import ProfilePicture from "../ProfilePicture";
import AuthModal from "../modals/authmodal/AuthModal";
import UserModal from "../modals/usermodal/UserModal";
import ButtonRingHoverDemo from "../shadcn-studio/button/ButtonRingHover";
import { useTranslation } from "react-i18next";
import logo from "../../assets/images/EphemeralLogo.png";
import { LettersPullUp } from "../animations/LettersPullUp";
import { cn } from "../../lib/utils";
import { useSidebar } from "./Sidebar";

// Constantes y variants de animación
const SIDEBAR_WIDTH_EXPANDED = 280;
const SIDEBAR_WIDTH_COLLAPSED = 80;

// --- DESKTOP SIDEBAR ---
export const DesktopSidebar = ({
  className,
  children,
}: React.ComponentProps<"div">) => {
  const { t } = useTranslation();
  const { open, setOpen, animate } = useSidebar();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useUserStore((state) => state.user);

  return (
    <motion.div
      layout
      className={cn(
        "h-screen px-0 py-0 hidden md:flex md:flex-col bg-secondary border-r border-border flex-shrink-0 z-30 relative overflow-hidden",
        className
      )}
      initial={false}
      animate={{
        width: animate
          ? open
            ? SIDEBAR_WIDTH_EXPANDED
            : SIDEBAR_WIDTH_COLLAPSED
          : SIDEBAR_WIDTH_EXPANDED,
      }}
      transition={{
        duration: 0.25,
        ease: "easeInOut",
      }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Logo Section - ALTURA FIJA */}
      <div className="flex flex-col items-center justify-center py-6 overflow-hidden border-b border-border h-[120px] bg-tertiary">
        <motion.img
          src={logo}
          alt="Logo"
          animate={{
            height: open ? 48 : 64,
            marginBottom: open ? 5 : 0,
          }}
          transition={{
            duration: 0.25,
            ease: "easeInOut",
          }}
          className="object-contain"
        />

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, delay: 0.1 }}
          >
            <LettersPullUp
              text="EPHEMERAL"
              className="text-2xl font-secondary text-text-primary"
            />
          </motion.div>
        )}
      </div>

      {/* Profile/Login Section - ALTURA FIJA */}
      <div className="flex flex-col items-center justify-center py-6 overflow-hidden border-b border-border h-[140px] bg-tertiary">
        {isAuthenticated ? (
          <>
            <div
              onClick={() => setIsUserModalOpen(true)}
              className="relative cursor-pointer"
            >
              <ProfilePicture
                containerClassName=""
                imgClassName="w-16 h-16 object-cover hover:opacity-80 transition-opacity"
              />
            </div>

            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-center mt-3 whitespace-nowrap"
              >
                <h3 className="text-text-primary font-bold tracking-wide text-sm">
                  {user?.username || "USER NAME"}
                </h3>
                <p className="text-text-secondary text-xs">
                  {user?.email || "user@email.com"}
                </p>
              </motion.div>
            )}
          </>
        ) : (
          <>
            {/* Imagen por defecto */}
            <motion.div
              animate={{
                height: open ? 48 : 64,
                width: open ? 48 : 64,
                marginBottom: open ? 12 : 0,
              }}
              transition={{
                duration: 0.25,
                ease: "easeInOut",
              }}
              className="rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center overflow-hidden"
            >
              <span className="text-primary text-2xl font-bold">?</span>
            </motion.div>

            {/* Botón Login cuando está expandido */}
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, delay: 0.1 }}
              >
                <ButtonRingHoverDemo
                  onClick={() => setIsAuthModalOpen(true)}
                  text={t("login")}
                  variant="default"
                  size="default"
                />
              </motion.div>
            )}
          </>
        )}
      </div>

      {/* Links Container */}
      <div className="flex-1 flex flex-col mt-4 w-full">{children}</div>

      <AuthModal isOpen={isAuthModalOpen} setIsOpen={setIsAuthModalOpen} />
      <UserModal
        isOpen={isUserModalOpen}
        setIsOpen={setIsUserModalOpen}
        initialView="view_profile"
      />
    </motion.div>
  );
};
