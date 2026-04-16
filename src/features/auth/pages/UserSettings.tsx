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
    <div className="flex h-full min-h-0 bg-background text-foreground overflow-hidden">
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 flex items-center px-8 border-b">
          <h1 className="text-6xl font-bold uppercase font-heading">
            {t("user.settings")}
          </h1>
        </header>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="flex px-8 py-8 gap-8 max-w-full mx-auto justify-center items-start">
            <div className="flex-1 flex justify-center gap-10 items-start">
              <nav className="w-72 shrink-0">
                <div className="p-4 space-y-1 bg-card rounded-2xl">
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

              <Separator
                orientation="vertical"
                className="h-auto! self-stretch"
              />

              <div className="max-w-3xl w-full">
                {selectedTab === "account" ? (
                  <div>
                    <h2 className="text-4xl font-bold uppercase font-heading mb-6">
                      {t("user.my_account")}
                    </h2>
                    <ProfileSettings />
                  </div>
                ) : (
                  <div>
                    <h2 className="text-4xl font-bold uppercase font-heading mb-6">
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
