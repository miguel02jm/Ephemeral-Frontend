import { useState, useEffect } from "react";
import AuthModal from "./modals/authmodal/AuthModal";
import logoDarkMode from "../assets/images/EphemeralLogo.png";
import logoLightMode from "../assets/images/EphemeralLogo2.png";
import { useAuthStore } from "../stores/authStore";
import { useUserStore } from "../stores/userStore";
import PrimaryButton from "./buttons/PrimaryButton";
import { MenuItem, HoveredLink } from "./DropdownMenu";
import { LettersPullUp } from "./animations/LettersPullUp";
import { IconUserCircle } from "@tabler/icons-react";
import { IconCrown } from "@tabler/icons-react";
import { IconLogout2 } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import ProfilePicture from "./ProfilePicture";
import { useSettingsStore } from "../stores/settingsStore";

export default function Header() {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const theme = useSettingsStore((state) => state.theme);
  const [resolvedTheme, setResolvedTheme] = useState(theme);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useUserStore((state) => state.user);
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

  useEffect(() => {
    if (theme === "system") {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      const updateTheme = () =>
        setResolvedTheme(media.matches ? "dark" : "light");
      updateTheme(); // inicial
      media.addEventListener("change", updateTheme);
      return () => media.removeEventListener("change", updateTheme);
    } else {
      setResolvedTheme(theme);
    }
  }, [theme]);

  const logo = resolvedTheme === "dark" ? logoDarkMode : logoLightMode;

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
                  <ProfilePicture
                    containerClassName=""
                    imgClassName="w-8 h-8 md:w-10 md:h-10 object-cover"
                  ></ProfilePicture>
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
