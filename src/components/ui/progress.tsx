"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  className,
  barClassName,
}: {
  value: number;
  className?: string;
  barClassName?: string;
}) {
  const [w, setW] = React.useState(0);
  React.useEffect(() => {
    const t = setTimeout(() => setW(value), 120);
    return () => clearTimeout(t);
  }, [value]);
  return (
    <div
      className={cn(
        "h-1.5 w-full overflow-hidden rounded-full bg-border/70",
        className,
      )}
    >
      <div
        className={cn(
          "h-full rounded-full bg-emerald transition-[width] duration-1000 ease-out",
          barClassName,
        )}
        style={{ width: `${w}%` }}
      />
    </div>
  );
}

export function ProgressRing({
  value,
  size = 132,
  stroke = 10,
  label,
  sublabel,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: React.ReactNode;
  sublabel?: React.ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const [offset, setOffset] = React.useState(c);
  React.useEffect(() => {
    const t = setTimeout(() => setOffset(c - (value / 100) * c), 150);
    return () => clearTimeout(t);
  }, [value, c]);

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--border)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--color-emerald)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(.2,.7,.2,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {label && (
          <span className="font-serif text-2xl font-semibold">{label}</span>
        )}
        {sublabel && (
          <span className="text-[11px] text-muted">{sublabel}</span>
        )}
      </div>
    </div>
  );
}
