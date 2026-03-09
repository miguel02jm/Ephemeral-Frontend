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
      <div className="bg-card rounded-2xl p-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{t("user.appearance")}</h3>

        <div className="relative inline-grid h-8 grid-cols-[1fr_1fr] items-center text-sm font-medium">
          <Switch
            checked={isDark}
            onCheckedChange={handleThemeToggle}
            className="peer data-[state=unchecked]:bg-input/50 absolute inset-0 rounded-md data-[size=default]:h-[inherit] data-[size=default]:w-auto [&_span]:z-10 [&_span]:rounded-sm [&_span]:transition-transform [&_span]:duration-300 [&_span]:ease-[cubic-bezier(0.16,1,0.3,1)] [&_span]:group-data-[size=default]/switch:h-full [&_span]:group-data-[size=default]/switch:w-1/2 [&_span]:data-[state=checked]:translate-x-8.75 [&_span]:data-[state=checked]:rtl:-translate-x-8.75"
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

      <div className="bg-card rounded-2xl p-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{t("user.language")}</h3>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="gap-2 min-w-32 justify-between"
            >
              {languageLabel}
              <ChevronDown className="size-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-32">
            <DropdownMenuItem
              onClick={() => setLanguage("en")}
              data-active={language === "en"}
              className="data-[active=true]:font-semibold"
            >
              {t("user.english")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
