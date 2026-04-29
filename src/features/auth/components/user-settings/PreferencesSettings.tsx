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

  const languageLabel = language === "en" ? t("user.english") : t("user.spanish");

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 rounded-md border border-border bg-surface-page/95 p-4 text-foreground shadow-floating backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <h3 className="font-heading text-base font-black tracking-[0.16em] uppercase sm:text-lg">
          {t("user.appearance")}
        </h3>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <Sun className="size-4 text-text-secondary" />
          <Switch
            checked={isDark}
            onCheckedChange={handleThemeToggle}
            className="border-border data-checked:bg-brand-dark data-unchecked:bg-surface-muted"
            aria-label={t("user.toggle_theme")}
          />
          <Moon className="size-4 text-text-secondary" />
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-md border border-border bg-surface-page/95 p-4 text-foreground shadow-floating backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <h3 className="font-heading text-base font-black tracking-[0.16em] uppercase sm:text-lg">
          {t("user.language")}
        </h3>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="w-full min-w-36 justify-between gap-2 rounded-md border-border bg-surface-page/70 text-foreground hover:bg-surface-quiet sm:w-auto"
            >
              <span className="font-heading text-sm font-black tracking-[0.12em] uppercase">
                {languageLabel}
              </span>
              <ChevronDown className="size-4 text-text-secondary" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="min-w-36 rounded-md border border-border bg-surface-page/95 text-foreground shadow-floating"
          >
            <DropdownMenuItem
              onClick={() => setLanguage("en")}
              data-active={language === "en"}
              className="rounded-md font-heading text-sm font-black tracking-[0.12em] uppercase focus:bg-surface-quiet focus:text-foreground data-[active=true]:bg-surface-muted"
            >
              {t("user.english")}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => setLanguage("es")}
              data-active={language === "es"}
              className="rounded-md font-heading text-sm font-black tracking-[0.12em] uppercase focus:bg-surface-quiet focus:text-foreground data-[active=true]:bg-surface-muted"
            >
              {t("user.spanish")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
