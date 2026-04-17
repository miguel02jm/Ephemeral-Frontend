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
      <div className="flex flex-col gap-4 rounded-none border border-retro-ink/20 bg-retro-canvas/90 p-4 text-retro-ink shadow-retro-panel backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <h3 className="font-heading text-base font-black tracking-[0.16em] uppercase sm:text-lg">
          {t("user.appearance")}
        </h3>

        <div className="relative inline-grid h-8 self-start text-sm font-medium sm:self-auto">
          <Switch
            checked={isDark}
            onCheckedChange={handleThemeToggle}
            className="peer absolute inset-0 rounded-none border border-retro-ink/30 data-[state=unchecked]:bg-retro-ink/15 data-[size=default]:h-[inherit] data-[size=default]:w-auto data-[state=checked]:bg-retro-ink [&_span]:z-10 [&_span]:rounded-none [&_span]:bg-retro-canvas [&_span]:transition-transform [&_span]:duration-300 [&_span]:ease-[cubic-bezier(0.16,1,0.3,1)] [&_span]:group-data-[size=default]/switch:h-full [&_span]:group-data-[size=default]/switch:w-1/2 [&_span]:data-[state=checked]:translate-x-8.75 [&_span]:data-[state=checked]:rtl:-translate-x-8.75"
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

      <div className="flex flex-col gap-4 rounded-none border border-retro-ink/20 bg-retro-canvas/90 p-4 text-retro-ink shadow-retro-panel backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <h3 className="font-heading text-base font-black tracking-[0.16em] uppercase sm:text-lg">
          {t("user.language")}
        </h3>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="w-full min-w-36 justify-between gap-2 rounded-none border-retro-ink/35 bg-retro-canvas/70 text-retro-ink hover:bg-retro-ink/10 sm:w-auto"
            >
              <span className="font-heading text-sm font-black tracking-[0.12em] uppercase">
                {languageLabel}
              </span>
              <ChevronDown className="size-4 text-retro-ink/65" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="min-w-36 rounded-none border border-retro-ink/20 bg-retro-canvas/95 text-retro-ink"
          >
            <DropdownMenuItem
              onClick={() => setLanguage("en")}
              data-active={language === "en"}
              className="rounded-none font-heading text-sm font-black tracking-[0.12em] uppercase focus:bg-retro-ink/10 focus:text-retro-ink data-[active=true]:bg-retro-ink/10"
            >
              {t("user.english")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
