import type { TokenDetails, TokenFeedFilters, TokenSummary } from "@/lib/contracts/token";
import { tokenFeedFiltersSchema } from "@/lib/contracts/token";
import { demoTokenDetails, demoTokenSummaries } from "@/data/demo-tokens";
import type { ScannerStatus } from "@/lib/contracts/api";

const DEV_DELAY = process.env.NODE_ENV === "development" ? 300 : 0;

async function delay(ms: number) {
  if (ms <= 0) return;
  await new Promise((r) => setTimeout(r, ms));
}

export function parseTokenFeedFilters(
  params: Record<string, string | string[] | undefined>
): TokenFeedFilters {
  const flat: Record<string, string> = {};
  for (const [k, v] of Object.entries(params)) {
    if (typeof v === "string") flat[k] = v;
    else if (Array.isArray(v) && v[0]) flat[k] = v[0];
  }
  if (flat.alertOnly === "true") flat.alertOnly = "true";
  return tokenFeedFiltersSchema.parse(flat);
}

export async function getTokenFeed(filters: TokenFeedFilters = {}): Promise<TokenSummary[]> {
  await delay(DEV_DELAY);
  let items = [...demoTokenSummaries];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    items = items.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.symbol.toLowerCase().includes(q) ||
        t.address.toLowerCase().includes(q)
    );
  }
  if (filters.riskMin != null) items = items.filter((t) => t.riskScore >= filters.riskMin!);
  if (filters.riskMax != null) items = items.filter((t) => t.riskScore <= filters.riskMax!);
  if (filters.momentumMin != null) items = items.filter((t) => t.momentumScore >= filters.momentumMin!);
  if (filters.momentumMax != null) items = items.filter((t) => t.momentumScore <= filters.momentumMax!);
  if (filters.ageMax != null) items = items.filter((t) => t.ageMinutes <= filters.ageMax!);
  if (filters.alertOnly) items = items.filter((t) => t.hasAlert);

  const sortBy = filters.sortBy ?? "age";
  const dir = filters.sortDir === "asc" ? 1 : -1;
  items.sort((a, b) => {
    const key = sortBy as keyof TokenSummary;
    const av = a[key] as number;
    const bv = b[key] as number;
    return (av - bv) * dir;
  });

  return items;
}

export async function getTokenDetails(address: string): Promise<TokenDetails | null> {
  await delay(DEV_DELAY);
  return demoTokenDetails[address] ?? null;
}

export async function getScannerStatus(): Promise<ScannerStatus> {
  await delay(DEV_DELAY);
  return {
    mode: "demo",
    status: "scanning",
    lastUpdate: new Date().toISOString(),
    tokensObserved: demoTokenSummaries.filter((t) => t.status === "observing").length,
  };
}

export function isDemoMode(): boolean {
  if (typeof process !== "undefined") {
    const env = process.env.NEXT_PUBLIC_DEMO_MODE;
    if (env === "false") return false;
  }
  return true;
}
