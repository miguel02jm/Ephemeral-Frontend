// src/App.tsx
import Header from "./components/Header";
import { AuthInitializer } from "./components/AuthInitializer";
import "./App.css";
import { useAuthStore } from "./stores/authStore";

export default function App() {
  // ✅ Acceso directo al store de Zustand
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <div>
      <AuthInitializer />
      <Header />
      <main className="pt-20 p-6">
        {isAuthenticated && user ? (
          <h1 className="text-2xl font-bold">Welcome back, {user.username}!</h1>
        ) : (
          <h1 className="text-2xl font-bold">Welcome to Ephemeral</h1>
        )}
      </main>
    </div>
  );
}
