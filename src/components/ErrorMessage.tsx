import { cn } from "@/core/lib/utils";

export default function ErrorMessage({
  message,
  className,
}: {
  message?: string;
  className?: string;
}) {
  if (!message) return null;

  return (
    <div
      className={cn(
        "rounded-none border border-destructive/40 bg-destructive/10 px-3 py-2 font-mono text-[11px] tracking-[0.08em] text-destructive uppercase",
        className,
      )}
    >
      {message}
    </div>
  );
}
