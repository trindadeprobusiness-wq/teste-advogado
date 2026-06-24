import * as React from "react";
import { cn } from "@/lib/utils";

const GRADIENTS: [string, string][] = [
  ["#0E8C6A", "#0B1B33"],
  ["#22436F", "#0E8C6A"],
  ["#C8A24B", "#14294A"],
  ["#0B1B33", "#22436F"],
  ["#14294A", "#C8A24B"],
];

function pick(seed: string): [string, string] {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return GRADIENTS[Math.abs(h) % GRADIENTS.length];
}

const sizes = {
  sm: "h-8 w-8 text-[11px]",
  md: "h-10 w-10 text-xs",
  lg: "h-12 w-12 text-sm",
};

export function Avatar({
  initials,
  seed,
  size = "md",
  className,
}: {
  initials: string;
  seed?: string;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const [from, to] = pick(seed ?? initials);
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold text-white ring-2 ring-white/10 select-none",
        sizes[size],
        className,
      )}
      style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {initials}
    </span>
  );
}
