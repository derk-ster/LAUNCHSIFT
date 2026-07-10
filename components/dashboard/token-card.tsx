import Link from "next/link";
import { Bell, ExternalLink } from "lucide-react";
import type { TokenSummary } from "@/lib/contracts/token";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { ScoreDisplay } from "@/components/dashboard/score-display";
import {
  formatAge,
  formatCurrency,
  formatPercent,
  shortenAddress,
} from "@/lib/utils/formatting";
import { cn } from "@/lib/utils/cn";

interface TokenCardProps {
  token: TokenSummary;
  compact?: boolean;
  className?: string;
}

export function TokenCard({ token, compact = false, className }: TokenCardProps) {
  return (
    <Card className={cn("transition-colors hover:border-accent/30", className)}>
      <CardHeader className={cn("pb-2", compact && "p-4")}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="truncate text-base">
                <Link
                  href={`/dashboard/tokens/${encodeURIComponent(token.address)}`}
                  className="hover:text-accent"
                >
                  {token.name}
                </Link>
              </CardTitle>
              <Badge variant="outline">{token.symbol}</Badge>
              {token.hasAlert && (
                <Badge variant="accent">
                  <Bell className="mr-1 h-3 w-3" />
                  Alert
                </Badge>
              )}
            </div>
            <p className="mt-1 font-mono text-xs text-text-muted">
              {shortenAddress(token.address)}
            </p>
          </div>
          <DemoBadge size="sm" />
        </div>
      </CardHeader>
      <CardContent className={cn(compact && "p-4 pt-0")}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex gap-3">
            <ScoreDisplay score={token.riskScore} type="risk" size="sm" />
            <ScoreDisplay score={token.momentumScore} type="momentum" size="sm" />
            <ScoreDisplay score={token.confidence} type="confidence" size="sm" />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div>
            <span className="text-text-muted">Age</span>
            <p className="font-medium">{formatAge(token.ageMinutes)}</p>
          </div>
          <div>
            <span className="text-text-muted">MCap</span>
            <p className="font-medium">{formatCurrency(token.marketCap, true)}</p>
          </div>
          <div>
            <span className="text-text-muted">Liquidity</span>
            <p className="font-medium">{formatCurrency(token.liquidity, true)}</p>
          </div>
          <div>
            <span className="text-text-muted">Top holder</span>
            <p className="font-medium">{formatPercent(token.topHolderPercent)}</p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <Badge variant="outline">{token.status}</Badge>
          <Link
            href={`/dashboard/tokens/${encodeURIComponent(token.address)}`}
            className="inline-flex items-center gap-1 text-xs text-accent hover:underline"
          >
            View details
            <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
