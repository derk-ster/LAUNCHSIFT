import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";

interface DemoBadgeProps {
  className?: string;
  size?: "sm" | "default";
}

export function DemoBadge({ className, size = "default" }: DemoBadgeProps) {
  return (
    <Badge
      variant="accent"
      className={cn(
        "font-mono uppercase tracking-wider",
        size === "sm" && "px-2 py-0 text-[10px]",
        className
      )}
    >
      Demo Data
    </Badge>
  );
}
