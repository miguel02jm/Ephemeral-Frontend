import { cn } from "../lib/utils";
import React, { useState, createContext, useContext } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { IconMenu2, IconX, IconChevronRight } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";

interface Links {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface SidebarContextProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  animate: boolean;
}

const SidebarContext = createContext<SidebarContextProps | undefined>(
  undefined
);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
};

export const SidebarProvider = ({
  children,
  open: openProp,
  setOpen: setOpenProp,
  animate = true,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}) => {
  const [openState, setOpenState] = useState(false);

  const open = openProp !== undefined ? openProp : openState;
  const setOpen = setOpenProp !== undefined ? setOpenProp : setOpenState;

  return (
    <SidebarContext.Provider value={{ open, setOpen, animate: animate }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const Sidebar = ({
  children,
  open,
  setOpen,
  animate,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}) => {
  return (
    <SidebarProvider open={open} setOpen={setOpen} animate={animate}>
      {children}
    </SidebarProvider>
  );
};

export const SidebarBody = (props: React.ComponentProps<typeof motion.div>) => {
  return (
    <>
      <DesktopSidebar {...props} />
      <MobileSidebar {...(props as React.ComponentProps<"div">)} />
    </>
  );
};

export const DesktopSidebar = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof motion.div>) => {
  const { open, setOpen, animate } = useSidebar();

  return (
    <>
      <motion.div
        className={cn(
          "fixed top-16 bottom-0 left-0 px-4 py-6 hidden md:flex md:flex-col bg-bg-secondary z-30 overflow-hidden",
          className
        )}
        initial={false}
        animate={{
          width: animate ? (open ? "300px" : "60px") : "300px",
        }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        {...props}
      >
        {!open && (
          <div className="flex items-center justify-center h-full">
            <IconChevronRight
              className="text-text-primary animate-pulse"
              size={32}
            />
          </div>
        )}

        {open && (
          <>
            <div className="flex justify-between items-center px-4 mb-5">
              <h2 className="text-3xl font-bold text-text-primary font-secondary">
                MENU
              </h2>
            </div>
            <motion.div className="flex-1">{children}</motion.div>
          </>
        )}
      </motion.div>
    </>
  );
};

export const MobileSidebar = ({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) => {
  const { open, setOpen } = useSidebar();
  return (
    <>
      <div
        className={cn(
          "py-2 flex flex-row md:hidden items-center justify-center bg-bg-secondary w-full fixed bottom-0 z-40"
        )}
        {...props}
      >
        <button onClick={() => setOpen(!open)} className="cursor-pointer">
          <IconMenu2 className="text-text-primary" size={32} />
        </button>
        <AnimatePresence>
          {open && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/50 z-[90]"
                onClick={() => setOpen(false)}
              />
              <motion.div
                initial={{ x: "-100%", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "-100%", opacity: 0 }}
                transition={{
                  duration: 0.3,
                  ease: "easeInOut",
                }}
                className={cn(
                  "fixed h-full w-[280px] max-w-[80vw] left-0 top-0 bg-bg-secondary pt-16 z-[100] flex flex-col",
                  className
                )}
              >
                <div className="flex justify-between items-center px-4 mb-5">
                  <h2 className="text-3xl font-bold text-text-primary font-secondary">
                    MENU
                  </h2>
                  <button
                    className="text-text-primary cursor-pointer"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                  >
                    <IconX size={32} />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto">{children}</div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export const SidebarLink = ({
  link,
  className,
  ...props
}: {
  link: Links;
  className?: string;
}) => {
  const { t } = useTranslation();

  const { open, animate, setOpen } = useSidebar();

  const handleClick = () => {
    setOpen(false);
  };

  return (
    <Link
      to={link.href}
      onClick={handleClick}
      className={cn(
        "flex items-center justify-start gap-3 group/sidebar py-3 px-3 text-text-primary hover:text-text-secondary hover:bg-primary transition-colors",
        className
      )}
      {...props}
    >
      <span className="shrink-0">{link.icon}</span>

      <motion.span
        animate={{
          display: animate ? (open ? "inline-block" : "none") : "inline-block",
          opacity: animate ? (open ? 1 : 0) : 1,
        }}
        className="group-hover/sidebar:translate-x-1 transition duration-150 whitespace-pre inline-block !p-0 !m-0 text-sm md:text-base"
      >
        {t(link.label)}
      </motion.span>
    </Link>
  );
};
