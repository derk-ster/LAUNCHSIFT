"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring, motion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { prefersReducedMotion } from "@/lib/utils/accessibility";

interface AnimatedCounterProps {
  value: string;
  unit?: string;
  className?: string;
  valueClassName?: string;
  unitClassName?: string;
}

function parseNumericValue(value: string): number | null {
  const num = Number(value);
  return Number.isNaN(num) ? null : num;
}

export function AnimatedCounter({
  value,
  unit,
  className,
  valueClassName,
  unitClassName,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const parsed = parseNumericValue(value);
  const isRange = value.includes("–") || value.includes("-");
  const [display, setDisplay] = useState(value);
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 80, damping: 20 });
  const shouldAnimate = isInView && !isRange && parsed !== null && !prefersReducedMotion();
  const shown = shouldAnimate ? display : value;

  useEffect(() => {
    if (!shouldAnimate || parsed === null) return;

    motionValue.set(parsed);

    const unsubscribe = spring.on("change", (latest) => {
      setDisplay(String(Math.round(latest)));
    });

    return unsubscribe;
  }, [shouldAnimate, parsed, spring, motionValue]);

  return (
    <span ref={ref} className={cn("inline-flex items-baseline gap-1", className)}>
      <motion.span
        className={cn("font-display tabular-nums", valueClassName)}
        initial={isRange ? { opacity: 0, y: 8 } : false}
        animate={isRange && isInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5 }}
      >
        {shown}
      </motion.span>
      {unit && (
        <span className={cn("text-sm font-medium text-text-muted", unitClassName)}>{unit}</span>
      )}
    </span>
  );
}
