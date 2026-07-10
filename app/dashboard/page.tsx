import { Suspense } from "react";
import { Activity, Bell, Coins, Radar } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { TokenTable } from "@/components/dashboard/token-table";
import { AlertCard } from "@/components/dashboard/alert-card";
import { MetricChart } from "@/components/dashboard/metric-chart";
import { FilterBar } from "@/components/dashboard/filter-bar";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SparseContent } from "@/components/shared/sparse-content";
import {
  getTokenFeed,
  getScannerStatus,
  parseTokenFeedFilters,
} from "@/lib/mock/token-service";
import { getAlerts } from "@/lib/mock/alert-service";
import { formatRelativeTime } from "@/lib/utils/formatting";

interface DashboardPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function OverviewContent({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const filters = parseTokenFeedFilters(searchParams);
  const [status, tokens, alerts] = await Promise.all([
    getScannerStatus(),
    getTokenFeed(filters),
    getAlerts(),
  ]);

  const previewTokens = tokens.slice(0, 5);
  const recentAlerts = alerts.slice(0, 3);

  const avgRisk = tokens.length
    ? Math.round(tokens.reduce((s, t) => s + t.riskScore, 0) / tokens.length)
    : 0;
  const avgMomentum = tokens.length
    ? Math.round(tokens.reduce((s, t) => s + t.momentumScore, 0) / tokens.length)
    : 0;
  const alertCount = tokens.filter((t) => t.hasAlert).length;

  const scoreTrend = tokens.slice(0, 6).map((t) => ({
    time: `${t.symbol}`,
    value: t.momentumScore,
  }));

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-text-muted">Scanner</CardTitle>
            <Radar className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-bold capitalize">{status.status}</span>
              <Badge variant={status.mode === "demo" ? "accent" : "positive"}>{status.mode}</Badge>
            </div>
            <p className="mt-1 text-xs text-text-muted">
              {status.tokensObserved} observing · {formatRelativeTime(status.lastUpdate)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-text-muted">Tokens Tracked</CardTitle>
            <Coins className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-bold">{tokens.length}</p>
            <p className="mt-1 text-xs text-text-muted">In current feed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-text-muted">Active Alerts</CardTitle>
            <Bell className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-bold">{alertCount}</p>
            <p className="mt-1 text-xs text-text-muted">{alerts.length} total in timeline</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-text-muted">Avg Scores</CardTitle>
            <Activity className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-bold">
              R{avgRisk} / M{avgMomentum}
            </p>
            <p className="mt-1 text-xs text-text-muted">Risk / Momentum across feed</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        <Card className="flex h-full flex-col">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Momentum Snapshot</CardTitle>
              <DemoBadge size="sm" />
            </div>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-center">
            <MetricChart
              data={scoreTrend}
              label="Momentum"
              type="area"
              valueFormat="score"
            />
          </CardContent>
        </Card>

        <Card className="flex h-full flex-col">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Alerts</CardTitle>
              <DemoBadge size="sm" />
            </div>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col">
            <SparseContent
              isEmpty={!recentAlerts.length}
              emptyMessage="No alerts yet. Alerts appear when tokens meet your configured thresholds."
              minHeight="min-h-[280px]"
              className="w-full"
            >
              <div className="space-y-4">
                {recentAlerts.map((alert) => (
                  <AlertCard key={alert.id} alert={alert} />
                ))}
              </div>
            </SparseContent>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-base">Token Feed</CardTitle>
            <DemoBadge size="sm" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <FilterBar />
          <TokenTable tokens={previewTokens.length ? previewTokens : tokens} />
        </CardContent>
      </Card>
    </>
  );
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams;

  return (
    <>
      <DashboardHeader
        title="Overview"
        description="Real-time token observation and research signals — demo data only"
      />
      <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
        <Suspense fallback={<LoadingSkeleton variant="page" />}>
          <OverviewContent searchParams={params} />
        </Suspense>
      </main>
    </>
  );
}
