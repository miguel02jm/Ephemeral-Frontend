import { Button } from "@/components/ui/button2";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button2";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface Props
  extends React.ComponentProps<typeof Button>,
    VariantProps<typeof buttonVariants> {
  text?: string;
  children?: ReactNode;
}

export default function ButtonRingHover({
  text,
  children,
  className,
  variant,
  size,
  ...rest
}: Props) {
  return (
    <Button
      variant={variant}
      size={size}
      className={cn(
        "ring-offset-background hover:ring-primary/90 transition-all duration-300 hover:ring-2 hover:ring-offset-2",
        className
      )}
      {...rest}
    >
      {text || children}
    </Button>
  );
}
