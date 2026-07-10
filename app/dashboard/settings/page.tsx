import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { SettingsForm } from "@/components/dashboard/settings-form";

export default function SettingsPage() {
  return (
    <>
      <DashboardHeader
        title="Settings"
        description="Configure observation windows, alert thresholds, and signal weights"
      />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <SettingsForm />
      </main>
    </>
  );
}
