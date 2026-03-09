import { RippleButton } from "@/components/ui/ripple-button";
import type { ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/core/lib/utils";

interface Props
  extends
    Omit<React.ComponentProps<typeof RippleButton>, "children">,
    VariantProps<typeof buttonVariants> {
  text?: string;
  icon?: ReactNode;
  children?: ReactNode;
}

export default function ButtonRippleEffect({
  text,
  icon,
  children,
  className,
  variant,
  size,
  ...rest
}: Props) {
  return (
    <RippleButton
      variant={variant}
      size={size}
      className={cn("flex justify-center items-center gap-2", className)}
      {...rest}
    >
      {icon}
      {text || children}
    </RippleButton>
  );
}
