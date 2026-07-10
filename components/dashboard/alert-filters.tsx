"use client";

import { useCallback, useTransition } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import type { AlertType } from "@/lib/contracts/alert";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DemoBadge } from "@/components/dashboard/demo-badge";

const alertTypes: { value: AlertType; label: string }[] = [
  { value: "watch", label: "Watch" },
  { value: "strong_activity", label: "Strong Activity" },
  { value: "high_risk", label: "High Risk" },
  { value: "data_updated", label: "Data Updated" },
];

export function AlertFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const activeTypes = searchParams.get("types")?.split(",").filter(Boolean) ?? [];

  const updateParam = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      startTransition(() => router.push(`${pathname}?${params.toString()}`));
    },
    [router, pathname, searchParams]
  );

  const toggleType = (type: AlertType) => {
    const next = activeTypes.includes(type)
      ? activeTypes.filter((t) => t !== type)
      : [...activeTypes, type];
    updateParam("types", next.length ? next.join(",") : null);
  };

  const clearFilters = () => {
    startTransition(() => router.push(pathname));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium">Filter alerts</span>
        <DemoBadge size="sm" />
        {(activeTypes.length > 0 || searchParams.get("search")) && (
          <Button variant="ghost" size="sm" onClick={clearFilters} disabled={isPending}>
            <X className="h-3 w-3" />
            Clear
          </Button>
        )}
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
        <Input
          placeholder="Search token name or symbol…"
          className="pl-9"
          defaultValue={searchParams.get("search") ?? ""}
          onChange={(e) => updateParam("search", e.target.value || null)}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {alertTypes.map(({ value, label }) => (
          <button key={value} type="button" onClick={() => toggleType(value)}>
            <Badge
              variant={activeTypes.includes(value) ? "accent" : "outline"}
              className="cursor-pointer"
            >
              {label}
            </Badge>
          </button>
        ))}
      </div>
    </div>
  );
}
