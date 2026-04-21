import { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Menu } from "lucide-react";

import { AuthInitializer } from "@/features/auth/components/AuthInitializer";
import { AppSidebar } from "./components/AppSidebar";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/animate-ui/components/radix/sidebar";

import "./App.css";
import UserSettings from "./features/auth/pages/UserSettings";
import About from "./core/pages/About";
import AuthCallback from "./features/auth/pages/AuthCallback";
import Debates from "./features/debates/pages/Debates";
import EphersLab from "./features/speakers/pages/EphersLab";
import MySites from "./features/sites/pages/MySites";
import Introduction from "./core/pages/docs/Introduction";
import FirstSteps from "./core/pages/docs/FirstSteps";
import CreateEphers from "./features/docs/pages/CreateEphers";
import GenerateDebate from "./features/docs/pages/GenerateDebate";
import LinkEpherToWebsite from "./features/docs/pages/LinkEpherToWebsite";
import FAQDocs from "./features/docs/pages/FAQDocs";
import "/node_modules/flag-icons/css/flag-icons.min.css";
import { useSettingsStore } from "./core/store/settingsStore";
import { useSidebarStore } from "./core/store/uiStore";

export default function App() {
  const theme = useSettingsStore((state) => state.theme);
  const { open, setOpen } = useSidebarStore();

  useEffect(() => {
    const root = document.documentElement;

    const applyTheme = (themeToApply: "light" | "dark") => {
      root.classList.remove("light", "dark");
      root.classList.add(themeToApply);
    };

    if (theme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const systemTheme = mediaQuery.matches ? "dark" : "light";
      applyTheme(systemTheme);

      const handler = (e: MediaQueryListEvent) => {
        applyTheme(e.matches ? "dark" : "light");
      };
      mediaQuery.addEventListener("change", handler);

      return () => mediaQuery.removeEventListener("change", handler);
    } else {
      applyTheme(theme);
    }
  }, [theme]);

  return (
    <Router>
      <AuthInitializer />
      <SidebarProvider open={open} onOpenChange={setOpen}>
        <AppSidebar />

        <div className="pointer-events-none fixed inset-y-0 left-0 z-60 hidden md:block">
          <SidebarTrigger
            className="pointer-events-auto absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-10 rounded-full border border-border bg-background! ring-4 ring-background shadow-lg text-text-primary transition-[left] duration-400 ease-[cubic-bezier(0.75,0,0.25,1)] hover:bg-background! active:bg-background! focus-visible:bg-background!"
            style={{
              left: open ? "var(--sidebar-width)" : "var(--sidebar-width-icon)",
            }}
          >
            <Menu className="size-4" />
          </SidebarTrigger>
        </div>

        <SidebarInset className="min-h-0 overflow-y-hidden">
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="md:hidden flex h-14 shrink-0 items-center border-b border-border/30 bg-background/80 px-3 backdrop-blur-sm">
              <SidebarTrigger className="size-10 rounded-full border border-border bg-background! ring-4 ring-background shadow-lg text-text-primary hover:bg-background! active:bg-background! focus-visible:bg-background!">
                <Menu className="size-4" />
              </SidebarTrigger>
            </div>

            <main className="flex-1 min-h-0 overflow-hidden bg-bg-primary transition-colors duration-200">
              <Routes>
                <Route path="/debates" element={<Debates />} />
                <Route path="/ephers-lab" element={<EphersLab />} />
                <Route path="/developer/my-sites" element={<MySites />} />
                <Route path="/docs/introduction" element={<Introduction />} />
                <Route path="/docs/first-steps" element={<FirstSteps />} />
                <Route path="/docs/create-ephers" element={<CreateEphers />} />
                <Route path="/docs/generate-debate" element={<GenerateDebate />} />
                <Route path="/docs/link-epher" element={<LinkEpherToWebsite />} />
                <Route path="/docs/faq" element={<FAQDocs />} />
                <Route path="/myProfile" element={<UserSettings />} />
                <Route path="/About" element={<About />} />
                <Route path="/auth/callback" element={<AuthCallback />} />
              </Routes>
            </main>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </Router>
  );
}
