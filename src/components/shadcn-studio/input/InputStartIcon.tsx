import { forwardRef } from "react";
import type { ReactNode } from "react";

import { Input } from "@/components/ui/input2";
import { cn } from "@/lib/utils";

interface InputStartIconProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  label?: string;
  showLabel?: boolean;
}

const InputStartIcon = forwardRef<HTMLInputElement, InputStartIconProps>(
  ({ icon, label, showLabel = false, className, ...rest }, ref) => {
    return (
      <div className="w-full space-y-2">
        {showLabel && label && (
          <label className="text-sm font-medium text-text-primary">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="text-muted-foreground pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3 peer-disabled:opacity-50">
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
  }
);

InputStartIcon.displayName = "InputStartIcon";

export default InputStartIcon;
