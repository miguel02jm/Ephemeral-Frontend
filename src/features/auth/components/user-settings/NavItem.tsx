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
        ? "border-[#E8E8C6]/35 bg-[#E8E8C6]/10 text-[#E8E8C6]"
        : "border-[#E8E8C6]/15 bg-[#252525]/70 text-[#E8E8C6]/80 hover:bg-[#E8E8C6]/8 hover:text-[#E8E8C6]"
    }`}
  >
    {avatar ? (
      <img
        src={avatar}
        alt="User"
        className="size-7 rounded-full border border-[#E8E8C6]/35 object-cover"
      />
    ) : Icon ? (
      <Icon className="h-5 w-5 shrink-0" />
    ) : null}
    <span className="flex-1 text-left font-heading text-sm font-black uppercase tracking-[0.14em]">
      {label}
    </span>
    {badge && (
      <span className="rounded-none border border-[#E8E8C6]/40 bg-[#E8E8C6]/10 px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase text-[#E8E8C6]">
        {badge}
      </span>
    )}
  </button>
);

export default NavItem;
