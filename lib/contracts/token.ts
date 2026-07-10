import { z } from "zod";
import { dataConfidenceSchema, momentumScoreSchema, riskScoreSchema } from "./score";

export const tokenStatusSchema = z.enum([
  "observing",
  "scored",
  "alerted",
  "archived",
]);

export const marketSnapshotSchema = z.object({
  marketCap: z.number(),
  liquidity: z.number(),
  liquidityToMcapRatio: z.number(),
  priceUsd: z.number(),
  volume24h: z.number().optional(),
  recordedAt: z.string(),
});

export const holderSnapshotSchema = z.object({
  holderCount: z.number(),
  topHolderPercent: z.number(),
  uniqueBuyers: z.number(),
  buyerGrowthRate: z.number(),
  recordedAt: z.string(),
});

export const tokenSummarySchema = z.object({
  address: z.string(),
  name: z.string(),
  symbol: z.string(),
  ageMinutes: z.number(),
  status: tokenStatusSchema,
  marketCap: z.number(),
  liquidity: z.number(),
  topHolderPercent: z.number(),
  riskScore: z.number().min(0).max(100),
  momentumScore: z.number().min(0).max(100),
  confidence: z.number().min(0).max(100),
  hasAlert: z.boolean(),
  launchSource: z.string().optional(),
});

export const socialSnapshotSchema = z.object({
  mentionCount: z.number(),
  sentiment: z.enum(["neutral", "mixed", "positive", "negative"]),
  summary: z.string(),
  sources: z.array(z.string()),
  recordedAt: z.string(),
});

export const walletObservationSchema = z.object({
  walletAddress: z.string(),
  walletLabel: z.string(),
  action: z.enum(["buy", "sell", "transfer"]),
  amountUsd: z.number(),
  observedAt: z.string(),
});

export const scoreHistoryPointSchema = z.object({
  timestamp: z.string(),
  riskScore: z.number(),
  momentumScore: z.number(),
  confidence: z.number(),
});

export const tokenDetailsSchema = z.object({
  ...tokenSummarySchema.shape,
  risk: riskScoreSchema,
  momentum: momentumScoreSchema,
  dataConfidence: dataConfidenceSchema,
  market: marketSnapshotSchema,
  holders: holderSnapshotSchema,
  buyCount: z.number(),
  sellCount: z.number(),
  creatorAddress: z.string(),
  creatorSummary: z.string(),
  positiveFindings: z.array(z.string()),
  warnings: z.array(z.string()),
  missingDataWarnings: z.array(z.string()),
  liquidityHistory: z.array(z.object({ time: z.string(), value: z.number() })),
  holderHistory: z.array(z.object({ time: z.string(), value: z.number() })),
  walletActivity: z.array(walletObservationSchema),
  social: socialSnapshotSchema,
  scoreHistory: z.array(scoreHistoryPointSchema),
  sourceLabels: z.array(z.string()),
});

export type TokenSummary = z.infer<typeof tokenSummarySchema>;
export type TokenDetails = z.infer<typeof tokenDetailsSchema>;
export type MarketSnapshot = z.infer<typeof marketSnapshotSchema>;
export type HolderSnapshot = z.infer<typeof holderSnapshotSchema>;
export type SocialSnapshot = z.infer<typeof socialSnapshotSchema>;
export type WalletObservation = z.infer<typeof walletObservationSchema>;

export const tokenFeedFiltersSchema = z.object({
  search: z.string().optional(),
  riskMin: z.coerce.number().optional(),
  riskMax: z.coerce.number().optional(),
  momentumMin: z.coerce.number().optional(),
  momentumMax: z.coerce.number().optional(),
  ageMax: z.coerce.number().optional(),
  alertOnly: z.coerce.boolean().optional(),
  sortBy: z
    .enum(["age", "risk", "momentum", "confidence", "marketCap", "liquidity"])
    .optional(),
  sortDir: z.enum(["asc", "desc"]).optional(),
});

export type TokenFeedFilters = z.infer<typeof tokenFeedFiltersSchema>;
