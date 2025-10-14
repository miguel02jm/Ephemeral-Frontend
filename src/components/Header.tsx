// src/components/Header.tsx
import { useState } from "react";
import AuthModal from "./modals/authmodal/AuthModal";
import logo from "../assets/images/EphemeralLogo.png";
import { useAuthStore } from "../stores/authStore";
import PrimaryButton from "./buttons/PrimaryButton";
import DefaultAvatar from "../assets/images/default_user_image.png";
import { MenuItem, HoveredLink } from "./DropdownMenu";
import { LettersPullUp } from "./animations/LettersPullUp";
import { IconUserCircle } from "@tabler/icons-react";
import { IconCrown } from "@tabler/icons-react";
import { IconLogout2 } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";

export default function Header() {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const openModal = () => setIsOpen(true);
  const handleLogout = async () => {
    try {
      const result = await logout();
      if (!result.success) console.error("Logout error:", result.error);
      setActiveMenu(null);
    } catch (err: any) {
      console.error("Logout error:", err);
    }
  };

  return (
    <>
      <header className="fixed w-full flex justify-between items-center px-6 md:px-12 py-2 md:py-3 bg-bg-primary z-40 shadow-sm">
        <div className="flex items-center gap-2 md:gap-3">
          <img src={logo} alt="Logo" className="h-6 md:h-10" />
          <LettersPullUp
            text="EPHEMERAL"
            className="text-lg md:text-3xl font-secondary text-text-primary"
          />
        </div>

        <div>
          {!isAuthenticated ? (
            <PrimaryButton
              onClick={openModal}
              className="bg-primary text-text-secondary font-bold px-3 py-1 rounded"
              text={t("login")}
            />
          ) : (
            <div className="flex items-center gap-4 md:gap-5">
              <p className="text-text-primary font-bold">{user?.username}</p>
              <MenuItem
                setActive={setActiveMenu}
                active={activeMenu}
                itemKey="user"
                trigger={
                  <img
                    src={user?.profilePicture || DefaultAvatar}
                    alt="userAvatar"
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover"
                  />
                }
              >
                <div className="flex flex-col space-y-2">
                  <HoveredLink
                    to="/MyProfile"
                    className="flex items-center gap-2"
                  >
                    <IconUserCircle />
                    {t("my_profile")}
                  </HoveredLink>
                  <HoveredLink
                    to="/Suscription"
                    className="flex items-center gap-2"
                  >
                    <IconCrown />
                    {t("suscription")}
                  </HoveredLink>
                  <HoveredLink
                    onClick={handleLogout}
                    className="flex items-center gap-2"
                  >
                    <IconLogout2 />
                    {t("logout")}
                  </HoveredLink>
                </div>
              </MenuItem>
            </div>
          )}
          <AuthModal isOpen={isOpen} setIsOpen={setIsOpen} />
        </div>
      </header>
    </>
  );
}
