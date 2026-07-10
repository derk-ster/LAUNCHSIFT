import type { TrackedWallet } from "@/lib/contracts/wallet";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import {
  formatPercent,
  formatRelativeTime,
  shortenAddress,
} from "@/lib/utils/formatting";
import { getWalletStatusLabel, getWalletStatusVariant } from "@/lib/utils/wallet-status";
import { cn } from "@/lib/utils/cn";

interface TrackedWalletCardProps {
  wallet: TrackedWallet;
  className?: string;
}

export function TrackedWalletCard({ wallet, className }: TrackedWalletCardProps) {
  return (
    <Card className={cn("transition-colors hover:border-accent/20", className)}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <CardTitle className="truncate text-base">{wallet.label}</CardTitle>
            <p className="mt-1 font-mono text-xs text-text-muted">
              {shortenAddress(wallet.address)}
            </p>
          </div>
          <DemoBadge size="sm" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={getWalletStatusVariant(wallet.trackingStatus)}>
            {getWalletStatusLabel(wallet.trackingStatus)}
          </Badge>
          {wallet.isPaused && <Badge variant="outline">Paused</Badge>}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
          <div>
            <span className="text-text-muted">Observed launches</span>
            <p className="font-medium">{wallet.observedLaunches}</p>
          </div>
          <div>
            <span className="text-text-muted">Confidence</span>
            <p className="font-medium">{wallet.confidence}%</p>
          </div>
          <div>
            <span className="text-text-muted">Early entry</span>
            <p className="font-medium">
              {wallet.earlyEntryScore != null ? wallet.earlyEntryScore : "—"}
            </p>
          </div>
          <div>
            <span className="text-text-muted">Win rate</span>
            <p className="font-medium">
              {wallet.winRatePlaceholder != null
                ? formatPercent(wallet.winRatePlaceholder, 0)
                : "—"}
            </p>
          </div>
          <div>
            <span className="text-text-muted">Median result</span>
            <p className="font-medium">
              {wallet.medianResultPlaceholder != null
                ? `${wallet.medianResultPlaceholder}x`
                : "—"}
            </p>
          </div>
          <div>
            <span className="text-text-muted">Last activity</span>
            <p className="font-medium">
              {wallet.lastActivityAt ? formatRelativeTime(wallet.lastActivityAt) : "—"}
            </p>
          </div>
        </div>

        <p className="mt-3 text-[10px] text-text-muted">
          Placeholder metrics — not verified performance data
        </p>
      </CardContent>
    </Card>
  );
}
