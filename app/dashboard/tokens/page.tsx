import { Suspense } from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { TokenTable } from "@/components/dashboard/token-table";
import { FilterBar } from "@/components/dashboard/filter-bar";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { getTokenFeed, parseTokenFeedFilters } from "@/lib/mock/token-service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TokensPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function TokenFeedContent({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const filters = parseTokenFeedFilters(searchParams);
  const tokens = await getTokenFeed(filters);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">All Observed Tokens</CardTitle>
          <DemoBadge size="sm" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <FilterBar />
        <TokenTable tokens={tokens} />
      </CardContent>
    </Card>
  );
}

export default async function TokensPage({ searchParams }: TokensPageProps) {
  const params = await searchParams;

  return (
    <>
      <DashboardHeader
        title="Token Feed"
        description="Full observation feed with URL-synced filters"
      />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <Suspense fallback={<LoadingSkeleton variant="table" count={8} />}>
          <TokenFeedContent searchParams={params} />
        </Suspense>
      </main>
    </>
  );
}
