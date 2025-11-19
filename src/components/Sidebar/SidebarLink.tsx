import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { cn } from "../../lib/utils";
import { useSidebar } from "./Sidebar";

// --- SIDEBAR LINK ---
export const SidebarLink = ({
  link,
  className,
  ...props
}: {
  link: {
    label: string;
    href: string;
    icon: React.ReactNode;
  };
  className?: string;
}) => {
  const { t } = useTranslation();
  const { open } = useSidebar();
  const location = useLocation();

  const isActive = location.pathname === link.href;

  return (
    <Link
      to={link.href}
      className={cn(
        "flex items-center gap-4 py-4 px-6 w-full transition-colors mb-2 ml-4",
        isActive
          ? "bg-bg-primary text-text-primary font-bold rounded-l-full mr-0"
          : "text-text-secondary hover:text-text-primary",
        className
      )}
      {...props}
    >
      <span className={isActive ? "text-primary" : "text-text-secondary"}>
        {link.icon}
      </span>

      {open && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="text-sm"
        >
          {t(link.label)}
        </motion.span>
      )}
    </Link>
  );
};
