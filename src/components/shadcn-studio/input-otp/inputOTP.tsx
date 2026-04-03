import { forwardRef } from "react";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { cn } from "@/core/lib/utils";

interface InputOTPOutlinedProps {
  value?: string;
  onChange?: (value: string) => void;
  maxLength?: number;
  label?: string;
  showLabel?: boolean;
  className?: string;
  id?: string;
}

const InputOTPOutlined = forwardRef<HTMLInputElement, InputOTPOutlinedProps>(
  (
    {
      value,
      onChange,
      maxLength = 6,
      label,
      showLabel = false,
      className,
      id,
      ...rest
    },
    _ref,
  ) => {
    return (
      <div className={cn("space-y-3", className)}>
        {showLabel && label && <Label htmlFor={id}>{label}</Label>}
        <InputOTP
          id={id}
          maxLength={maxLength}
          value={value}
          onChange={onChange}
          {...rest}
        >
          <InputOTPGroup className="gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border">
            {Array.from({ length: maxLength }).map((_, index) => (
              <InputOTPSlot key={index} index={index} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </div>
    );
  },
);

InputOTPOutlined.displayName = "InputOTPOutlined";

export default InputOTPOutlined;
