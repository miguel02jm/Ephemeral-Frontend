import { useState } from "react";
import { useTranslation } from "react-i18next";
import { User, SlidersHorizontal } from "lucide-react";
import { m, AnimatePresence, useReducedMotion } from "motion/react";
import ProfileSettings from "@/features/auth/components/user-settings/ProfileSettings";
import PreferencesSettings from "@/features/auth/components/user-settings/PreferencesSettings";
import NavItem from "@/features/auth/components/user-settings/NavItem";
import { Separator } from "@/components/ui/separator";

export default function UserProfile() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const [selectedTab, setSelectedTab] = useState<"account" | "preferences">(
    "account",
  );

  const fadeInUp = shouldReduceMotion
    ? {}
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

  const navItems = [
    { icon: User, label: t("user.my_account"), key: "account" as const },
    { icon: SlidersHorizontal, label: t("user.preferences"), key: "preferences" as const },
  ];

  return (
    <div className="flex h-full min-h-0 overflow-x-hidden bg-background text-foreground">
      <main className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="mx-auto flex w-full max-w-6xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
            <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-start lg:justify-center lg:gap-10">
              <nav className="w-full lg:w-72 lg:shrink-0">
                <div className="space-y-2 rounded-md border border-border bg-surface-page/95 p-4 text-foreground shadow-floating backdrop-blur-md">
                  {navItems.map((item, i) => (
                    <m.div
                      key={item.key}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut", delay: i * 0.05 }}
                    >
                      <NavItem
                        icon={item.icon}
                        label={item.label}
                        active={selectedTab === item.key}
                        onClick={() => setSelectedTab(item.key)}
                      />
                    </m.div>
                  ))}
                </div>
              </nav>

              <m.div
                {...fadeInUp}
                transition={{ duration: 0.35, ease: "easeOut", delay: 0.1 }}
                className="contents"
              >
                <Separator className="bg-border lg:hidden" />

                <Separator
                  orientation="vertical"
                  className="hidden h-auto! self-stretch bg-border lg:block"
                />
              </m.div>

              <div className="w-full min-w-0 max-w-3xl">
                <AnimatePresence mode="wait">
                  <m.div
                    key={selectedTab}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, x: -10 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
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
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
