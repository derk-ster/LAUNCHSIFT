"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown, Bell } from "lucide-react";
import type { TokenSummary } from "@/lib/contracts/token";
import { Badge } from "@/components/ui/badge";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { ScoreDisplay } from "@/components/dashboard/score-display";
import { EmptyState } from "@/components/shared/empty-state";
import {
  formatAge,
  formatCurrency,
  formatPercent,
  shortenAddress,
} from "@/lib/utils/formatting";
import { cn } from "@/lib/utils/cn";

const columnHelper = createColumnHelper<TokenSummary>();

interface TokenTableProps {
  tokens: TokenSummary[];
  className?: string;
}

export function TokenTable({ tokens, className }: TokenTableProps) {
  const columns = useMemo(
    () => [
      columnHelper.accessor("name", {
        header: "Token",
        cell: (info) => {
          const row = info.row.original;
          return (
            <div className="min-w-[140px]">
              <Link
                href={`/dashboard/tokens/${encodeURIComponent(row.address)}`}
                className="font-medium text-text-primary hover:text-accent"
              >
                {row.name}
              </Link>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-text-muted">{row.symbol}</span>
                {row.hasAlert && <Bell className="h-3 w-3 text-accent" />}
              </div>
              <span className="font-mono text-[10px] text-text-muted">
                {shortenAddress(row.address)}
              </span>
            </div>
          );
        },
      }),
      columnHelper.accessor("ageMinutes", {
        header: "Age",
        cell: (info) => formatAge(info.getValue()),
      }),
      columnHelper.accessor("riskScore", {
        header: "Risk",
        cell: (info) => <ScoreDisplay score={info.getValue()} type="risk" size="sm" />,
      }),
      columnHelper.accessor("momentumScore", {
        header: "Momentum",
        cell: (info) => <ScoreDisplay score={info.getValue()} type="momentum" size="sm" />,
      }),
      columnHelper.accessor("confidence", {
        header: "Confidence",
        cell: (info) => <ScoreDisplay score={info.getValue()} type="confidence" size="sm" />,
      }),
      columnHelper.accessor("marketCap", {
        header: "MCap",
        cell: (info) => formatCurrency(info.getValue(), true),
      }),
      columnHelper.accessor("liquidity", {
        header: "Liquidity",
        cell: (info) => formatCurrency(info.getValue(), true),
      }),
      columnHelper.accessor("topHolderPercent", {
        header: "Top holder",
        cell: (info) => formatPercent(info.getValue()),
      }),
      columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => <Badge variant="outline">{info.getValue()}</Badge>,
      }),
    ],
    []
  );

  const table = useReactTable({
    data: tokens,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!tokens.length) {
    return (
      <EmptyState
        title="No tokens match filters"
        description="Adjust your search or filter criteria to see observed tokens."
      />
    );
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center gap-2">
        <ArrowUpDown className="h-4 w-4 text-text-muted" />
        <span className="text-sm text-text-muted">{tokens.length} tokens</span>
        <DemoBadge size="sm" />
      </div>

      <div className="overflow-x-auto rounded-[var(--radius-md)] border border-border">
        <table className="w-full min-w-[800px] text-sm">
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id} className="border-b border-border bg-surface-elevated">
                {hg.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-muted"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-border/50 transition-colors hover:bg-surface-elevated/50"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3 align-middle">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
