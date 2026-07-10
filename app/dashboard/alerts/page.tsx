import { Suspense } from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { AlertCard } from "@/components/dashboard/alert-card";
import { AlertFilters } from "@/components/dashboard/alert-filters";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { getAlerts } from "@/lib/mock/alert-service";
import type { AlertFilters as AlertFiltersType } from "@/lib/contracts/alert";
import { Bell } from "lucide-react";

interface AlertsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function parseAlertFilters(
  params: Record<string, string | string[] | undefined>
): AlertFiltersType {
  const types = params.types;
  const search = typeof params.search === "string" ? params.search : undefined;
  const typeList = types
    ? (Array.isArray(types) ? types : types.split(",")).filter(Boolean)
    : undefined;
  return {
    search,
    types: typeList as AlertFiltersType["types"],
  };
}

async function AlertsContent({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const filters = parseAlertFilters(searchParams);
  const alerts = await getAlerts(filters);

  return (
    <div className="space-y-6">
      <AlertFilters />

      <div className="flex items-center gap-2">
        <span className="text-sm text-text-muted">{alerts.length} alerts</span>
        <DemoBadge size="sm" />
      </div>

      {alerts.length ? (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <AlertCard key={alert.id} alert={alert} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Bell}
          title="No alerts match filters"
          description="Alerts appear when tokens meet your configured observation thresholds."
        />
      )}
    </div>
  );
}

export default async function AlertsPage({ searchParams }: AlertsPageProps) {
  const params = await searchParams;

  return (
    <>
      <DashboardHeader
        title="Alerts"
        description="Research alert timeline — observation signals, not trade recommendations"
      />
      <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
        <Suspense fallback={<LoadingSkeleton variant="list" count={4} />}>
          <AlertsContent searchParams={params} />
        </Suspense>
      </main>
    </>
  );
}
