"use client";

import { useState } from "react";
import { AlertCircle, Import, Loader2 } from "lucide-react";
import type { WalletImportPreview } from "@/lib/contracts/wallet";
import { isDemoMode } from "@/lib/mock/token-service";
import { importCandidateWallets, previewWalletImport } from "@/lib/mock/wallet-service";
import { parseAddressLines } from "@/lib/utils/solana-address";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DemoBadge } from "@/components/dashboard/demo-badge";

export function CandidateWalletImport() {
  const demoMode = isDemoMode();
  const [addresses, setAddresses] = useState("");
  const [label, setLabel] = useState("");
  const [note, setNote] = useState("");
  const [preview, setPreview] = useState<WalletImportPreview | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePreview = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const parsed = parseAddressLines(addresses);
      const result = await previewWalletImport(parsed);
      setPreview(result);
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async () => {
    if (!preview?.valid.length) return;
    setLoading(true);
    setMessage(null);
    try {
      const result = await importCandidateWallets({
        addresses: preview.valid,
        label: label || undefined,
        privateNote: note || undefined,
      });
      setMessage(result.message);
      if (result.success) {
        setAddresses("");
        setPreview(null);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={demoMode ? "opacity-90" : ""}>
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Import className="h-4 w-4" />
            Import Candidate Wallets
          </CardTitle>
          <DemoBadge size="sm" />
          {demoMode && <Badge variant="warning">Disabled in Demo Mode</Badge>}
        </div>
        <CardDescription>
          Add Solana addresses for observation. Imported wallets start as{" "}
          <strong>Unverified</strong> — never verified until sufficient history is built.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="wallet-addresses">Addresses (one per line or comma-separated)</Label>
          <Textarea
            id="wallet-addresses"
            placeholder="DemoWkt1xKp2nQwR4vKs8yTf3hJc6mB9aE1uG5i"
            value={addresses}
            onChange={(e) => setAddresses(e.target.value)}
            disabled={demoMode}
            className="mt-1.5 font-mono text-xs"
            rows={4}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="wallet-label">Label (optional)</Label>
            <Input
              id="wallet-label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              disabled={demoMode}
              className="mt-1.5"
              placeholder="My watchlist"
            />
          </div>
          <div>
            <Label htmlFor="wallet-note">Private note (optional)</Label>
            <Input
              id="wallet-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              disabled={demoMode}
              className="mt-1.5"
              placeholder="Research notes"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={handlePreview}
            disabled={demoMode || !addresses.trim() || loading}
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Preview
          </Button>
          <Button
            onClick={handleImport}
            disabled={demoMode || !preview?.valid.length || loading}
          >
            Import as Unverified
          </Button>
        </div>

        {preview && (
          <div className="rounded-[var(--radius-sm)] border border-border bg-surface-elevated p-4 text-sm">
            <p className="font-medium">Preview ({preview.total} submitted)</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              <div className="flex min-h-[52px] flex-col justify-center">
                <span className="text-positive">{preview.valid.length} valid</span>
                {preview.valid.length > 0 && (
                  <ul className="mt-1 font-mono text-[10px] text-text-muted">
                    {preview.valid.slice(0, 3).map((a) => (
                      <li key={a}>{a.slice(0, 8)}…</li>
                    ))}
                    {preview.valid.length > 3 && <li>+{preview.valid.length - 3} more</li>}
                  </ul>
                )}
              </div>
              <div className="flex min-h-[52px] flex-col justify-center">
                <span className="text-negative">{preview.invalid.length} invalid</span>
              </div>
              <div className="flex min-h-[52px] flex-col justify-center">
                <span className="text-warning">{preview.duplicates.length} duplicates</span>
              </div>
            </div>
          </div>
        )}

        {message && (
          <div className="flex items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-surface-elevated p-3 text-sm">
            <AlertCircle className="h-4 w-4 shrink-0 text-warning" />
            <span className="text-text-muted">{message}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
