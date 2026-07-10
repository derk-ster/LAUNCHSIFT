"use client";

import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import type { UserSettings } from "@/lib/contracts/settings";
import { DEFAULT_SETTINGS } from "@/lib/contracts/settings";
import { getUserSettings, updateUserSettings } from "@/lib/mock/settings-service";
import { DemoBadge } from "@/components/dashboard/demo-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";

export function SettingsForm() {
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    getUserSettings().then(setSettings);
  }, []);

  const update = <K extends keyof UserSettings>(key: K, value: UserSettings[K]) => {
    setSettings((s) => (s ? { ...s, [key]: value } : s));
  };

  const updateWeight = (key: keyof UserSettings["signalWeights"], value: number) => {
    setSettings((s) =>
      s ? { ...s, signalWeights: { ...s.signalWeights, [key]: value } } : s
    );
  };

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    setMessage(null);
    try {
      await updateUserSettings(settings);
      setMessage("Settings saved to local storage.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    setMessage("Reset to defaults — save to persist.");
  };

  if (!settings) return <LoadingSkeleton variant="page" />;

  const weightTotal = Object.values(settings.signalWeights).reduce((a, b) => a + b, 0);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <DemoBadge />
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleReset}>
            Reset defaults
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save settings
          </Button>
        </div>
      </div>

      {message && (
        <p className="rounded-[var(--radius-sm)] border border-border bg-surface-elevated px-4 py-2 text-sm text-text-muted">
          {message}
        </p>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Observation Window</CardTitle>
          <CardDescription>How long tokens are observed before scoring</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div>
            <Label htmlFor="obs-min">Minimum (minutes)</Label>
            <Input
              id="obs-min"
              type="number"
              min={5}
              max={60}
              value={settings.observationMinMinutes}
              onChange={(e) => update("observationMinMinutes", Number(e.target.value))}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="obs-pref-min">Preferred min</Label>
            <Input
              id="obs-pref-min"
              type="number"
              min={5}
              max={60}
              value={settings.observationPreferredMin}
              onChange={(e) => update("observationPreferredMin", Number(e.target.value))}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="obs-pref-max">Preferred max</Label>
            <Input
              id="obs-pref-max"
              type="number"
              min={5}
              max={60}
              value={settings.observationPreferredMax}
              onChange={(e) => update("observationPreferredMax", Number(e.target.value))}
              className="mt-1.5"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Alert Thresholds</CardTitle>
          <CardDescription>Conditions for generating research alerts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="flex justify-between">
              <Label>Max risk score</Label>
              <span className="text-sm text-accent">{settings.alertMaxRisk}</span>
            </div>
            <Slider
              value={[settings.alertMaxRisk]}
              min={0}
              max={100}
              step={1}
              onValueChange={([v]) => update("alertMaxRisk", v)}
              className="mt-2"
            />
          </div>
          <div>
            <div className="flex justify-between">
              <Label>Min momentum</Label>
              <span className="text-sm text-accent">{settings.alertMinMomentum}</span>
            </div>
            <Slider
              value={[settings.alertMinMomentum]}
              min={0}
              max={100}
              step={1}
              onValueChange={([v]) => update("alertMinMomentum", v)}
              className="mt-2"
            />
          </div>
          <div>
            <div className="flex justify-between">
              <Label>Min confidence</Label>
              <span className="text-sm text-accent">{settings.alertMinConfidence}</span>
            </div>
            <Slider
              value={[settings.alertMinConfidence]}
              min={0}
              max={100}
              step={1}
              onValueChange={([v]) => update("alertMinConfidence", v)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="alert-liq">Min liquidity (USD)</Label>
            <Input
              id="alert-liq"
              type="number"
              min={0}
              value={settings.alertMinLiquidity}
              onChange={(e) => update("alertMinLiquidity", Number(e.target.value))}
              className="mt-1.5"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Signal Weights</CardTitle>
          <CardDescription>
            Relative importance of each signal category (total: {weightTotal})
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {(
            Object.entries(settings.signalWeights) as [
              keyof UserSettings["signalWeights"],
              number,
            ][]
          ).map(([key, value]) => (
            <div key={key}>
              <div className="flex justify-between capitalize">
                <Label>{key.replace(/([A-Z])/g, " $1").trim()}</Label>
                <span className="text-sm text-accent">{value}</span>
              </div>
              <Slider
                value={[value]}
                min={0}
                max={100}
                step={5}
                onValueChange={([v]) => updateWeight(key, v)}
                className="mt-2"
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Notifications</CardTitle>
          <CardDescription>Alert delivery channels (demo — not connected)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {(
            [
              ["telegramEnabled", "Telegram"],
              ["discordEnabled", "Discord"],
              ["emailEnabled", "Email"],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="flex items-center justify-between">
              <Label htmlFor={key}>{label}</Label>
              <Switch
                id={key}
                checked={settings[key]}
                onCheckedChange={(v) => update(key, v)}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Wallet Tracking</CardTitle>
          <CardDescription>Candidate wallet observation settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="wallet-tracking">Enable wallet tracking</Label>
            <Switch
              id="wallet-tracking"
              checked={settings.walletTrackingEnabled}
              onCheckedChange={(v) => update("walletTrackingEnabled", v)}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="manual-imports">Allow manual imports</Label>
            <Switch
              id="manual-imports"
              checked={settings.allowManualImports}
              onCheckedChange={(v) => update("allowManualImports", v)}
            />
          </div>
          <Separator />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="min-sample">Min sample size</Label>
              <Input
                id="min-sample"
                type="number"
                min={1}
                max={100}
                value={settings.walletMinSampleSize}
                onChange={(e) => update("walletMinSampleSize", Number(e.target.value))}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="min-confidence">Min confidence for label</Label>
              <Input
                id="min-confidence"
                type="number"
                min={0}
                max={100}
                value={settings.walletMinConfidenceForLabel}
                onChange={(e) =>
                  update("walletMinConfidenceForLabel", Number(e.target.value))
                }
                className="mt-1.5"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
