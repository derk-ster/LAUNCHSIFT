import { FlaskConical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";

interface DemoDataBadgeProps {
  className?: string;
}

export function DemoDataBadge({ className }: DemoDataBadgeProps) {
  return (
    <Badge variant="accent" className={cn("gap-1.5 px-3 py-1", className)}>
      <FlaskConical className="h-3 w-3" aria-hidden />
      Demo Data
    </Badge>
  );
}
