import React from "react";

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
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex w-full items-center gap-3 rounded-none border px-4 py-3 transition-colors ${
      active
        ? "border-retro-ink/35 bg-retro-ink/10 text-retro-ink"
        : "border-retro-ink/15 bg-retro-canvas/70 text-retro-ink/80 hover:bg-retro-ink/8 hover:text-retro-ink"
    }`}
  >
    {avatar ? (
      <img
        src={avatar}
        alt="User"
        className="size-7 rounded-full border border-retro-ink/35 object-cover"
      />
    ) : Icon ? (
      <Icon className="h-5 w-5 shrink-0" />
    ) : null}
    <span className="flex-1 text-left font-heading text-sm font-black uppercase tracking-[0.14em]">
      {label}
    </span>
    {badge && (
      <span className="rounded-none border border-retro-ink/40 bg-retro-ink/10 px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase text-retro-ink">
        {badge}
      </span>
    )}
  </button>
);

export default NavItem;
