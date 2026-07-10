import { z } from "zod";
import type { TokenDetails, TokenFeedFilters, TokenSummary } from "./token";
import type { Alert, AlertFilters } from "./alert";
import type { TrackedWallet, WalletImportPreview, WalletImportRequest } from "./wallet";
import type { UserSettings } from "./settings";

export const apiErrorSchema = z.object({
  code: z.string(),
  message: z.string(),
  details: z.record(z.string(), z.unknown()).optional(),
});

export type ApiError = z.infer<typeof apiErrorSchema>;

export const paginatedSchema = <T extends z.ZodType>(itemSchema: T) =>
  z.object({
    items: z.array(itemSchema),
    total: z.number(),
    page: z.number(),
    pageSize: z.number(),
    hasMore: z.boolean(),
  });

export interface TokenService {
  getTokenFeed(filters?: TokenFeedFilters): Promise<TokenSummary[]>;
  getTokenDetails(address: string): Promise<TokenDetails | null>;
}

export interface WalletService {
  getTrackedWallets(): Promise<TrackedWallet[]>;
  previewWalletImport(addresses: string[]): Promise<WalletImportPreview>;
  importCandidateWallets(request: WalletImportRequest): Promise<{ success: boolean; message: string }>;
  pauseCandidateWallet(address: string): Promise<{ success: boolean; message: string }>;
  removeCandidateWallet(address: string): Promise<{ success: boolean; message: string }>;
}

export interface AlertService {
  getAlerts(filters?: AlertFilters): Promise<Alert[]>;
}

export interface SettingsService {
  getUserSettings(): Promise<UserSettings>;
  updateUserSettings(settings: UserSettings): Promise<UserSettings>;
}

export interface ScannerStatus {
  mode: "demo" | "live";
  status: "idle" | "scanning" | "paused";
  lastUpdate: string;
  tokensObserved: number;
}

export interface DashboardApi {
  getScannerStatus(): Promise<ScannerStatus>;
}
