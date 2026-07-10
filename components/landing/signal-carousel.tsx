"use client";

import { useCallback, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { DragProgress } from "@/components/shared/drag-progress";
import { useEmblaProgressRail } from "@/components/shared/use-embla-progress-rail";
import { useEmblaAutoScrollVisibility } from "@/components/shared/use-embla-auto-scroll-visibility";
import { signalCards, type SignalCategory } from "@/data/landing-content";
import { cn } from "@/lib/utils/cn";
import { prefersReducedMotion } from "@/lib/utils/accessibility";

const categoryVariant: Record<SignalCategory, "negative" | "default" | "accent"> = {
  Risk: "negative",
  Momentum: "default",
  Confidence: "accent",
};

export function SignalCarousel() {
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
        speed: 0.9,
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

  const { progress, seekToProgress, onRailDragStart, onRailDragEnd, stopAutoScroll } =
    useEmblaProgressRail(emblaApi, { resumeAutoScroll: syncAutoScroll });

  const scrollPrev = useCallback(() => {
    stopAutoScroll();
    emblaApi?.scrollPrev();
    syncAutoScroll();
  }, [emblaApi, stopAutoScroll, syncAutoScroll]);

  const scrollNext = useCallback(() => {
    stopAutoScroll();
    emblaApi?.scrollNext();
    syncAutoScroll();
  }, [emblaApi, stopAutoScroll, syncAutoScroll]);

  return (
    <section
      id="signals"
      className="bg-surface-light px-5 pt-8 pb-14 text-text-dark sm:px-8 sm:pt-10 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            dark
            eyebrow="Signals"
            title="What LaunchSift measures."
            description="One score cannot explain an entire launch."
          />
          <div className="flex shrink-0 items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              aria-label="Previous signal"
              className="border-text-dark/20 text-text-dark hover:border-text-dark/40 hover:bg-text-dark/5"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              aria-label="Next signal"
              className="border-text-dark/20 text-text-dark hover:border-text-dark/40 hover:bg-text-dark/5"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden" ref={setViewportRef} data-draggable="true">
          <div className="flex">
            {signalCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  className="min-w-0 shrink-0 flex-[0_0_85%] mr-4 sm:flex-[0_0_45%] sm:mr-6 lg:flex-[0_0_32%]"
                >
                  <article
                    className="flex h-full min-h-[220px] flex-col rounded-[var(--radius-md)] border border-text-dark/10 bg-white/60 p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-text-dark/20 hover:bg-white/80"
                    tabIndex={0}
                  >
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-text-dark/10 bg-surface-light">
                        <Icon className="h-5 w-5 text-text-dark/80" aria-hidden />
                      </div>
                      <Badge
                        variant={categoryVariant[card.category]}
                        className={cn(
                          card.category === "Momentum" &&
                            "border-text-dark/20 bg-text-dark/5 text-text-dark/70"
                        )}
                      >
                        {card.category}
                      </Badge>
                    </div>
                    <h3 className="font-display text-xl font-semibold">{card.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-text-dark/70">
                      {card.description}
                    </p>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        <DragProgress
          progress={progress}
          dark
          interactive
          onSeek={seekToProgress}
          onDragStart={onRailDragStart}
          onDragEnd={onRailDragEnd}
          className="mt-8"
        />
      </div>
    </section>
  );
}
