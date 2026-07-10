import type { WalletImportPreview, WalletImportRequest } from "@/lib/contracts/wallet";
import { demoWallets } from "@/data/demo-wallets";
import {
  deduplicateAddresses,
  isValidSolanaAddress,
  normalizeSolanaAddress,
} from "@/lib/utils/solana-address";
import { isDemoMode } from "./token-service";

const DEV_DELAY = process.env.NODE_ENV === "development" ? 300 : 0;

async function delay(ms: number) {
  if (ms <= 0) return;
  await new Promise((r) => setTimeout(r, ms));
}

export async function getTrackedWallets() {
  await delay(DEV_DELAY);
  return [...demoWallets];
}

export async function previewWalletImport(addresses: string[]): Promise<WalletImportPreview> {
  await delay(DEV_DELAY);
  const unique = deduplicateAddresses(addresses);
  const existing = new Set(demoWallets.map((w) => w.address.toLowerCase()));
  const valid: string[] = [];
  const invalid: string[] = [];
  const duplicates: string[] = [];

  for (const addr of unique) {
    if (!isValidSolanaAddress(addr)) {
      invalid.push(addr);
      continue;
    }
    const normalized = normalizeSolanaAddress(addr);
    if (existing.has(normalized.toLowerCase())) {
      duplicates.push(normalized);
      continue;
    }
    valid.push(normalized);
  }

  return { valid, invalid, duplicates, total: unique.length };
}

export async function importCandidateWallets(
  _request: WalletImportRequest
): Promise<{ success: boolean; message: string }> {
  await delay(DEV_DELAY);
  if (isDemoMode()) {
    return {
      success: false,
      message: "Candidate wallet import requires authentication and a connected backend. Demo Mode cannot save imports.",
    };
  }
  return { success: true, message: "Wallets queued for observation as unverified candidates." };
}

export async function pauseCandidateWallet(_address: string) {
  await delay(DEV_DELAY);
  if (isDemoMode()) {
    return { success: false, message: "Backend not connected. Demo Mode cannot modify wallet tracking." };
  }
  return { success: true, message: "Wallet observation paused." };
}

export async function removeCandidateWallet(_address: string) {
  await delay(DEV_DELAY);
  if (isDemoMode()) {
    return { success: false, message: "Backend not connected. Demo Mode cannot remove wallets." };
  }
  return { success: true, message: "Candidate wallet removed." };
}
