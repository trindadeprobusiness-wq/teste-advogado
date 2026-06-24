"use client";

import * as React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "./card";
import { CountUp } from "./count-up";

const accents = {
  emerald: "bg-emerald-soft text-emerald-600",
  gold: "bg-gold-soft text-gold-600",
  navy: "bg-navy/10 text-navy dark:bg-white/10 dark:text-white",
  info: "bg-info/10 text-info",
};

function Sparkline({ data, color }: { data: number[]; color: string }) {
  if (!data.length) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 30 - ((d - min) / range) * 28 - 1;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg
      viewBox="0 0 100 32"
      preserveAspectRatio="none"
      className="h-9 w-full"
    >
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function StatCard({
  label,
  value,
  prefix,
  suffix,
  delta,
  spark,
  icon,
  accent = "emerald",
  decimals = 0,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta?: number;
  spark?: number[];
  icon: React.ReactNode;
  accent?: keyof typeof accents;
  decimals?: number;
}) {
  const sparkColor =
    accent === "gold"
      ? "var(--color-gold)"
      : accent === "info"
        ? "var(--color-info)"
        : "var(--color-emerald)";

  return (
    <Card className="p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-xl",
            accents[accent],
          )}
        >
          {icon}
        </span>
        {typeof delta === "number" && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 text-xs font-medium",
              delta >= 0 ? "text-emerald-600" : "text-danger",
            )}
          >
            {delta >= 0 ? (
              <ArrowUpRight className="h-3.5 w-3.5" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" />
            )}
            {Math.abs(delta)}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <div className="font-serif text-3xl font-semibold tracking-tight">
          <CountUp
            value={value}
            prefix={prefix}
            suffix={suffix}
            decimals={decimals}
          />
        </div>
        <p className="mt-1 text-sm text-muted">{label}</p>
      </div>
      {spark && (
        <div className="mt-3">
          <Sparkline data={spark} color={sparkColor} />
        </div>
      )}
    </Card>
  );
}
