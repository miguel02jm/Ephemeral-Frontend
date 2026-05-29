import { Switch as SwitchPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

type RetroSwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root>;

export function RetroSwitch({ className, ...props }: RetroSwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="retro-switch"
      className={cn(
        "group/retro-switch relative inline-flex h-8 w-16 shrink-0 items-center rounded-md border border-border bg-surface-muted p-1 shadow-retro-soft transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=checked]:border-brand-dark data-[state=checked]:bg-brand-dark data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="retro-switch-thumb"
        className="pointer-events-none block h-6 w-6 rounded-sm bg-surface-page shadow-retro-soft transition-transform group-data-[state=unchecked]/retro-switch:translate-x-0 group-data-[state=checked]/retro-switch:translate-x-8"
      />
    </SwitchPrimitive.Root>
  );
}
