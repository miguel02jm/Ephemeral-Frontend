import { useTranslation } from "react-i18next";
import { useSettingsStore } from "../../../../core/store/settingsStore";
import { Switch } from "@/components/ui/switch";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/animate-ui/components/radix/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown, Sun, Moon } from "lucide-react";

export default function PreferencesSettings() {
  const { t } = useTranslation();
  const { theme, setTheme, language, setLanguage } = useSettingsStore();

  const isDark = theme === "dark";

  const handleThemeToggle = (checked: boolean) => {
    setTheme(checked ? "dark" : "light");
  };

  const languageLabel = language === "en" ? t("english") : t("spanish");

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 rounded-none border border-[#E8E8C6]/20 bg-[#252525]/90 p-4 text-[#E8E8C6] shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <h3 className="font-heading text-base font-black tracking-[0.16em] uppercase sm:text-lg">
          {t("user.appearance")}
        </h3>

        <div className="relative inline-grid h-8 self-start text-sm font-medium sm:self-auto">
          <Switch
            checked={isDark}
            onCheckedChange={handleThemeToggle}
            className="peer absolute inset-0 rounded-none border border-[#E8E8C6]/30 data-[state=unchecked]:bg-[#E8E8C6]/15 data-[size=default]:h-[inherit] data-[size=default]:w-auto data-[state=checked]:bg-[#E8E8C6] [&_span]:z-10 [&_span]:rounded-none [&_span]:bg-[#252525] [&_span]:transition-transform [&_span]:duration-300 [&_span]:ease-[cubic-bezier(0.16,1,0.3,1)] [&_span]:group-data-[size=default]/switch:h-full [&_span]:group-data-[size=default]/switch:w-1/2 [&_span]:data-[state=checked]:translate-x-8.75 [&_span]:data-[state=checked]:rtl:-translate-x-8.75"
            aria-label="Toggle light/dark mode"
          />
          <span className="pointer-events-none relative ml-0.5 flex items-center justify-center px-2 text-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] peer-data-[state=checked]:invisible peer-data-[state=unchecked]:translate-x-full peer-data-[state=unchecked]:rtl:-translate-x-full">
            <Sun className="size-3.5" />
          </span>
          <span className="peer-data-[state=checked]:text-background pointer-events-none relative mr-0.5 flex items-center justify-center px-2 text-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] peer-data-[state=checked]:-translate-x-full peer-data-[state=unchecked]:invisible peer-data-[state=checked]:rtl:translate-x-full">
            <Moon className="size-3.5" />
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-none border border-[#E8E8C6]/20 bg-[#252525]/90 p-4 text-[#E8E8C6] shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <h3 className="font-heading text-base font-black tracking-[0.16em] uppercase sm:text-lg">
          {t("user.language")}
        </h3>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="w-full min-w-36 justify-between gap-2 rounded-none border-[#E8E8C6]/35 bg-[#252525]/70 text-[#E8E8C6] hover:bg-[#E8E8C6]/10 sm:w-auto"
            >
              <span className="font-heading text-sm font-black tracking-[0.12em] uppercase">
                {languageLabel}
              </span>
              <ChevronDown className="size-4 text-[#E8E8C6]/65" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="min-w-36 rounded-none border border-[#E8E8C6]/20 bg-[#252525]/95 text-[#E8E8C6]"
          >
            <DropdownMenuItem
              onClick={() => setLanguage("en")}
              data-active={language === "en"}
              className="rounded-none font-heading text-sm font-black tracking-[0.12em] uppercase focus:bg-[#E8E8C6]/10 focus:text-[#E8E8C6] data-[active=true]:bg-[#E8E8C6]/10"
            >
              {t("user.english")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
