// src/pages/Settings.tsx
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { MenuItem, HoveredLink } from "../components/DropdownMenu";
import { useSettingsStore } from "../stores/settingsStore";
import {
  IconDeviceDesktop,
  IconSun,
  IconMoon,
  IconChevronDown,
} from "@tabler/icons-react";
import Divider from "../components/Divider";

export default function Settings() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const { t } = useTranslation();
  const { language, setLanguage } = useSettingsStore();

  const { theme, setTheme } = useSettingsStore();

  return (
    <div className="min-h-screen bg-bg-primary p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <h1 className="text-5xl font-secondary text-text-primary">
          {t("settings")}
        </h1>

        <section className="bg-bg-secondary rounded shadow p-4 border border-primary/50">
          <h2 className="text-xl font-semibold text-text-primary mb-2">
            {t("appearance")}
          </h2>
          <Divider></Divider>
          <div className="flex items-center justify-between">
            <label htmlFor="theme" className="text-md text-text-primary">
              {t("theme")}
            </label>
            <MenuItem
              setActive={setActiveMenu}
              active={activeMenu}
              itemKey="theme"
              trigger={
                <button
                  onClick={() =>
                    setActiveMenu(activeMenu === "theme" ? null : "theme")
                  }
                  className="flex items-center justify-between w-36 px-4 py-2 rounded border border-primary/50 bg-bg-secondary text-text-primary"
                >
                  <span className="capitalize select-none">{theme}</span>
                  <IconChevronDown
                    size={18}
                    className={`transition-transform duration-200 ${
                      activeMenu === "theme" ? "rotate-180" : ""
                    }`}
                  />
                </button>
              }
            >
              <div className="flex flex-col space-y-2">
                <HoveredLink
                  className="flex items-center gap-2"
                  onClick={() => setTheme("system")}
                >
                  <IconDeviceDesktop />
                  {t("system")}
                </HoveredLink>
                <HoveredLink
                  className="flex items-center gap-2"
                  onClick={() => setTheme("light")}
                >
                  <IconSun />
                  {t("light")}
                </HoveredLink>
                <HoveredLink
                  className="flex items-center gap-2"
                  onClick={() => setTheme("dark")}
                >
                  <IconMoon />
                  {t("dark")}
                </HoveredLink>
              </div>
            </MenuItem>
          </div>
        </section>

        <section className="bg-bg-secondary rounded p-4 border border-primary/50">
          <h2 className="text-xl font-semibold text-text-primary mb-2">
            {t("language")}
          </h2>
          <Divider></Divider>
          <div className="flex items-center justify-between">
            <label htmlFor="language" className="text-md text-text-primary">
              {t("language")}
            </label>
            <MenuItem
              setActive={setActiveMenu}
              active={activeMenu}
              itemKey="language"
              trigger={
                <button
                  onClick={() =>
                    setActiveMenu(activeMenu === "language" ? null : "language")
                  }
                  className="flex items-center justify-between w-36 px-4 py-2 rounded border border-primary/50 bg-bg-secondary text-text-primary"
                >
                  <span className="capitalize select-none">{language}</span>
                  <IconChevronDown
                    size={18}
                    className={`transition-transform duration-200 ${
                      activeMenu === "language" ? "rotate-180" : ""
                    }`}
                  />
                </button>
              }
            >
              <div className="flex flex-col space-y-2">
                <HoveredLink
                  className="flex items-center gap-2"
                  onClick={() => setLanguage("en")}
                >
                  <span className="fi fi-gb"></span>
                  {t("english")}
                </HoveredLink>
                <HoveredLink
                  className="flex items-center gap-2"
                  onClick={() => setLanguage("es")}
                >
                  <span className="fi fi-es"></span>
                  {t("spanish")}
                </HoveredLink>
              </div>
            </MenuItem>
          </div>
        </section>
      </div>
    </div>
  );
}
