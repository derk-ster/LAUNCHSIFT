import { z } from "zod";

export const signalWeightsSchema = z.object({
  liquidity: z.number().min(0).max(100),
  holders: z.number().min(0).max(100),
  activity: z.number().min(0).max(100),
  creatorHistory: z.number().min(0).max(100),
  socialActivity: z.number().min(0).max(100),
  trackedWallets: z.number().min(0).max(100),
});

export const userSettingsSchema = z.object({
  observationMinMinutes: z.number().min(5).max(60),
  observationPreferredMin: z.number().min(5).max(60),
  observationPreferredMax: z.number().min(5).max(60),
  alertMaxRisk: z.number().min(0).max(100),
  alertMinMomentum: z.number().min(0).max(100),
  alertMinConfidence: z.number().min(0).max(100),
  alertMinLiquidity: z.number().min(0),
  signalWeights: signalWeightsSchema,
  telegramEnabled: z.boolean(),
  discordEnabled: z.boolean(),
  emailEnabled: z.boolean(),
  walletTrackingEnabled: z.boolean(),
  walletMinSampleSize: z.number().min(1).max(100),
  walletMinConfidenceForLabel: z.number().min(0).max(100),
  allowManualImports: z.boolean(),
});

export type UserSettings = z.infer<typeof userSettingsSchema>;
export type SignalWeights = z.infer<typeof signalWeightsSchema>;

export const DEFAULT_SETTINGS: UserSettings = {
  observationMinMinutes: 10,
  observationPreferredMin: 10,
  observationPreferredMax: 20,
  alertMaxRisk: 65,
  alertMinMomentum: 55,
  alertMinConfidence: 50,
  alertMinLiquidity: 5000,
  signalWeights: {
    liquidity: 20,
    holders: 20,
    activity: 20,
    creatorHistory: 15,
    socialActivity: 10,
    trackedWallets: 15,
  },
  telegramEnabled: false,
  discordEnabled: false,
  emailEnabled: false,
  walletTrackingEnabled: true,
  walletMinSampleSize: 10,
  walletMinConfidenceForLabel: 70,
  allowManualImports: true,
};
