"use client";

import { useEffect } from "react";
import { useScroll } from "motion/react";
import { useSceneStore } from "@/store/scene-store";
import { CustomCursor } from "@/components/shared/custom-cursor";
import { LandingHeader } from "@/components/landing/landing-header";
import { HeroSection } from "@/components/landing/hero-section";
import { ProcessSection } from "@/components/landing/process-section";
import { SignalCarousel } from "@/components/landing/signal-carousel";
import { MetricStrip } from "@/components/landing/metric-strip";
import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { FinalCta } from "@/components/landing/final-cta";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LaunchScene } from "@/components/three/launch-scene";

export function LandingPageClient() {
  const setScrollProgress = useSceneStore((s) => s.setScrollProgress);
  const reducedMotion = useSceneStore((s) => s.reducedMotion);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      setScrollProgress(Math.max(0, Math.min(1, v)));
    });
    return () => unsubscribe();
  }, [scrollYProgress, setScrollProgress]);

  return (
    <>
      <CustomCursor />
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <LaunchScene className="h-full w-full" />
      </div>
      <LandingHeader />
      <main id="main-content">
        <HeroSection />
        <ProcessSection />
        <section aria-labelledby="signals-heading">
          <SignalCarousel />
          <MetricStrip />
        </section>
        <section id="dashboard-preview" aria-labelledby="preview-heading">
          <DashboardPreview />
        </section>
        <FinalCta />
      </main>
      <LandingFooter />
      {reducedMotion && (
        <p className="sr-only">Reduced motion mode is active. Decorative animations are minimized.</p>
      )}
    </>
  );
}
