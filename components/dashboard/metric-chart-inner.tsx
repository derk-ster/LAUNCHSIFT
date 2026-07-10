"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency } from "@/lib/utils/formatting";
import { SparseContent } from "@/components/shared/sparse-content";
import type { MetricChartPoint } from "./metric-chart";

interface MetricChartInnerProps {
  data: MetricChartPoint[];
  label: string;
  type?: "area" | "line";
  color?: string;
  valueFormat?: "currency" | "score" | "number";
  className?: string;
}

function makeFormatter(mode: "currency" | "score" | "number") {
  return (v: number) => {
    if (mode === "score" || mode === "number") return String(Math.round(v));
    return formatCurrency(v, true);
  };
}

export default function MetricChartInner({
  data,
  label,
  type = "area",
  color = "var(--accent)",
  valueFormat = "currency",
  className,
}: MetricChartInnerProps) {
  const formatValue = makeFormatter(valueFormat);
  const Chart = type === "area" ? AreaChart : LineChart;

  if (!data.length) {
    return (
      <SparseContent
        emptyMessage="Not enough data to render this chart yet."
        minHeight="min-h-[200px]"
        className={className}
      />
    );
  }

  return (
    <div className={className}>
      <p className="sr-only">
        {label} chart showing {data.length} data points. Latest value: {formatValue(data.at(-1)?.value ?? 0)}.
      </p>
      <ResponsiveContainer width="100%" height={200}>
        <Chart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`gradient-${label}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(244,240,232,0.06)" />
          <XAxis
            dataKey="time"
            tick={{ fill: "var(--text-muted)", fontSize: 10 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fill: "var(--text-muted)", fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => formatValue(v)}
            width={48}
          />
          <Tooltip
            contentStyle={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)",
              fontSize: 12,
            }}
            labelStyle={{ color: "var(--text-muted)" }}
            formatter={(value) => [formatValue(Number(value)), label]}
          />
          {type === "area" ? (
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              fill={`url(#gradient-${label})`}
              strokeWidth={2}
            />
          ) : (
            <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} dot={false} />
          )}
        </Chart>
      </ResponsiveContainer>
    </div>
  );
}
