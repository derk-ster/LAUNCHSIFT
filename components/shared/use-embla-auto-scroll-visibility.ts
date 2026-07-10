"use client";

import { useCallback, useEffect, useRef } from "react";
import type { UseEmblaCarouselType } from "embla-carousel-react";
import { prefersReducedMotion } from "@/lib/utils/accessibility";

type EmblaApi = UseEmblaCarouselType[1];

interface UseEmblaAutoScrollVisibilityOptions {
  emblaApi: EmblaApi;
  containerRef: React.RefObject<HTMLElement | null>;
  canAutoPlay?: () => boolean;
}

export function useEmblaAutoScrollVisibility({
  emblaApi,
  containerRef,
  canAutoPlay,
}: UseEmblaAutoScrollVisibilityOptions) {
  const isHoveredRef = useRef(false);
  const isVisibleRef = useRef(true);

  const getAutoScroll = useCallback(() => {
    return emblaApi?.plugins()?.autoScroll as
      | { play: () => void; stop: () => void; isPlaying: () => boolean }
      | undefined;
  }, [emblaApi]);

  const syncAutoScroll = useCallback(() => {
    const autoScroll = getAutoScroll();
    if (!autoScroll || prefersReducedMotion()) return;

    const shouldPlay =
      isVisibleRef.current && !isHoveredRef.current && (canAutoPlay?.() ?? true);

    if (shouldPlay) autoScroll.play();
    else autoScroll.stop();
  }, [canAutoPlay, getAutoScroll]);

  useEffect(() => {
    syncAutoScroll();
  }, [emblaApi, syncAutoScroll]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const onEnter = () => {
      isHoveredRef.current = true;
      syncAutoScroll();
    };
    const onLeave = () => {
      isHoveredRef.current = false;
      syncAutoScroll();
    };

    node.addEventListener("mouseenter", onEnter);
    node.addEventListener("mouseleave", onLeave);

    return () => {
      node.removeEventListener("mouseenter", onEnter);
      node.removeEventListener("mouseleave", onLeave);
    };
  }, [containerRef, syncAutoScroll]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        syncAutoScroll();
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [containerRef, syncAutoScroll]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") syncAutoScroll();
      else getAutoScroll()?.stop();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [getAutoScroll, syncAutoScroll]);

  return { syncAutoScroll, isHoveredRef, isVisibleRef };
}
