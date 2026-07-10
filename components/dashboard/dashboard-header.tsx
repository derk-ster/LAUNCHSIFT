"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, LogOut, Radar } from "lucide-react";
import type { ScannerStatus } from "@/lib/contracts/api";
import { getScannerStatus } from "@/lib/mock/token-service";
import { formatRelativeTime } from "@/lib/utils/formatting";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDashboardStore } from "@/store/dashboard-store";
import { cn } from "@/lib/utils/cn";

interface DashboardHeaderProps {
  title: string;
  description?: string;
}

export function DashboardHeader({ title, description }: DashboardHeaderProps) {
  const [status, setStatus] = useState<ScannerStatus | null>(null);
  const { sidebarCollapsed } = useDashboardStore();

  useEffect(() => {
    getScannerStatus().then(setStatus);
  }, []);

  const statusVariant =
    status?.status === "scanning"
      ? "positive"
      : status?.status === "paused"
        ? "warning"
        : "default";

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{title}</h1>
              <DemoBadge size="sm" />
            </div>
            {description && <p className="mt-1 text-sm text-text-muted">{description}</p>}
          </div>

          <div className="flex items-center gap-2">
            {status && (
              <div className="hidden items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 sm:flex">
                <Radar className="h-3.5 w-3.5 text-accent" />
                <span className="text-xs text-text-muted">Scanner</span>
                <Badge variant={statusVariant} className="text-[10px]">
                  {status.status}
                </Badge>
                <span className="text-[10px] text-text-muted">
                  {status.tokensObserved} observing · {formatRelativeTime(status.lastUpdate)}
                </span>
              </div>
            )}
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Exit</span>
              </Link>
            </Button>
          </div>
        </div>

        {status && (
          <div className={cn("flex items-center gap-2 sm:hidden", sidebarCollapsed && "")}>
            <Activity className="h-3.5 w-3.5 text-accent" />
            <span className="text-xs text-text-muted">
              {status.status} · {status.tokensObserved} tokens · {formatRelativeTime(status.lastUpdate)}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
