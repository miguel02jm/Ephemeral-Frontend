import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { LazyMotion, domAnimation, AnimatePresence, m, useReducedMotion } from "motion/react";
import { Menu } from "lucide-react";

import { AuthInitializer } from "@/features/auth/components/AuthInitializer";
import AuthModal from "@/features/auth/components/authmodal/AuthModal";
import { postPairingTokenToExtension } from "@/features/auth/client/extensionBridge";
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
import LandingPage from "./features/landing/pages/LandingPage";
import "/node_modules/flag-icons/css/flag-icons.min.css";
import { useSettingsStore } from "./core/store/settingsStore";
import { useSidebarStore } from "./core/store/uiStore";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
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
  );
}

function GlobalAuthModal() {
  const navigate = useNavigate();
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    fromExtension,
    setFromExtension,
    authModalInitialView,
    authModalSuccessRedirectTo,
    setAuthModalSuccessRedirectTo,
  } = useSidebarStore();

  return (
    <AuthModal
      isOpen={isAuthModalOpen}
      setIsOpen={(isOpen) => {
        setIsAuthModalOpen(isOpen);
        if (!isOpen) {
          setFromExtension(false);
          setAuthModalSuccessRedirectTo(null);
        }
      }}
      onLoginSuccess={async () => {
        if (fromExtension) {
          await postPairingTokenToExtension();
          setFromExtension(false);
        }

        if (authModalSuccessRedirectTo) {
          navigate(authModalSuccessRedirectTo, { replace: true });
          setAuthModalSuccessRedirectTo(null);
        }
      }}
      initialView={authModalInitialView}
      onLoginDismiss={() => {
        setFromExtension(false);
        setAuthModalSuccessRedirectTo(null);
      }}
    />
  );
}

function AppShell() {
  const location = useLocation();
  const { open, setOpen } = useSidebarStore();
  const shouldReduceMotion = useReducedMotion();

  const showSidebar =
    location.pathname !== "/" && location.pathname !== "/auth/callback";

  if (!showSidebar) {
    return (
      <>
        <div className="min-h-screen bg-background">
          <AppRoutes />
        </div>
        <GlobalAuthModal />
      </>
    );
  }

  return (
    <SidebarProvider open={open} onOpenChange={setOpen}>
      <AnimatePresence mode="wait">
        {showSidebar && (
          <m.div
            key="sidebar"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="contents"
          >
            <AppSidebar />
          </m.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-none fixed inset-y-0 left-0 z-60 hidden md:block">
        <SidebarTrigger
          className="pointer-events-auto absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-10 rounded-full border border-border bg-background shadow-sm text-text-primary transition-[left] duration-300 ease-out hover:bg-surface-quiet active:scale-[0.98] focus-visible:bg-background"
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
            <SidebarTrigger className="size-10 rounded-full border border-border bg-background shadow-sm text-text-primary hover:bg-surface-quiet active:scale-[0.98] focus-visible:bg-background">
              <Menu className="size-4" />
            </SidebarTrigger>
          </div>

          <main className="flex-1 min-h-0 overflow-hidden bg-bg-primary transition-colors duration-200">
            <AppRoutes />
          </main>
        </div>
      </SidebarInset>
      <GlobalAuthModal />
    </SidebarProvider>
  );
}

export default function App() {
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
    <LazyMotion features={domAnimation}>
      <Router>
        <AuthInitializer />
        <AppShell />
      </Router>
    </LazyMotion>
  );
}
