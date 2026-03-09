import { forwardRef } from "react";
import type { ReactNode } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/core/lib/utils";

interface InputStartIconProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  label?: string;
  showLabel?: boolean;
}

const InputStartIcon = forwardRef<HTMLInputElement, InputStartIconProps>(
  ({ icon, label, showLabel = false, className, ...rest }, ref) => {
    return (
      <div className="w-full">
        {showLabel && label && (
          <label className="text-sm font-medium text-text-primary">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground peer-focus:text-text-primary">
              {icon}
            </div>
          )}
          <Input
            ref={ref}
            className={cn("peer", icon && "pl-9", className)}
            {...rest}
          />
        </div>
      </div>
    );
  },
);

InputStartIcon.displayName = "InputStartIcon";

export default InputStartIcon;
