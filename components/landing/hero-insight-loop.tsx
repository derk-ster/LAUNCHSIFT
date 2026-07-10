"use client";

import { useCallback, useRef } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { ArrowUpRight } from "lucide-react";
import type { HeroInsightCard } from "@/data/landing-content";
import { heroInsightCards } from "@/data/landing-content";
import { DragProgress } from "@/components/shared/drag-progress";
import { SmoothAnchor } from "@/components/shared/smooth-anchor";
import { useEmblaProgressRail } from "@/components/shared/use-embla-progress-rail";
import { useEmblaAutoScrollVisibility } from "@/components/shared/use-embla-auto-scroll-visibility";
import { cn } from "@/lib/utils/cn";
import { prefersReducedMotion } from "@/lib/utils/accessibility";

const AUTO_SCROLL_SPEED = 1.35;

function InsightCard({
  label,
  title,
  text,
  href,
  className,
}: HeroInsightCard & { className?: string }) {
  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{label}</p>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-text-muted transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
          aria-hidden
        />
      </div>
      <p className="mt-2 font-display text-base font-semibold leading-snug sm:text-lg">{title}</p>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">{text}</p>
    </>
  );

  const cardClass = cn(
    "group flex h-full min-h-[128px] flex-col justify-center rounded-[var(--radius-md)] border border-border bg-surface/75 p-4 backdrop-blur-sm sm:min-h-[136px] sm:p-5",
    "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "hover:border-accent/35 hover:bg-surface-elevated/90 hover:shadow-[0_8px_32px_rgba(0,0,0,0.25)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
    className
  );

  if (href.startsWith("/#") || href.startsWith("#")) {
    return (
      <SmoothAnchor href={href} className={cardClass}>
        {inner}
      </SmoothAnchor>
    );
  }

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cardClass}>
        {inner}
      </Link>
    );
  }

  return (
    <a href={href} className={cardClass}>
      {inner}
    </a>
  );
}

export function HeroInsightLoop() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: true,
      containScroll: false,
    },
    [
      AutoScroll({
        speed: AUTO_SCROLL_SPEED,
        startDelay: 0,
        direction: "forward",
        playOnInit: !prefersReducedMotion(),
        stopOnInteraction: false,
        stopOnMouseEnter: false,
        stopOnFocusIn: false,
      }),
    ]
  );

  const setViewportRef = useCallback(
    (node: HTMLDivElement | null) => {
      carouselRef.current = node;
      emblaRef(node);
    },
    [emblaRef]
  );

  const { syncAutoScroll } = useEmblaAutoScrollVisibility({
    emblaApi,
    containerRef: carouselRef,
  });

  const { progress, seekToProgress, onRailDragStart, onRailDragEnd } = useEmblaProgressRail(
    emblaApi,
    { resumeAutoScroll: syncAutoScroll }
  );

  return (
    <div className="mt-8 w-full max-w-3xl">
      <div className="overflow-hidden px-1" ref={setViewportRef} data-draggable="true">
        <div className="flex">
          {heroInsightCards.map((card) => (
            <div
              key={card.id}
              className="min-w-0 shrink-0 flex-[0_0_88%] mr-4 sm:flex-[0_0_72%] md:flex-[0_0_58%] lg:flex-[0_0_48%]"
            >
              <InsightCard {...card} />
            </div>
          ))}
        </div>
      </div>

      <DragProgress
        progress={progress}
        interactive
        onSeek={seekToProgress}
        onDragStart={onRailDragStart}
        onDragEnd={onRailDragEnd}
        className="mt-4 max-w-md mx-auto"
      />
    </div>
  );
}

export { InsightCard };
