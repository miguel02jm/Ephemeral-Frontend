import { RippleButton as RippleButtonBase, type RippleButtonProps } from "@/components/ui/ripple-button";
import { cn } from "@/core/lib/utils";
import type { ReactNode } from "react";

interface Props extends Omit<RippleButtonProps, "children"> {
  text?: string;
  icon?: ReactNode;
  children?: ReactNode;
}

export default function RippleEffectButton({
  text,
  icon,
  children,
  className,
  ...rest
}: Props) {
  return (
    <RippleButtonBase
      className={cn("flex justify-center items-center gap-2", className)}
      {...rest}
    >
      {icon}
      {text || children}
    </RippleButtonBase>
  );
}