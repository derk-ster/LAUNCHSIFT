import Link from "next/link";
import { Lock, Radar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoBadge } from "@/components/dashboard/demo-badge";

export default function LoginPage() {
  return (
    <div className="flex min-h-full flex-1 items-center justify-center bg-background p-6">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
            <Lock className="h-6 w-6 text-accent" />
          </div>
          <div className="flex items-center justify-center gap-2">
            <CardTitle className="font-display text-2xl">LaunchSift</CardTitle>
            <DemoBadge size="sm" />
          </div>
          <CardDescription>
            Private access required. Authentication backend is not connected in this preview.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-[var(--radius-sm)] border border-border bg-surface-elevated p-4 text-sm text-text-muted">
            <p>
              This is a placeholder login screen. In production, wallet or credential-based
              authentication would gate access to the research dashboard.
            </p>
          </div>
          <Button asChild className="w-full">
            <Link href="/dashboard">
              <Radar className="h-4 w-4" />
              Continue to Demo Dashboard
            </Link>
          </Button>
          <p className="text-center text-xs text-text-muted">
            Observation and research only — no trading actions
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
