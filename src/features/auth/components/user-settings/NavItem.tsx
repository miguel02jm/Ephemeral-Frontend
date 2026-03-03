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
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-colors ${
      active ? "bg-background text-foreground" : "bg-card text-card-foreground"
    }`}
  >
    {avatar ? (
      <img
        src={avatar}
        alt="User"
        className="w-6 h-6 rounded-full object-cover"
      />
    ) : Icon ? (
      <Icon className="w-5 h-5 flex-shrink-0" />
    ) : null}
    <span className="flex-1 text-left font-medium text-sm">{label}</span>
    {badge && (
      <span className="text-[10px] font-bold uppercase tracking-wider bg-white text-card-foreground px-2 py-0.5 rounded-full">
        {badge}
      </span>
    )}
  </button>
);

export default NavItem;
