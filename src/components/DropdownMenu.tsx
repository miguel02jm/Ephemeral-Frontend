import { useEffect, useRef } from "react";
import { m } from "motion/react";
import { Link } from "react-router-dom";

import { cn } from "../core/lib/utils";

interface HoveredLinkProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  className?: string;
}

export const MenuItem = ({
  setActive,
  active,
  itemKey,
  trigger,
  children,
}: {
  setActive: (item: string | null) => void;
  active: string | null;
  itemKey: string;
  trigger: React.ReactNode;
  children?: React.ReactNode;
}) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const isActive = active === itemKey;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActive(isActive ? null : itemKey);
  };

  useEffect(() => {
    const handleClickOutside = (event: Event) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActive(null);
      }
    };

    if (isActive) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside, { passive: true } as AddEventListenerOptions);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        document.removeEventListener("touchstart", handleClickOutside, { passive: true } as AddEventListenerOptions);
      };
    }
  }, [isActive, setActive]);

  return (
    <div
      ref={menuRef}
      className="relative"
      onMouseEnter={() => window.innerWidth >= 768 && setActive(itemKey)}
      onMouseLeave={() => window.innerWidth >= 768 && setActive(null)}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick(e as unknown as React.MouseEvent);
          }
        }}
        className="cursor-pointer"
      >
        {trigger}
      </div>

      {isActive && (
        <m.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="absolute right-0 top-full z-[100] min-w-[180px] pt-2"
        >
          <div className="overflow-hidden rounded-md border border-border bg-surface-panel shadow-floating">
            <div className="py-2">{children}</div>
          </div>
        </m.div>
      )}
    </div>
  );
};

export const HoveredLink = ({
  children,
  to,
  onClick,
  className,
}: HoveredLinkProps) => {
  const baseClasses =
    "cursor-pointer px-4 py-2.5 text-foreground transition-all duration-150 hover:text-brand-orange";

  if (to) {
    return (
      <Link to={to} className={cn(baseClasses, className)} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      className={cn(baseClasses, className)}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      {children}
    </div>
  );
};
