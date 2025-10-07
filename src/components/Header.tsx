import AuthModal from "./modals/authmodal/AuthModal";
import logo from "../assets/images/EphemeralLogo.png";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full flex justify-between items-center px-6 py-4 bg-bg-primary">
      <div className="flex items-center gap-4">
        <img src={logo} alt="Logo" className="h-12" />
        <p className="text-2xl text-text-primary font-bold">EPHEMERAL</p>
      </div>

      <div>
        <AuthModal />
      </div>
    </header>
  );
}
