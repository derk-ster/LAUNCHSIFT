import type { TrackedWallet } from "@/lib/contracts/wallet";

type WalletTrackingStatus = TrackedWallet["trackingStatus"];

export function getWalletStatusLabel(status: WalletTrackingStatus): string {
  switch (status) {
    case "unverified":
      return "Unverified";
    case "building_history":
      return "Building History";
    case "insufficient_data":
      return "Insufficient Data";
    case "tracked":
      return "Tracked";
    case "paused":
      return "Paused";
    default:
      return status;
  }
}

export function getWalletStatusVariant(
  status: WalletTrackingStatus
): "default" | "accent" | "positive" | "warning" | "negative" | "outline" {
  switch (status) {
    case "tracked":
      return "positive";
    case "building_history":
      return "accent";
    case "insufficient_data":
      return "warning";
    case "unverified":
      return "outline";
    case "paused":
      return "default";
    default:
      return "default";
  }
}
