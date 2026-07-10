"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { statBlocks } from "@/data/landing-content";
import { cn } from "@/lib/utils/cn";

export function MetricStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section className="border-y border-border px-5 py-10 sm:px-8 sm:py-12" aria-label="Key metrics">
      <div
        ref={ref}
        className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
      >
        {statBlocks.map((block, i) => (
          <div
            key={block.label}
            className={cn(
              "flex flex-col items-center gap-2 text-center transition-opacity duration-700 sm:items-start sm:text-left",
              isInView ? "opacity-100" : "opacity-0"
            )}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <div className="flex items-baseline justify-center gap-1.5 sm:justify-start">
              <AnimatedCounter
                value={block.value}
                unit={block.unit}
                valueClassName="text-4xl font-semibold text-text-primary sm:text-5xl"
                unitClassName="text-base text-accent"
              />
            </div>
            <p className="max-w-[14rem] text-sm leading-relaxed text-text-muted">{block.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
