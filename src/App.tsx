import { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import { AuthInitializer } from "./components/AuthInitializer";
import { Sidebar, SidebarBody } from "./components/Sidebar/Sidebar";
import { SidebarLink } from "./components/Sidebar/SidebarLink";
import {
  IconBrandFeedly,
  IconGhost3,
  IconSettings,
  IconBrandHipchat,
  IconInfoSquareRounded,
  IconCrown,
} from "@tabler/icons-react";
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

export default function App() {
  const sidebarLinks = [
    { label: "feed", href: "/", icon: <IconBrandFeedly /> },
    { label: "chat", href: "/Chat", icon: <IconBrandHipchat /> },
    { label: "my_ephers", href: "/myEphers", icon: <IconGhost3 /> },
    {
      label: "subscription",
      href: "/Subscription",
      icon: <IconCrown />,
    },
    { label: "aboutus", href: "/About", icon: <IconInfoSquareRounded /> },
    { label: "settings", href: "/Settings", icon: <IconSettings /> },
  ];

  const theme = useSettingsStore((state) => state.theme);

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

      <div className="flex min-h-screen w-full overflow-x-hidden">
        <Sidebar>
          <SidebarBody>
            <div className="flex flex-col gap-1 w-full">
              {sidebarLinks.map((link) => (
                <SidebarLink key={link.href} link={link} />
              ))}
            </div>
          </SidebarBody>
        </Sidebar>

        <div className="flex-1 flex flex-col w-full min-w-0">
          <main className="pt-16 md:pt-0 bg-bg-primary flex-1 w-full">
            <Routes>
              <Route path="/" element={<Feed />} />
              <Route path="/myEphers" element={<MyEphers />} />
              <Route path="/myProfile" element={<UserProfile />} />
              <Route path="/Subscription" element={<Suscription />} />
              <Route path="/Chat" element={<Chat />} />
              <Route path="/About" element={<About />} />
              <Route path="/Settings" element={<Settings />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}
