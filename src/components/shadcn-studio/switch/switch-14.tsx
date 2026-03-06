"use client";

import { Switch } from "@/components/ui/switch";

interface SwitchSquareProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  labelOn?: string;
  labelOff?: string;
  "aria-label"?: string;
}

const SwitchSquare = ({
  checked,
  onCheckedChange,
  labelOn = "Yes",
  labelOff = "No",
  "aria-label": ariaLabel,
}: SwitchSquareProps) => {
  return (
    <div className="relative inline-grid h-8 grid-cols-[1fr_1fr] items-center text-sm font-medium">
      <Switch
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="peer data-[state=unchecked]:bg-input/50 absolute inset-0 rounded-md data-[size=default]:h-[inherit] data-[size=default]:w-auto [&_span]:z-10 [&_span]:rounded-sm [&_span]:transition-transform [&_span]:duration-300 [&_span]:ease-[cubic-bezier(0.16,1,0.3,1)] [&_span]:group-data-[size=default]/switch:h-full [&_span]:group-data-[size=default]/switch:w-1/2 [&_span]:data-[state=checked]:translate-x-8.75 [&_span]:data-[state=checked]:rtl:-translate-x-8.75"
        aria-label={ariaLabel}
      />
      <span className="pointer-events-none relative ml-0.5 flex items-center justify-center px-2 text-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] peer-data-[state=checked]:invisible peer-data-[state=unchecked]:translate-x-full peer-data-[state=unchecked]:rtl:-translate-x-full">
        <span className="text-[10px] font-medium uppercase">{labelOff}</span>
      </span>
      <span className="peer-data-[state=checked]:text-background pointer-events-none relative mr-0.5 flex items-center justify-center px-2 text-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] peer-data-[state=checked]:-translate-x-full peer-data-[state=unchecked]:invisible peer-data-[state=checked]:rtl:translate-x-full">
        <span className="text-[10px] font-medium uppercase">{labelOn}</span>
      </span>
    </div>
  );
};

export default SwitchSquare;
