"use client";

import { useMemo } from "react";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import type { TrackedWallet } from "@/lib/contracts/wallet";
import { Badge } from "@/components/ui/badge";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { EmptyState } from "@/components/shared/empty-state";
import {
  formatPercent,
  formatRelativeTime,
  shortenAddress,
} from "@/lib/utils/formatting";
import { getWalletStatusLabel, getWalletStatusVariant } from "@/lib/utils/wallet-status";
import { Wallet } from "lucide-react";

const columnHelper = createColumnHelper<TrackedWallet>();

interface WalletsTableProps {
  wallets: TrackedWallet[];
}

export function WalletsTable({ wallets }: WalletsTableProps) {
  const columns = useMemo(
    () => [
      columnHelper.accessor("label", {
        header: "Wallet",
        cell: (info) => {
          const row = info.row.original;
          return (
            <div>
              <p className="font-medium">{row.label}</p>
              <p className="font-mono text-[10px] text-text-muted">
                {shortenAddress(row.address)}
              </p>
            </div>
          );
        },
      }),
      columnHelper.accessor("trackingStatus", {
        header: "Status",
        cell: (info) => (
          <Badge variant={getWalletStatusVariant(info.getValue())}>
            {getWalletStatusLabel(info.getValue())}
          </Badge>
        ),
      }),
      columnHelper.accessor("observedLaunches", {
        header: "Launches",
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor("confidence", {
        header: "Confidence",
        cell: (info) => `${info.getValue()}%`,
      }),
      columnHelper.accessor("earlyEntryScore", {
        header: "Early entry",
        cell: (info) => info.getValue() ?? "—",
      }),
      columnHelper.accessor("winRatePlaceholder", {
        header: "Win rate",
        cell: (info) => {
          const v = info.getValue();
          return v != null ? formatPercent(v, 0) : "—";
        },
      }),
      columnHelper.accessor("lastActivityAt", {
        header: "Last activity",
        cell: (info) => {
          const v = info.getValue();
          return v ? formatRelativeTime(v) : "—";
        },
      }),
      columnHelper.accessor("isPaused", {
        header: "Paused",
        cell: (info) => (info.getValue() ? "Yes" : "No"),
      }),
    ],
    []
  );

  const table = useReactTable({
    data: wallets,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!wallets.length) {
    return (
      <EmptyState
        icon={Wallet}
        title="No tracked wallets"
        description="Import candidate wallets to begin building observation history."
      />
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-sm text-text-muted">{wallets.length} wallets</span>
        <DemoBadge size="sm" />
      </div>

      <div className="overflow-x-auto rounded-[var(--radius-md)] border border-border">
        <table className="w-full min-w-[700px] text-sm">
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
