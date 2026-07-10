import type { TokenDetails, TokenSummary } from "@/lib/contracts/token";
import type { ScoreReason } from "@/lib/contracts/score";

const now = new Date().toISOString();

const baseReasons = {
  liquidityLow: {
    id: "r-liq-1",
    category: "liquidity" as const,
    severity: "warning" as const,
    title: "Thin liquidity pool",
    description: "Liquidity is below typical safe thresholds for new launches.",
    value: 8200,
    unit: "USD",
    sourceStatus: "available" as const,
  },
  liquidityOk: {
    id: "r-liq-2",
    category: "liquidity" as const,
    severity: "positive" as const,
    title: "Stable liquidity growth",
    description: "Liquidity increased steadily during observation window.",
    value: 12,
    unit: "%",
    sourceStatus: "available" as const,
  },
  holdersConcentrated: {
    id: "r-hold-1",
    category: "holders" as const,
    severity: "critical" as const,
    title: "High top-holder concentration",
    description: "Top 10 wallets hold an unusually large share of supply.",
    value: 68,
    unit: "%",
    sourceStatus: "available" as const,
  },
  holdersSpread: {
    id: "r-hold-2",
    category: "holders" as const,
    severity: "positive" as const,
    title: "Healthy holder spread",
    description: "No single wallet dominates supply beyond expected launch patterns.",
    sourceStatus: "available" as const,
  },
  creatorFlag: {
    id: "r-creator-1",
    category: "creator" as const,
    severity: "warning" as const,
    title: "Creator wallet activity",
    description: "Creator wallet shows prior launches with mixed outcomes.",
    sourceStatus: "available" as const,
  },
  activityStrong: {
    id: "r-act-1",
    category: "activity" as const,
    severity: "positive" as const,
    title: "Rising unique buyers",
    description: "Unique buyer count increased faster than median launches.",
    value: 34,
    unit: "buyers",
    sourceStatus: "available" as const,
  },
  socialQuiet: {
    id: "r-soc-1",
    category: "social" as const,
    severity: "neutral" as const,
    title: "Limited social discussion",
    description: "Social mentions remain below comparable launches.",
    sourceStatus: "delayed" as const,
  },
  walletBuy: {
    id: "r-wal-1",
    category: "wallets" as const,
    severity: "positive" as const,
    title: "Tracked wallet entry",
    description: "One tracked wallet entered during observation window.",
    sourceStatus: "available" as const,
  },
};

export const demoTokenSummaries: TokenSummary[] = [
  {
    address: "DemoMint7xKp2nQwR4vKs8yTf3hJc6mB9aE1uG5iW2oP",
    name: "Velvet Ray",
    symbol: "VRAY",
    ageMinutes: 14,
    status: "scored",
    marketCap: 84200,
    liquidity: 12400,
    topHolderPercent: 22,
    riskScore: 38,
    momentumScore: 71,
    confidence: 68,
    hasAlert: true,
    launchSource: "pump.fun",
  },
  {
    address: "DemoMint3nFp8qWxT6uKs1yHj5cM2bA7eR4vL9oG3iP6wN",
    name: "Copper Finch",
    symbol: "CFIN",
    ageMinutes: 22,
    status: "alerted",
    marketCap: 156000,
    liquidity: 28900,
    topHolderPercent: 31,
    riskScore: 52,
    momentumScore: 64,
    confidence: 74,
    hasAlert: true,
    launchSource: "pump.fun",
  },
  {
    address: "DemoMint9kLm2pQrV5wNx7yTf1hJc4mB6aE8uG3iW1oPs",
    name: "Drift Lantern",
    symbol: "DLAN",
    ageMinutes: 8,
    status: "observing",
    marketCap: 42100,
    liquidity: 6800,
    topHolderPercent: 45,
    riskScore: 61,
    momentumScore: 48,
    confidence: 42,
    hasAlert: false,
    launchSource: "pump.fun",
  },
  {
    address: "DemoMint1aBc2dEf3gHi4jK15mNo6pQr7sTu8vWx9yZ",
    name: "Quiet Orbit",
    symbol: "QORB",
    ageMinutes: 35,
    status: "scored",
    marketCap: 98000,
    liquidity: 15200,
    topHolderPercent: 18,
    riskScore: 29,
    momentumScore: 55,
    confidence: 81,
    hasAlert: false,
    launchSource: "pump.fun",
  },
  {
    address: "DemoMint5xYz6aBc7dEf8gHi9jK10mNo1pQr2sTu3vWx",
    name: "Signal Moss",
    symbol: "SMOS",
    ageMinutes: 17,
    status: "scored",
    marketCap: 67300,
    liquidity: 9100,
    topHolderPercent: 58,
    riskScore: 78,
    momentumScore: 62,
    confidence: 59,
    hasAlert: true,
    launchSource: "pump.fun",
  },
  {
    address: "DemoMint4pQr5sTu6vWx7yZ8aBc9dEfgHi1jK12mNo3",
    name: "Pale Circuit",
    symbol: "PCIR",
    ageMinutes: 11,
    status: "observing",
    marketCap: 31500,
    liquidity: 4200,
    topHolderPercent: 52,
    riskScore: 72,
    momentumScore: 35,
    confidence: 38,
    hasAlert: false,
    launchSource: "pump.fun",
  },
];

