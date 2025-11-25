"use client";

import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

interface CheckboxBadgeProps {
  items: Array<{ id: number | string; label: string; icon?: React.ReactNode }>;
  selected: (number | string)[];
  onSelectionChange: (selected: (number | string)[]) => void;
  disabled?: boolean;
}

export default function CheckboxBadge({
  items,
  selected,
  onSelectionChange,
  disabled = false,
}: CheckboxBadgeProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((item) => (
        <Badge
          key={item.id}
          variant="secondary"
          className="relative gap-2 rounded-sm px-3 py-1.5"
        >
          <Checkbox
            id={`checkbox-${item.id}`}
            checked={selected.includes(item.id)}
            onCheckedChange={(checked) =>
              onSelectionChange(
                checked
                  ? [...selected, item.id]
                  : selected.filter((id) => id !== item.id)
              )
            }
            disabled={disabled}
            className="data-[state=unchecked]:hidden"
          />
          <label
            htmlFor={`checkbox-${item.id}`}
            className={`cursor-pointer select-none after:absolute after:inset-0 flex items-center gap-1.5 ${
              disabled ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {item.icon && item.icon}
            {item.label}
          </label>
        </Badge>
      ))}
    </div>
  );
}
