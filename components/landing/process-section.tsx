"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { SectionHeading } from "@/components/shared/section-heading";
import { processSteps } from "@/data/landing-content";
import { smoothScrollToProgress } from "@/lib/utils/smooth-scroll";
import { cn } from "@/lib/utils/cn";

const PROCESS_STEP_VH = 80;
const PROCESS_SCROLL_VH = processSteps.length * PROCESS_STEP_VH;

function stepIndexFromProgress(progress: number) {
  if (progress >= 0.995) return processSteps.length - 1;
  const clamped = Math.max(0, Math.min(1, progress));
  return Math.min(
    processSteps.length - 1,
    Math.floor(clamped * processSteps.length)
  );
}

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const index = stepIndexFromProgress(latest);
    setActiveStep((prev) => (prev === index ? prev : index));
  });

  const scrollToStep = (index: number) => {
    if (!containerRef.current) return;
    const progress = (index + 0.5) / processSteps.length;
    smoothScrollToProgress(containerRef.current, progress);
  };

  return (
    <section id="how-it-works" className="relative px-5 pt-12 pb-6 sm:px-8 sm:pt-16 sm:pb-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Process"
          title="From detection to alert in four stages."
          description="LaunchSift watches new Solana launches, filters obvious risk, compares real activity, and only surfaces findings that meet your criteria."
          className="mb-8 lg:mb-10"
        />

        <div
          ref={containerRef}
          className="relative"
          style={{ height: `${PROCESS_SCROLL_VH}vh` }}
        >
          <div className="sticky top-0 flex min-h-[55svh] items-center py-4 sm:min-h-[50svh] sm:py-6">
            <div className="grid w-full gap-8 lg:grid-cols-[1fr_2fr] lg:gap-12">
              {/* Vertical progress rail */}
              <div className="hidden lg:flex lg:flex-col lg:justify-center">
                <div className="relative ml-4 h-48 w-px bg-border">
                  <motion.div
                    className="absolute inset-x-0 top-0 w-px origin-top bg-accent"
                    style={{ height: progressHeight }}
                  />
                  {processSteps.map((s, i) => (
                    <button
                      key={s.number}
                      type="button"
                      className="absolute left-1/2 -translate-x-1/2"
                      style={{ top: `${(i / (processSteps.length - 1)) * 100}%` }}
                      onClick={() => scrollToStep(i)}
                      aria-label={`Step ${s.number}: ${s.label}`}
                      aria-current={i === activeStep ? "step" : undefined}
                    >
                      <span
                        className={cn(
                          "flex h-3 w-3 -translate-y-1/2 items-center justify-center rounded-full border transition-colors duration-300",
                          i <= activeStep
                            ? "border-accent bg-accent"
                            : "border-border bg-background"
                        )}
                      />
                    </button>
                  ))}
                </div>
                <div className="mt-8 space-y-2">
                  {processSteps.map((s, i) => (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => scrollToStep(i)}
                      className={cn(
                        "block text-left font-mono text-xs uppercase tracking-[0.15em] transition-colors duration-300",
                        i === activeStep ? "text-accent" : "text-text-muted hover:text-text-primary"
                      )}
                    >
                      {s.number} · {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active step content */}
              <div className="flex min-h-[300px] flex-col justify-center sm:min-h-[320px]">
                {/* Mobile step indicators */}
                <div className="mb-5 flex gap-2 lg:hidden">
                  {processSteps.map((s, i) => (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => scrollToStep(i)}
                      className={cn(
                        "h-1 flex-1 rounded-full transition-colors duration-300",
                        i <= activeStep ? "bg-accent" : "bg-border"
                      )}
                      aria-label={`Step ${s.number}: ${s.label}`}
                    />
                  ))}
                </div>

                <div className="relative">
                  {processSteps.map((step, i) => (
                    <motion.div
                      key={step.number}
                      aria-hidden={i !== activeStep}
                      className={cn(
                        "rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8",
                        i === activeStep
                          ? "relative z-10"
                          : "pointer-events-none absolute inset-0 z-0"
                      )}
                      initial={false}
                      animate={{
                        opacity: i === activeStep ? 1 : 0,
                        y: i === activeStep ? 0 : i < activeStep ? -10 : 10,
                      }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="font-mono text-sm text-accent">{step.number}</p>
                      <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
                        {step.label}
                      </p>
                      <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
                        {step.text}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {step.signals.map((signal) => (
                          <li
                            key={signal}
                            className="rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-xs text-text-muted"
                          >
                            {signal}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
