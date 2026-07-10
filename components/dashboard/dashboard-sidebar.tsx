"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  Bell,
  ChevronLeft,
  LayoutDashboard,
  Radar,
  Settings,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useDashboardStore } from "@/store/dashboard-store";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/wallets", label: "Wallets", icon: Wallet },
  { href: "/dashboard/alerts", label: "Alerts", icon: Bell },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useDashboardStore();

  return (
    <TooltipProvider delayDuration={0}>
      <motion.aside
        initial={false}
        animate={{ width: sidebarCollapsed ? 72 : 240 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:flex h-full shrink-0 flex-col border-r border-border bg-surface"
      >
        <div className={cn("flex items-center gap-3 border-b border-border p-4", sidebarCollapsed && "justify-center")}>
          {!sidebarCollapsed && (
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <Link href="/dashboard" className="font-display text-lg font-bold tracking-tight text-text-primary">
                LaunchSift
              </Link>
              <DemoBadge size="sm" />
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <ChevronLeft className={cn("h-4 w-4 transition-transform", sidebarCollapsed && "rotate-180")} />
          </Button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3">
          {navItems.map((item) => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            const link = (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent/10 text-accent"
                    : "text-text-muted hover:bg-surface-elevated hover:text-text-primary",
                  sidebarCollapsed && "justify-center px-2"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {!sidebarCollapsed && <span>{item.label}</span>}
              </Link>
            );

            if (sidebarCollapsed) {
              return (
                <Tooltip key={item.href}>
                  <TooltipTrigger asChild>{link}</TooltipTrigger>
                  <TooltipContent side="right">{item.label}</TooltipContent>
                </Tooltip>
              );
            }
            return link;
          })}
        </nav>

        {!sidebarCollapsed && (
          <div className="border-t border-border p-4">
            <div className="flex items-center gap-2 rounded-[var(--radius-sm)] bg-surface-elevated px-3 py-2">
              <Radar className="h-4 w-4 text-accent" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-text-primary">Research Mode</p>
                <p className="truncate text-[10px] text-text-muted">Observation only — no trading</p>
              </div>
            </div>
          </div>
        )}
      </motion.aside>
    </TooltipProvider>
  );
}

export function DashboardMobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-border bg-surface md:hidden">
      {navItems.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 py-3 text-[10px] font-medium",
              active ? "text-accent" : "text-text-muted"
            )}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
