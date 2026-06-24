"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { activitySeries } from "@/lib/mock";

export function ActivityChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={activitySeries}
          margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
        >
          <defs>
            <linearGradient id="gAulas" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0E8C6A" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#0E8C6A" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gMateriais" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C8A24B" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#C8A24B" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            vertical={false}
          />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: "var(--muted)" }}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--muted)" }}
            tickLine={false}
            axisLine={false}
            width={32}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid var(--border)",
              background: "var(--surface)",
              fontSize: 12,
              boxShadow: "0 8px 30px rgba(0,0,0,.12)",
            }}
            labelStyle={{ color: "var(--foreground)", fontWeight: 600 }}
          />
          <Area
            type="monotone"
            dataKey="aulas"
            name="Aulas"
            stroke="#0E8C6A"
            strokeWidth={2.5}
            fill="url(#gAulas)"
          />
          <Area
            type="monotone"
            dataKey="materiais"
            name="Materiais"
            stroke="#C8A24B"
            strokeWidth={2.5}
            fill="url(#gMateriais)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
