// src/App.tsx
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import { AuthInitializer } from "./components/AuthInitializer";
import { Sidebar, SidebarBody, SidebarLink } from "./components/Sidebar";
import { IconFlame, IconHome } from "@tabler/icons-react";
import "./App.css";
import UserProfile from "./pages/UserProfile";
import Settings from "./pages/Settings";
import MyEphers from "./pages/Ephers";
import Feed from "./pages/Feed";
import Suscription from "./pages/Suscription";

export default function App() {
  const sidebarLinks = [
    { label: "Feed", href: "/", icon: <IconFlame /> },
    { label: "My Ephers", href: "/myEphers", icon: <IconHome /> },
  ];

  return (
    <Router>
      <div className="flex min-h-screen w-full overflow-x-hidden">
        <AuthInitializer />

        {/* Sidebar */}
        <Sidebar>
          <SidebarBody>
            <div className="flex flex-col gap-2">
              {sidebarLinks.map((link) => (
                <SidebarLink key={link.href} link={link} />
              ))}
            </div>
          </SidebarBody>
        </Sidebar>

        {/* Contenido principal */}
        <div className="flex-1 flex flex-col w-full min-w-0">
          <Header />
          <main className="pt-16 md:pt-15 bg-bg-primary flex-1 w-full">
            <Routes>
              <Route path="/" element={<Feed />} />
              <Route path="/myEphers" element={<MyEphers />} />
              <Route path="/myProfile" element={<UserProfile />} />
              <Route path="/Suscription" element={<Suscription />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}
