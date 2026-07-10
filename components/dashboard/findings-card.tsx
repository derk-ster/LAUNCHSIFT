import type { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SparseContent } from "@/components/shared/sparse-content";
import { cn } from "@/lib/utils/cn";

interface FindingsCardProps {
  title: string;
  icon: LucideIcon;
  tone: "positive" | "warning";
  items: string[];
  emptyMessage: string;
  className?: string;
  variant?: "dashboard" | "preview";
}

const toneClasses = {
  positive: {
    title: "text-positive",
    item: "text-text-primary",
    previewItem: "rounded-lg border border-positive/20 bg-positive/5 px-3 py-2 text-sm text-text-primary",
  },
  warning: {
    title: "text-warning",
    item: "text-text-primary",
    previewItem: "rounded-lg border border-negative/20 bg-negative/5 px-3 py-2 text-sm text-text-primary",
  },
} as const;

export function FindingsCard({
  title,
  icon: Icon,
  tone,
  items,
  emptyMessage,
  className,
  variant = "dashboard",
}: FindingsCardProps) {
  const styles = toneClasses[tone];
  const hasItems = items.length > 0;

  return (
    <Card className={cn("flex h-full flex-col", className)}>
      <CardHeader className="pb-3">
        <CardTitle className={cn("flex items-center gap-2 text-base", styles.title)}>
          <Icon className="h-4 w-4 shrink-0" aria-hidden />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className={cn("flex flex-1 flex-col", hasItems ? "justify-start" : "justify-center")}>
        <SparseContent
          isEmpty={!hasItems}
          emptyMessage={emptyMessage}
          minHeight="min-h-[140px]"
          className="w-full"
        >
          {variant === "preview" ? (
            <ul className="space-y-1.5">
              {items.map((item) => (
                <li key={item} className={styles.previewItem}>
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="space-y-2 text-sm">
              {items.map((item) => (
                <li key={item} className={styles.item}>
                  · {item}
                </li>
              ))}
            </ul>
          )}
        </SparseContent>
      </CardContent>
    </Card>
  );
}
