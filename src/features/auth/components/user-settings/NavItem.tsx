import React from "react";
import { m, useReducedMotion } from "motion/react";

const NavItem = ({
  icon: Icon,
  label,
  active = false,
  badge,
  avatar,
  onClick,
}: {
  icon?: React.ElementType;
  label: string;
  active?: boolean;
  badge?: string;
  avatar?: string;
  onClick?: () => void;
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.button
      type="button"
      onClick={onClick}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.15 }}
      className={`flex w-full items-center gap-3 rounded-md border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring/30 ${
        active
          ? "border-border bg-surface-muted text-foreground"
          : "border-transparent bg-transparent text-text-secondary hover:bg-surface-quiet hover:text-foreground"
      }`}
    >
      {avatar ? (
        <img
          src={avatar}
          alt={label}
          className="size-7 rounded-full border border-border object-cover"
        />
      ) : Icon ? (
        <Icon className="size-5 shrink-0" />
      ) : null}
      <span className="flex-1 text-left font-heading text-xl font-black uppercase tracking-[0.14em]">
        {label}
      </span>
      {badge && (
        <span className="rounded-md border border-border bg-surface-quiet px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase text-text-secondary">
          {badge}
        </span>
      )}
    </m.button>
  );
};

export default NavItem;
