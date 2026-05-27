import { useState } from "react";
import { useTranslation } from "react-i18next";
import { User, SlidersHorizontal } from "lucide-react";
import ProfileSettings from "@/features/auth/components/user-settings/ProfileSettings";
import PreferencesSettings from "@/features/auth/components/user-settings/PreferencesSettings";
import NavItem from "@/features/auth/components/user-settings/NavItem";
import { Separator } from "@/components/ui/separator";

export default function UserProfile() {
  const { t } = useTranslation();
  const [selectedTab, setSelectedTab] = useState<"account" | "preferences">(
    "account",
  );

  return (
    <div className="flex h-full min-h-0 overflow-x-hidden bg-background text-foreground">
      <main className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="mx-auto flex w-full max-w-6xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
            <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-start lg:justify-center lg:gap-10">
              <nav className="w-full lg:w-72 lg:shrink-0">
                <div className="space-y-2 rounded-md border border-border bg-surface-page/95 p-4 text-foreground shadow-floating backdrop-blur-md">
                  <NavItem
                    icon={User}
                    label={t("user.my_account")}
                    active={selectedTab === "account"}
                    onClick={() => setSelectedTab("account")}
                  />
                  <NavItem
                    icon={SlidersHorizontal}
                    label={t("user.preferences")}
                    active={selectedTab === "preferences"}
                    onClick={() => setSelectedTab("preferences")}
                  />
                </div>
              </nav>

              <Separator className="bg-border lg:hidden" />

              <Separator
                orientation="vertical"
                className="hidden h-auto! self-stretch bg-border lg:block"
              />

              <div className="w-full min-w-0 max-w-3xl">
                {selectedTab === "account" ? (
                  <div>
                    <h2 className="mb-4 font-heading text-2xl font-semibold uppercase tracking-[0.08em] sm:mb-6 sm:text-3xl lg:text-4xl">
                      {t("user.my_account")}
                    </h2>
                    <ProfileSettings />
                  </div>
                ) : (
                  <div>
                    <h2 className="mb-4 font-heading text-2xl font-semibold uppercase tracking-[0.08em] sm:mb-6 sm:text-3xl lg:text-4xl">
                      {t("user.preferences")}
                    </h2>
                    <PreferencesSettings />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
