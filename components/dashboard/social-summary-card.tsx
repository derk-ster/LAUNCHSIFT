import type { SocialSnapshot } from "@/lib/contracts/token";
import { MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { formatRelativeTime } from "@/lib/utils/formatting";
import { cn } from "@/lib/utils/cn";

const sentimentVariant: Record<
  SocialSnapshot["sentiment"],
  "default" | "positive" | "warning" | "negative"
> = {
  neutral: "default",
  mixed: "warning",
  positive: "positive",
  negative: "negative",
};

interface SocialSummaryCardProps {
  social: SocialSnapshot;
  className?: string;
}

export function SocialSummaryCard({ social, className }: SocialSummaryCardProps) {
  return (
    <Card className={cn(className)}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4 text-accent" />
            <CardTitle className="text-base">Social Activity</CardTitle>
          </div>
          <DemoBadge size="sm" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={sentimentVariant[social.sentiment]}>{social.sentiment}</Badge>
          <span className="text-sm text-text-muted">
            {social.mentionCount} mentions · {formatRelativeTime(social.recordedAt)}
          </span>
        </div>

        <p className="mt-3 text-sm text-text-primary">{social.summary}</p>

        {social.sources.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {social.sources.map((source) => (
              <Badge key={source} variant="outline">
                {source}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
