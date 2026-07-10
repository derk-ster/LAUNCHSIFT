"use client";

import type { ScoreReason } from "@/lib/contracts/score";
import type { RiskScore, MomentumScore, DataConfidence } from "@/lib/contracts/score";
import { HelpCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { ScoreDisplay } from "@/components/dashboard/score-display";
import { cn } from "@/lib/utils/cn";

interface ScoreBreakdownProps {
  risk: RiskScore;
  momentum: MomentumScore;
  confidence: DataConfidence;
  trigger?: React.ReactNode;
}

const severityVariant: Record<ScoreReason["severity"], "positive" | "warning" | "negative" | "default"> = {
  positive: "positive",
  neutral: "default",
  warning: "warning",
  critical: "negative",
};

function ReasonList({ reasons, title }: { reasons: ScoreReason[]; title: string }) {
  if (!reasons.length) return null;
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-text-primary">{title}</h4>
      <ul className="space-y-2">
        {reasons.map((reason) => (
          <li
            key={reason.id}
            className="rounded-[var(--radius-sm)] border border-border bg-surface-elevated p-3"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={severityVariant[reason.severity]}>{reason.severity}</Badge>
              <Badge variant="outline">{reason.category}</Badge>
              {reason.sourceStatus !== "available" && (
                <Badge variant="warning">{reason.sourceStatus}</Badge>
              )}
            </div>
            <p className="mt-2 text-sm font-medium text-text-primary">{reason.title}</p>
            <p className="mt-1 text-xs text-text-muted">{reason.description}</p>
            {reason.value != null && (
              <p className="mt-1 font-mono text-xs text-accent">
                {reason.value}
                {reason.unit ? ` ${reason.unit}` : ""}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ScoreBreakdown({ risk, momentum, confidence, trigger }: ScoreBreakdownProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button variant="outline" size="sm">
            <HelpCircle className="h-4 w-4" />
            Why?
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <DialogTitle>Score Breakdown</DialogTitle>
            <DemoBadge size="sm" />
          </div>
          <DialogDescription>
            Research signals only — not financial advice. Scores reflect observed data during the
            observation window.
          </DialogDescription>
        </DialogHeader>

        <div className="flex justify-center gap-6 py-4">
          <ScoreDisplay score={risk.value} type="risk" showLabel />
          <ScoreDisplay score={momentum.value} type="momentum" showLabel />
          <ScoreDisplay score={confidence.value} type="confidence" showLabel />
        </div>

        {confidence.missingSources.length > 0 && (
          <div className="rounded-[var(--radius-sm)] border border-warning/30 bg-warning/5 p-3">
            <p className="text-xs font-medium text-warning">Missing data sources</p>
            <p className="mt-1 text-xs text-text-muted">
              {confidence.missingSources.join(", ")}
            </p>
          </div>
        )}

        <div className="space-y-6">
          <ReasonList reasons={risk.reasons} title="Risk factors" />
          <ReasonList reasons={momentum.reasons} title="Momentum signals" />
        </div>

        <p className={cn("text-center text-[10px] text-text-muted")}>
          Calculated {new Date(risk.calculatedAt).toLocaleString()}
        </p>
      </DialogContent>
    </Dialog>
  );
}
