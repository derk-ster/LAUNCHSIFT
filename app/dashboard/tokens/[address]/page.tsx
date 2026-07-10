import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, AlertTriangle, CheckCircle2 } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { ScoreDisplay } from "@/components/dashboard/score-display";
import { ScoreBreakdown } from "@/components/dashboard/score-breakdown";
import { MetricChart } from "@/components/dashboard/metric-chart";
import { SocialSummaryCard } from "@/components/dashboard/social-summary-card";
import { FindingsCard } from "@/components/dashboard/findings-card";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { SparseContent } from "@/components/shared/sparse-content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getTokenDetails } from "@/lib/mock/token-service";
import {
  formatAge,
  formatCurrency,
  formatPercent,
  formatRelativeTime,
  shortenAddress,
} from "@/lib/utils/formatting";

interface TokenDetailPageProps {
  params: Promise<{ address: string }>;
}

export default async function TokenDetailPage({ params }: TokenDetailPageProps) {
  const { address } = await params;
  const decoded = decodeURIComponent(address);
  const token = await getTokenDetails(decoded);

  if (!token) notFound();

  const scoreChartData = token.scoreHistory.map((p) => ({
    time: new Date(p.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    value: p.momentumScore,
  }));

  const liquidityChartData = token.liquidityHistory.map((p) => ({
    time: new Date(p.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    value: p.value,
  }));

  return (
    <>
      <DashboardHeader
        title={token.name}
        description={`${token.symbol} · ${formatAge(token.ageMinutes)} old · Research observation`}
      />
      <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" />
              Back to feed
            </Link>
          </Button>
          <DemoBadge />
          <Badge variant="outline">{token.status}</Badge>
          {token.hasAlert && <Badge variant="accent">Has alert</Badge>}
          <span className="font-mono text-xs text-text-muted">{shortenAddress(token.address, 6)}</span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <ScoreDisplay score={token.riskScore} type="risk" size="lg" showLabel />
          <ScoreDisplay score={token.momentumScore} type="momentum" size="lg" showLabel />
          <ScoreDisplay score={token.confidence} type="confidence" size="lg" showLabel />
          <ScoreBreakdown
            risk={token.risk}
            momentum={token.momentum}
            confidence={token.dataConfidence}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Market & Holders</CardTitle>
                <DemoBadge size="sm" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <span className="text-xs text-text-muted">Market cap</span>
                  <p className="font-medium">{formatCurrency(token.market.marketCap, true)}</p>
                </div>
                <div>
                  <span className="text-xs text-text-muted">Liquidity</span>
                  <p className="font-medium">{formatCurrency(token.market.liquidity, true)}</p>
                </div>
                <div>
                  <span className="text-xs text-text-muted">Liq / MCap</span>
                  <p className="font-medium">{formatPercent(token.market.liquidityToMcapRatio * 100)}</p>
                </div>
                <div>
                  <span className="text-xs text-text-muted">Price</span>
                  <p className="font-medium">{formatCurrency(token.market.priceUsd)}</p>
                </div>
                <div>
                  <span className="text-xs text-text-muted">Holders</span>
                  <p className="font-medium">{token.holders.holderCount}</p>
                </div>
                <div>
                  <span className="text-xs text-text-muted">Top holder</span>
                  <p className="font-medium">{formatPercent(token.holders.topHolderPercent)}</p>
                </div>
                <div>
                  <span className="text-xs text-text-muted">Unique buyers</span>
                  <p className="font-medium">{token.holders.uniqueBuyers}</p>
                </div>
                <div>
                  <span className="text-xs text-text-muted">Buy / Sell</span>
                  <p className="font-medium">
                    {token.buyCount} / {token.sellCount}
                  </p>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <p className="mb-2 text-sm font-medium">Liquidity history</p>
                  <MetricChart data={liquidityChartData} label="Liquidity" type="area" />
                </div>
                <div>
                  <p className="mb-2 text-sm font-medium">Momentum score trend</p>
                  <MetricChart
                    data={scoreChartData}
                    label="Momentum"
                    type="line"
                    valueFormat="score"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6 lg:flex lg:flex-col">
            <SocialSummaryCard social={token.social} className="lg:flex-1" />

            <Card className="flex h-full flex-col lg:flex-1">
              <CardHeader>
                <CardTitle className="text-base">Creator</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-center">
                <p className="font-mono text-xs text-text-muted">
                  {shortenAddress(token.creatorAddress, 6)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-primary">{token.creatorSummary}</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid items-stretch gap-6 md:grid-cols-2">
          <FindingsCard
            title="Positive findings"
            icon={CheckCircle2}
            tone="positive"
            items={token.positiveFindings}
            emptyMessage="No positive findings recorded for this token yet."
          />
          <FindingsCard
            title="Warnings"
            icon={AlertTriangle}
            tone="warning"
            items={[
              ...token.warnings,
              ...token.missingDataWarnings.map((w) => `${w} (insufficient data)`),
            ]}
            emptyMessage="No warnings recorded for this token."
          />
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Wallet Activity</CardTitle>
              <DemoBadge size="sm" />
            </div>
          </CardHeader>
          <CardContent>
            <SparseContent
              isEmpty={!token.walletActivity.length}
              emptyMessage="No wallet observations recorded for this token yet."
              minHeight="min-h-[160px]"
            >
              <div className="space-y-3">
                {token.walletActivity.map((obs, i) => (
                  <div
                    key={i}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-border bg-surface-elevated p-3 text-sm"
                  >
                    <div>
                      <p className="font-medium">{obs.walletLabel}</p>
                      <p className="font-mono text-xs text-text-muted">
                        {shortenAddress(obs.walletAddress)}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline">{obs.action}</Badge>
                      <p className="mt-1 text-xs text-text-muted">
                        {formatCurrency(obs.amountUsd)} · {formatRelativeTime(obs.observedAt)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </SparseContent>
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-2">
          {token.sourceLabels.map((label) => (
            <Badge key={label} variant="outline">
              {label}
            </Badge>
          ))}
        </div>
      </main>
    </>
  );
}
