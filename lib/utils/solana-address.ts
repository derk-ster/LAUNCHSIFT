const BASE58_REGEX = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

export function isValidSolanaAddress(address: string): boolean {
  const trimmed = address.trim();
  return BASE58_REGEX.test(trimmed);
}

export function normalizeSolanaAddress(address: string): string {
  return address.trim();
}

export function deduplicateAddresses(addresses: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const addr of addresses) {
    const normalized = normalizeSolanaAddress(addr);
    if (!normalized) continue;
    const key = normalized.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(normalized);
  }
  return result;
}

export function parseAddressLines(text: string): string[] {
  return text
    .split(/[\n,]+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Known private seed addresses that must never appear in demo/client bundles */
export const PRIVATE_SEED_ADDRESSES: readonly string[] = [];
