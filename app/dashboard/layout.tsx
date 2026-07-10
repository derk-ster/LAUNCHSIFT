import { TooltipProvider } from "@/components/ui/tooltip";
import { DashboardSidebar, DashboardMobileNav } from "@/components/dashboard/dashboard-sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
      <div className="flex min-h-screen bg-background">
        <DashboardSidebar />
        <div className="flex min-w-0 flex-1 flex-col pb-16 md:pb-0">
          {children}
        </div>
        <DashboardMobileNav />
      </div>
    </TooltipProvider>
  );
}
