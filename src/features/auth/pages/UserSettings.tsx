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
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="flex px-8 py-8 gap-8 max-w-full mx-auto justify-center items-start">
            <div className="flex-1 flex justify-center gap-10 items-start">
              <nav className="w-72 shrink-0">
                <div className="space-y-2 rounded-none border border-[#E8E8C6]/20 bg-[#252525]/90 p-4 text-[#E8E8C6] shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-md">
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