function makeHistory(base: number, points: number, variance: number) {
  const result = [];
  for (let i = points; i >= 0; i--) {
    const t = new Date(Date.now() - i * 3 * 60000).toISOString();
    result.push({ time: t, value: base + Math.sin(i) * variance + i * (variance / points) });
  }
  return result;
}

function buildDetails(summary: TokenSummary, riskReasons: ScoreReason[], momentumReasons: ScoreReason[]): TokenDetails {
  return {
    ...summary,
    risk: { value: summary.riskScore, reasons: riskReasons, calculatedAt: now },
    momentum: { value: summary.momentumScore, reasons: momentumReasons, calculatedAt: now },
    dataConfidence: {
      value: summary.confidence,
      missingSources: summary.confidence < 50 ? ["social"] : [],
      calculatedAt: now,
    },
    market: {
      marketCap: summary.marketCap,
      liquidity: summary.liquidity,
      liquidityToMcapRatio: summary.liquidity / summary.marketCap,
      priceUsd: summary.marketCap / 1_000_000_000,
      volume24h: summary.marketCap * 0.12,
      recordedAt: now,
    },
    holders: {
      holderCount: Math.round(summary.marketCap / 800),
      topHolderPercent: summary.topHolderPercent,
      uniqueBuyers: Math.round(summary.ageMinutes * 2.5),
      buyerGrowthRate: summary.momentumScore / 3,
      recordedAt: now,
    },
    buyCount: Math.round(summary.ageMinutes * 3),
    sellCount: Math.round(summary.ageMinutes * 1.2),
    creatorAddress: "DemoCreat2xKp9nQwR4vKs7yTf1hJc5mB8aE3uG6iW",
    creatorSummary: "Creator wallet linked to 4 prior demo launches with mixed liquidity outcomes.",
    positiveFindings: momentumReasons.filter((r) => r.severity === "positive").map((r) => r.title),
    warnings: riskReasons.filter((r) => r.severity === "warning" || r.severity === "critical").map((r) => r.title),
    missingDataWarnings: summary.confidence < 50 ? ["Social data still accumulating"] : [],
    liquidityHistory: makeHistory(summary.liquidity * 0.7, 8, summary.liquidity * 0.15),
    holderHistory: makeHistory(Math.round(summary.marketCap / 800) * 0.6, 8, 20),
    walletActivity: [
      {
        walletAddress: "DemoWkt1xKp2nQwR4vKs8yTf3hJc6mB9aE1uG5i",
        walletLabel: "Early Observer A",
        action: "buy",
        amountUsd: 420,
        observedAt: now,
      },
    ],
    social: {
      mentionCount: summary.momentumScore,
      sentiment: summary.momentumScore > 60 ? "mixed" : "neutral",
      summary: "Demo social activity shows early discussion without sustained volume.",
      sources: ["Demo social feed"],
      recordedAt: now,
    },
    scoreHistory: [
      { timestamp: new Date(Date.now() - 20 * 60000).toISOString(), riskScore: summary.riskScore + 8, momentumScore: summary.momentumScore - 12, confidence: summary.confidence - 15 },
      { timestamp: new Date(Date.now() - 10 * 60000).toISOString(), riskScore: summary.riskScore + 3, momentumScore: summary.momentumScore - 5, confidence: summary.confidence - 5 },
      { timestamp: now, riskScore: summary.riskScore, momentumScore: summary.momentumScore, confidence: summary.confidence },
    ],
    sourceLabels: ["Demo liquidity feed", "Demo holder index", "Demo activity stream"],
  };
}

// Fix holder reference in buildDetails
export const demoTokenDetails: Record<string, TokenDetails> = Object.fromEntries(
  demoTokenSummaries.map((s) => {
    const riskReasons =
      s.riskScore >= 60
        ? [baseReasons.holdersConcentrated, baseReasons.creatorFlag, baseReasons.liquidityLow]
        : [baseReasons.holdersSpread, baseReasons.liquidityOk];
    const momentumReasons =
      s.momentumScore >= 55
        ? [baseReasons.activityStrong, baseReasons.walletBuy]
        : [baseReasons.socialQuiet];
    const details = buildDetails(s, riskReasons, momentumReasons);
    details.holderHistory = makeHistory(details.holders.holderCount * 0.6, 8, details.holders.holderCount * 0.1);
    return [s.address, details];
  })
);

export const demoPreviewTokens = demoTokenSummaries.slice(0, 3);
