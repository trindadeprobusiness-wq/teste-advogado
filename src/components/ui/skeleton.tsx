import { cn } from "@/lib/utils";

export function Skeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={cn("lx-shimmer rounded-lg bg-border/50", className)}
    />
  );
}
