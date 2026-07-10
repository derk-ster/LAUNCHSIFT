import Link from "next/link";
import { AlertTriangle, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Alert } from "@/lib/contracts/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { ScoreDisplay } from "@/components/dashboard/score-display";
import { formatRelativeTime } from "@/lib/utils/formatting";
import { cn } from "@/lib/utils/cn";

const alertTypeLabels: Record<Alert["alertType"], string> = {
  watch: "Watch",
  strong_activity: "Strong Activity",
  high_risk: "High Risk",
  data_updated: "Data Updated",
};

const alertTypeVariants: Record<Alert["alertType"], "default" | "accent" | "positive" | "warning" | "negative"> = {
  watch: "default",
  strong_activity: "positive",
  high_risk: "negative",
  data_updated: "accent",
};

interface AlertCardProps {
  alert: Alert;
  className?: string;
}

export function AlertCard({ alert, className }: AlertCardProps) {
  return (
    <Card className={cn("transition-colors hover:border-accent/20", className)}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-base">
                <Link
                  href={`/dashboard/tokens/${encodeURIComponent(alert.tokenAddress)}`}
                  className="hover:text-accent"
                >
                  {alert.tokenName}
                </Link>
              </CardTitle>
              <Badge variant="outline">{alert.tokenSymbol}</Badge>
              <Badge variant={alertTypeVariants[alert.alertType]}>
                {alertTypeLabels[alert.alertType]}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-text-muted">
              {formatRelativeTime(alert.sentAt)} · {alert.triggeredRule}
            </p>
          </div>
          <DemoBadge size="sm" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex gap-3 mb-4">
          <ScoreDisplay score={alert.riskScore} type="risk" size="sm" />
          <ScoreDisplay score={alert.momentumScore} type="momentum" size="sm" />
          <ScoreDisplay score={alert.confidence} type="confidence" size="sm" />
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-positive">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{alert.mainPositive}</span>
          </div>
          <div className="flex items-center gap-2 text-warning">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{alert.mainWarning}</span>
          </div>
        </div>

        <Link
          href={`/dashboard/tokens/${encodeURIComponent(alert.tokenAddress)}`}
          className="mt-4 inline-flex items-center gap-1 text-xs text-accent hover:underline"
        >
          View token research
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </CardContent>
    </Card>
  );
}
