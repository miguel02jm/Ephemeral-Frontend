import { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import { AuthInitializer } from "./components/AuthInitializer";
import { AppSidebar } from "./components/AppSidebar";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/animate-ui/components/radix/sidebar";
import { Separator } from "@/components/ui/separator";

import "./App.css";
import UserProfile from "./pages/UserProfile";
import Settings from "./pages/Settings";
import MyEphers from "./pages/Ephers";
import Feed from "./pages/SocialFeed";
import Suscription from "./pages/Suscription";
import Chat from "./pages/Chat";
import About from "./pages/About";
import AuthCallback from "./pages/AuthCallback";
import "/node_modules/flag-icons/css/flag-icons.min.css";
import { useSettingsStore } from "./stores/settingsStore";
import { useSidebarStore } from "./stores/uiStore";

export default function App() {
  const theme = useSettingsStore((state) => state.theme);
  const { open, setOpen, animate } = useSidebarStore();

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
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6">
            <Routes>
              <Route path="/SocialFeed" element={<Feed />} />
              <Route path="/myEphers" element={<MyEphers />} />
              <Route path="/myProfile" element={<UserProfile />} />
              <Route path="/Subscription" element={<Suscription />} />
              <Route path="/Chat" element={<Chat />} />
              <Route path="/About" element={<About />} />
              <Route path="/Settings" element={<Settings />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
            </Routes>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </Router>
  );
}
