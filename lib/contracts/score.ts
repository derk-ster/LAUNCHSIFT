import { z } from "zod";

export const scoreCategorySchema = z.enum([
  "liquidity",
  "holders",
  "creator",
  "activity",
  "social",
  "wallets",
]);

export const scoreSeveritySchema = z.enum([
  "positive",
  "neutral",
  "warning",
  "critical",
]);

export const sourceStatusSchema = z.enum(["available", "delayed", "missing"]);

export const scoreReasonSchema = z.object({
  id: z.string(),
  category: scoreCategorySchema,
  severity: scoreSeveritySchema,
  title: z.string(),
  description: z.string(),
  value: z.number().optional(),
  unit: z.string().optional(),
  sourceStatus: sourceStatusSchema,
});

export type ScoreReason = z.infer<typeof scoreReasonSchema>;

export const riskScoreSchema = z.object({
  value: z.number().min(0).max(100),
  reasons: z.array(scoreReasonSchema),
  calculatedAt: z.string(),
});

export const momentumScoreSchema = z.object({
  value: z.number().min(0).max(100),
  reasons: z.array(scoreReasonSchema),
  calculatedAt: z.string(),
});

export const dataConfidenceSchema = z.object({
  value: z.number().min(0).max(100),
  missingSources: z.array(z.string()),
  calculatedAt: z.string(),
});

export type RiskScore = z.infer<typeof riskScoreSchema>;
export type MomentumScore = z.infer<typeof momentumScoreSchema>;
export type DataConfidence = z.infer<typeof dataConfidenceSchema>;
