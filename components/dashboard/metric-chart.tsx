"use client";

import dynamic from "next/dynamic";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";

const ChartInner = dynamic(() => import("./metric-chart-inner"), {
  ssr: false,
  loading: () => <LoadingSkeleton variant="chart" />,
});

export interface MetricChartPoint {
  time: string;
  value: number;
}

interface MetricChartProps {
  data: MetricChartPoint[];
  label: string;
  type?: "area" | "line";
  color?: string;
  valueFormat?: "currency" | "score" | "number";
  className?: string;
}

export function MetricChart(props: MetricChartProps) {
  return <ChartInner {...props} />;
}
