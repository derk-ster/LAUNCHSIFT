"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Bell, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { DemoDataBadge } from "@/components/shared/demo-data-badge";
import { FindingsCard } from "@/components/dashboard/findings-card";
import { demoPreviewTokens, demoTokenDetails } from "@/data/demo-tokens";
import {
  formatAge,
  formatCurrency,
  formatPercent,
  formatScore,
} from "@/lib/utils/formatting";
import { getScoreBgClass } from "@/lib/utils/score-colors";
import { cn } from "@/lib/utils/cn";

const statusLabels: Record<string, string> = {
  observing: "Observing",
  scored: "Scored",
  alerted: "Alerted",
  archived: "Archived",
};

export function DashboardPreview() {
  const [selectedAddress, setSelectedAddress] = useState<string | null>(
    demoPreviewTokens[0]?.address ?? null
  );

  const selectedDetails = selectedAddress ? demoTokenDetails[selectedAddress] : null;

  return (
    <section id="dashboard-preview" className="px-5 py-14 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Dashboard"
            title="See the signal before you commit."
            description="Browse scored launches, inspect reasons behind each score, and configure alerts — all from a single workspace."
          />
          <DemoDataBadge />
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Token list */}
          <div className="flex flex-col gap-3">
            {demoPreviewTokens.map((token) => {
              const isSelected = token.address === selectedAddress;
              return (
                <button
                  key={token.address}
                  type="button"
                  onClick={() => setSelectedAddress(token.address)}
                  className={cn(
                    "group rounded-[var(--radius-md)] border p-4 text-left transition-colors",
                    isSelected
                      ? "border-accent/50 bg-surface-elevated"
                      : "border-border bg-surface hover:border-accent/30"
                  )}
                  aria-pressed={isSelected}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-semibold">{token.name}</span>
                        <span className="font-mono text-xs text-text-muted">{token.symbol}</span>
                        {token.hasAlert && (
                          <Bell className="h-3.5 w-3.5 text-accent" aria-label="Has alert" />
                        )}
                      </div>
                      <p className="mt-1 text-xs text-text-muted">
                        {formatAge(token.ageMinutes)} · {statusLabels[token.status]}
                      </p>
                    </div>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 shrink-0 text-text-muted transition-transform",
                        isSelected && "translate-x-0.5 text-accent"
                      )}
                      aria-hidden
                    />
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-text-muted">Risk</p>
                      <p
                        className={cn(
                          "mt-0.5 inline-flex rounded border px-2 py-0.5 font-mono text-sm",
                          getScoreBgClass(token.riskScore, "risk")
                        )}
                      >
                        {formatScore(token.riskScore)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-text-muted">
                        Momentum
                      </p>
                      <p
                        className={cn(
                          "mt-0.5 inline-flex rounded border px-2 py-0.5 font-mono text-sm",
                          getScoreBgClass(token.momentumScore, "momentum")
                        )}
                      >
                        {formatScore(token.momentumScore)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-text-muted">
                        Liquidity
                      </p>
                      <p className="mt-0.5 font-mono text-sm">{formatCurrency(token.liquidity, true)}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Details panel */}
          <AnimatePresence mode="wait">
            {selectedDetails && (
              <motion.div
                key={selectedDetails.address}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <Card className="flex h-full flex-col border-border bg-surface-elevated">
                  <CardHeader className="border-b border-border pb-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <CardTitle className="text-2xl">{selectedDetails.name}</CardTitle>
                        <p className="mt-1 font-mono text-xs text-text-muted">
                          {selectedDetails.symbol} · {formatAge(selectedDetails.ageMinutes)}
                        </p>
                      </div>
                      <Badge variant={selectedDetails.hasAlert ? "accent" : "outline"}>
                        {statusLabels[selectedDetails.status]}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col gap-6 pt-6">
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                      {[
                        { label: "Market cap", value: formatCurrency(selectedDetails.marketCap, true) },
                        { label: "Liquidity", value: formatCurrency(selectedDetails.liquidity, true) },
                        { label: "Top holders", value: formatPercent(selectedDetails.topHolderPercent) },
                        { label: "Confidence", value: formatScore(selectedDetails.confidence) },
                      ].map((item) => (
                        <div key={item.label} className="flex flex-col justify-center">
                          <p className="text-[10px] uppercase tracking-wider text-text-muted">
                            {item.label}
                          </p>
                          <p className="mt-1 font-mono text-sm">{item.value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="grid items-stretch gap-4 sm:grid-cols-2">
                      <FindingsCard
                        title="Positive findings"
                        icon={CheckCircle2}
                        tone="positive"
                        items={selectedDetails.positiveFindings}
                        emptyMessage="No positive findings for this token yet."
                        variant="preview"
                      />
                      <FindingsCard
                        title="Warnings"
                        icon={AlertTriangle}
                        tone="warning"
                        items={selectedDetails.warnings}
                        emptyMessage="No warnings for this token."
                        variant="preview"
                      />
                    </div>

                    <p className="mt-auto text-xs leading-relaxed text-text-muted">
                      {selectedDetails.creatorSummary}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
