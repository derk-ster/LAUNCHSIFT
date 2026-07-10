import { z } from "zod";

export const walletTrackingStatusSchema = z.enum([
  "unverified",
  "building_history",
  "insufficient_data",
  "tracked",
  "paused",
]);

export const trackingSourceSchema = z.enum(["manual", "discovered", "imported"]);

export const trackedWalletSchema = z.object({
  address: z.string(),
  label: z.string(),
  trackingStatus: walletTrackingStatusSchema,
  observedLaunches: z.number(),
  winRatePlaceholder: z.number().nullable(),
  medianResultPlaceholder: z.number().nullable(),
  rugExposurePlaceholder: z.number().nullable(),
  earlyEntryScore: z.number().nullable(),
  confidence: z.number().min(0).max(100),
  lastActivityAt: z.string().nullable(),
  isPaused: z.boolean(),
});

export const candidateWalletSchema = z.object({
  address: z.string(),
  label: z.string(),
  privateNote: z.string(),
  status: walletTrackingStatusSchema,
  trackingSource: trackingSourceSchema,
  addedAt: z.string(),
  sampleSize: z.number(),
  confidence: z.number().min(0).max(100),
  lastObservedAt: z.string().nullable(),
  isPaused: z.boolean(),
});

export const walletImportRequestSchema = z.object({
  addresses: z.array(z.string()),
  label: z.string().optional(),
  privateNote: z.string().optional(),
});

export const walletImportPreviewSchema = z.object({
  valid: z.array(z.string()),
  invalid: z.array(z.string()),
  duplicates: z.array(z.string()),
  total: z.number(),
});

export type TrackedWallet = z.infer<typeof trackedWalletSchema>;
export type CandidateWallet = z.infer<typeof candidateWalletSchema>;
export type WalletImportRequest = z.infer<typeof walletImportRequestSchema>;
export type WalletImportPreview = z.infer<typeof walletImportPreviewSchema>;
