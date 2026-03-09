import { Button } from "@/components/ui/button";
import { cn } from "@/core/lib/utils";
import type { ComponentType } from "react";

interface IconButtonSoftProps extends React.ComponentProps<typeof Button> {
  icon: ComponentType<any>;
  srText: string;
  colorClasses?: string;
}

export default function IconButtonSoft({
  icon: Icon,
  srText,
  colorClasses = "bg-green-600/10 text-green-600 hover:bg-green-600/20 focus-visible:ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:hover:bg-green-400/20 dark:focus-visible:ring-green-400/40",
  className,
  ...props
}: IconButtonSoftProps) {
  return (
    <Button size="icon" className={cn(colorClasses, className)} {...props}>
      <Icon />
      <span className="sr-only">{srText}</span>
    </Button>
  );
}
