"use client";

import { useCallback, useTransition } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { DemoBadge } from "@/components/dashboard/demo-badge";

interface FilterBarProps {
  showSort?: boolean;
  showAlertOnly?: boolean;
  className?: string;
}

export function FilterBar({ showSort = true, showAlertOnly = true, className }: FilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const updateParam = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`);
      });
    },
    [router, pathname, searchParams]
  );

  const clearFilters = () => {
    startTransition(() => router.push(pathname));
  };

  const hasFilters = Array.from(searchParams.keys()).length > 0;

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <SlidersHorizontal className="h-4 w-4 text-text-muted" />
        <span className="text-sm font-medium text-text-primary">Filters</span>
        <DemoBadge size="sm" />
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters} disabled={isPending}>
            <X className="h-3 w-3" />
            Clear
          </Button>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
        <div className="relative sm:col-span-2">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <Input
            placeholder="Search name, symbol, address…"
            className="pl-9"
            defaultValue={searchParams.get("search") ?? ""}
            onChange={(e) => updateParam("search", e.target.value || null)}
          />
        </div>

        <div>
          <Label className="sr-only">Risk min</Label>
          <Input
            type="number"
            placeholder="Risk min"
            min={0}
            max={100}
            defaultValue={searchParams.get("riskMin") ?? ""}
            onChange={(e) => updateParam("riskMin", e.target.value || null)}
          />
        </div>

        <div>
          <Label className="sr-only">Risk max</Label>
          <Input
            type="number"
            placeholder="Risk max"
            min={0}
            max={100}
            defaultValue={searchParams.get("riskMax") ?? ""}
            onChange={(e) => updateParam("riskMax", e.target.value || null)}
          />
        </div>

        <div>
          <Label className="sr-only">Momentum min</Label>
          <Input
            type="number"
            placeholder="Momentum min"
            min={0}
            max={100}
            defaultValue={searchParams.get("momentumMin") ?? ""}
            onChange={(e) => updateParam("momentumMin", e.target.value || null)}
          />
        </div>

        <div>
          <Label className="sr-only">Age max (min)</Label>
          <Input
            type="number"
            placeholder="Max age (min)"
            min={0}
            defaultValue={searchParams.get("ageMax") ?? ""}
            onChange={(e) => updateParam("ageMax", e.target.value || null)}
          />
        </div>

        {showSort && (
          <Select
            value={searchParams.get("sortBy") ?? "age"}
            onValueChange={(v) => updateParam("sortBy", v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="age">Age</SelectItem>
              <SelectItem value="risk">Risk</SelectItem>
              <SelectItem value="momentum">Momentum</SelectItem>
              <SelectItem value="confidence">Confidence</SelectItem>
              <SelectItem value="marketCap">Market cap</SelectItem>
              <SelectItem value="liquidity">Liquidity</SelectItem>
            </SelectContent>
          </Select>
        )}

        {showSort && (
          <Select
            value={searchParams.get("sortDir") ?? "desc"}
            onValueChange={(v) => updateParam("sortDir", v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Direction" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="desc">Descending</SelectItem>
              <SelectItem value="asc">Ascending</SelectItem>
            </SelectContent>
          </Select>
        )}

        {showAlertOnly && (
          <div className="flex items-center gap-2">
            <Switch
              id="alert-only"
              checked={searchParams.get("alertOnly") === "true"}
              onCheckedChange={(checked) => updateParam("alertOnly", checked ? "true" : null)}
            />
            <Label htmlFor="alert-only" className="text-sm text-text-muted">
              Alerts only
            </Label>
          </div>
        )}
      </div>
    </div>
  );
}
