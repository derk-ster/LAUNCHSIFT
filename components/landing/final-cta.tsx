"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { MagneticWrap } from "@/components/shared/magnetic-wrap";
import { SmoothAnchor } from "@/components/shared/smooth-anchor";

export function FinalCta() {
  return (
    <section className="px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            aria-hidden
            style={{
              background:
                "radial-gradient(ellipse 60% 80% at 80% 50%, color-mix(in srgb, var(--accent) 20%, transparent), transparent)",
            }}
          />

          <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
            <SectionHeading
              eyebrow="Research access"
              title="Watch the signal. Understand the risk."
              description="LaunchSift is being built as a private research tool for early Solana launches."
              className="max-w-xl"
            />

            <div className="flex shrink-0 flex-wrap justify-center gap-4 lg:justify-end">
              <MagneticWrap strength={0.26}>
                <Button asChild size="lg">
                  <Link href="/dashboard">Enter Demo Dashboard</Link>
                </Button>
              </MagneticWrap>
              <MagneticWrap strength={0.16}>
                <Button asChild variant="outline" size="lg">
                  <SmoothAnchor href="#how-it-works">Review the scoring approach</SmoothAnchor>
                </Button>
              </MagneticWrap>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
