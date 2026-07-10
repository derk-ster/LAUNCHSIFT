"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { UseEmblaCarouselType } from "embla-carousel-react";
import { prefersReducedMotion } from "@/lib/utils/accessibility";

type EmblaApi = UseEmblaCarouselType[1];

interface UseEmblaProgressRailOptions {
  canAutoPlay?: () => boolean;
  resumeAutoScroll?: () => void;
}

function progressToLocation(progress: number, limit: { max: number; length: number }) {
  const clamped = Math.max(0, Math.min(1, progress));
  return limit.max - clamped * limit.length;
}

export function useEmblaProgressRail(
  emblaApi: EmblaApi,
  options: UseEmblaProgressRailOptions = {}
) {
  const { canAutoPlay, resumeAutoScroll } = options;
  const [progress, setProgress] = useState(0);
  const isRailDraggingRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const getAutoScroll = useCallback(() => {
    return emblaApi?.plugins()?.autoScroll as
      | { play: () => void; stop: () => void }
      | undefined;
  }, [emblaApi]);

  const stopAutoScroll = useCallback(() => {
    getAutoScroll()?.stop();
  }, [getAutoScroll]);

  const playAutoScroll = useCallback(() => {
    if (resumeAutoScroll) {
      resumeAutoScroll();
      return;
    }
    if (prefersReducedMotion()) return;
    if (canAutoPlay && !canAutoPlay()) return;
    getAutoScroll()?.play();
  }, [canAutoPlay, getAutoScroll, resumeAutoScroll]);

  const seekToProgress = useCallback(
    (value: number) => {
      if (!emblaApi) return;

      const engine = emblaApi.internalEngine();
      const {
        limit,
        location,
        target,
        previousLocation,
        offsetLocation,
        scrollBody,
        animation,
        translate,
      } = engine;
      const absolute = progressToLocation(value, limit);

      stopAutoScroll();
      scrollBody.useDuration(0).useFriction(0);
      location.set(absolute);
      previousLocation.set(absolute);
      target.set(absolute);
      offsetLocation.set(absolute);
      translate.to(absolute);
      animation.stop();
    },
    [emblaApi, stopAutoScroll]
  );

  const onRailDragStart = useCallback(() => {
    isRailDraggingRef.current = true;
    stopAutoScroll();
  }, [stopAutoScroll]);

  const onRailDragEnd = useCallback(() => {
    isRailDraggingRef.current = false;
    if (emblaApi) {
      setProgress(emblaApi.scrollProgress());
    }
    playAutoScroll();
  }, [emblaApi, playAutoScroll]);

  useEffect(() => {
    if (!emblaApi) return;

    const syncProgress = () => {
      if (isRailDraggingRef.current) return;
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setProgress(emblaApi.scrollProgress());
      });
    };

    const onCarouselPointerDown = () => stopAutoScroll();
    const onCarouselPointerUp = () => {
      if (!isRailDraggingRef.current) playAutoScroll();
    };

    syncProgress();
    emblaApi.on("scroll", syncProgress);
    emblaApi.on("reInit", syncProgress);
    emblaApi.on("pointerDown", onCarouselPointerDown);
    emblaApi.on("pointerUp", onCarouselPointerUp);

    return () => {
      emblaApi.off("scroll", syncProgress);
      emblaApi.off("reInit", syncProgress);
      emblaApi.off("pointerDown", onCarouselPointerDown);
      emblaApi.off("pointerUp", onCarouselPointerUp);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [emblaApi, stopAutoScroll, playAutoScroll]);

  return {
    progress,
    seekToProgress,
    onRailDragStart,
    onRailDragEnd,
    stopAutoScroll,
    playAutoScroll,
  };
}
