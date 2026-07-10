import { z } from "zod";

export const alertTypeSchema = z.enum([
  "watch",
  "strong_activity",
  "high_risk",
  "data_updated",
]);

export const alertSchema = z.object({
  id: z.string(),
  tokenAddress: z.string(),
  tokenName: z.string(),
  tokenSymbol: z.string(),
  sentAt: z.string(),
  riskScore: z.number().min(0).max(100),
  momentumScore: z.number().min(0).max(100),
  confidence: z.number().min(0).max(100),
  mainPositive: z.string(),
  mainWarning: z.string(),
  triggeredRule: z.string(),
  alertType: alertTypeSchema,
});

export type Alert = z.infer<typeof alertSchema>;
export type AlertType = z.infer<typeof alertTypeSchema>;

export const alertFiltersSchema = z.object({
  types: z.array(alertTypeSchema).optional(),
  search: z.string().optional(),
});

export type AlertFilters = z.infer<typeof alertFiltersSchema>;
