"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { MagneticWrap } from "@/components/shared/magnetic-wrap";
import { SmoothAnchor } from "@/components/shared/smooth-anchor";
import { HeroInsightLoop } from "@/components/landing/hero-insight-loop";
import { fadeUp, motionDurations, motionEasings } from "@/lib/utils/motion";

export function HeroSection() {
  return (
    <section className="relative px-5 pb-10 pt-[calc(4.5rem+2vh)] sm:px-8 sm:pb-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionDurations.slow, ease: motionEasings.out }}
          className="font-display text-[clamp(2.5rem,10vw,6.5rem)] font-bold leading-none tracking-[0.11em] text-text-primary"
        >
          LAUNCHSIFT
        </motion.h1>

        <motion.p
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="mt-3 font-display text-lg font-semibold text-accent sm:text-xl"
        >
          New launches, filtered.
        </motion.p>

        <motion.p
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={{ ...fadeUp.transition, delay: 0.15 }}
          className="mt-3 max-w-xl text-balance text-sm leading-relaxed text-text-muted sm:text-base"
        >
          A private Solana research dashboard that separates early momentum from obvious risk.
        </motion.p>

        <motion.div
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={{ ...fadeUp.transition, delay: 0.25 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticWrap strength={0.28}>
            <Button asChild size="lg" data-magnetic="true">
              <Link href="/dashboard">View Demo Dashboard</Link>
            </Button>
          </MagneticWrap>
          <MagneticWrap strength={0.18}>
            <Button asChild variant="outline" size="lg" data-magnetic="true">
              <SmoothAnchor href="#how-it-works">See How It Works</SmoothAnchor>
            </Button>
          </MagneticWrap>
        </motion.div>

        <motion.div
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={{ ...fadeUp.transition, delay: 0.35 }}
          className="flex w-full justify-center"
        >
          <HeroInsightLoop />
        </motion.div>
      </div>
    </section>
  );
}
