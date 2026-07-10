import type { AlertFilters } from "@/lib/contracts/alert";
import { demoAlerts } from "@/data/demo-alerts";

const DEV_DELAY = process.env.NODE_ENV === "development" ? 300 : 0;

async function delay(ms: number) {
  if (ms <= 0) return;
  await new Promise((r) => setTimeout(r, ms));
}

export async function getAlerts(filters: AlertFilters = {}) {
  await delay(DEV_DELAY);
  let items = [...demoAlerts];

  if (filters.types?.length) {
    items = items.filter((a) => filters.types!.includes(a.alertType));
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    items = items.filter(
      (a) =>
        a.tokenName.toLowerCase().includes(q) ||
        a.tokenSymbol.toLowerCase().includes(q)
    );
  }

  return items.sort((a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime());
}
