import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { TrackedWalletCard } from "@/components/dashboard/tracked-wallet-card";
import { CandidateWalletImport } from "@/components/dashboard/candidate-wallet-import";
import { WalletsTable } from "@/components/dashboard/wallets-table";
import { getTrackedWallets } from "@/lib/mock/wallet-service";

export default async function WalletsPage() {
  const wallets = await getTrackedWallets();

  return (
    <>
      <DashboardHeader
        title="Tracked Wallets"
        description="Observe wallet patterns — statuses reflect data confidence, never verification"
      />
      <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {wallets.map((wallet) => (
            <TrackedWalletCard key={wallet.address} wallet={wallet} />
          ))}
        </div>

        <WalletsTable wallets={wallets} />

        <CandidateWalletImport />
      </main>
    </>
  );
}
