import { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import { AuthInitializer } from "@/features/auth/components/AuthInitializer";
import { AppSidebar } from "./components/AppSidebar";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/animate-ui/components/radix/sidebar";
import { Separator } from "@/components/ui/separator";

import "./App.css";
import UserSettings from "./features/auth/pages/UserSettings";
import About from "./core/pages/About";
import AuthCallback from "./features/auth/pages/AuthCallback";
import Debates from "./features/debates/pages/Debates";
import EphersLab from "./features/speakers/pages/EphersLab";
import MySites from "./features/sites/pages/MySites";
import Introduction from "./core/pages/docs/Introduction";
import FirstSteps from "./core/pages/docs/FirstSteps";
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
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border bg-background px-4 transition-colors duration-200">
            <SidebarTrigger className="-ml-1 text-text-primary hover:bg-secondary/50" />
            <Separator orientation="vertical" className="mr-2 h-4 bg-border" />
          </header>
          <main className="flex-1 h-full overflow-auto bg-bg-primary transition-colors duration-200">
            <Routes>
              <Route path="/debates" element={<Debates />} />
              <Route path="/ephers-lab" element={<EphersLab />} />
              <Route path="/developer/my-sites" element={<MySites />} />
              <Route path="/docs/introduction" element={<Introduction />} />
              <Route path="/docs/first-steps" element={<FirstSteps />} />
              <Route path="/myProfile" element={<UserSettings />} />
              <Route path="/About" element={<About />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
            </Routes>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </Router>
  );
}
