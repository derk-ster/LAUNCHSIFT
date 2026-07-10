"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

interface DragProgressProps {
  progress: number;
  className?: string;
  dark?: boolean;
  interactive?: boolean;
  onSeek?: (progress: number) => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

export function DragProgress({
  progress,
  className,
  dark = false,
  interactive = false,
  onSeek,
  onDragStart,
  onDragEnd,
}: DragProgressProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragProgress, setDragProgress] = useState<number | null>(null);

  const displayProgress = dragProgress ?? progress;
  const clamped = Math.max(0, Math.min(1, displayProgress));

  const seekFromClientX = useCallback(
    (clientX: number) => {
      if (!railRef.current) return;
      const rect = railRef.current.getBoundingClientRect();
      const next = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      setDragProgress(next);
      onSeek?.(next);
    },
    [onSeek]
  );

  const endDrag = useCallback(() => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    setDragProgress(null);
    onDragEnd?.();
  }, [onDragEnd]);

  useEffect(() => {
    if (!isDragging) return;

    const onMove = (e: PointerEvent) => seekFromClientX(e.clientX);
    const onUp = () => endDrag();

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [isDragging, seekFromClientX, endDrag]);

  return (
    <div
      ref={railRef}
      className={cn(
        "relative w-full select-none touch-none",
        interactive ? "h-6" : "h-px",
        className
      )}
      data-drag-rail="true"
      data-draggable="true"
      role="slider"
      aria-valuenow={Math.round(clamped * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Carousel progress"
      onPointerDown={(e) => {
        if (!interactive || !onSeek) return;
        e.preventDefault();
        e.stopPropagation();
        isDraggingRef.current = true;
        setIsDragging(true);
        onDragStart?.();
        e.currentTarget.setPointerCapture(e.pointerId);
        seekFromClientX(e.clientX);
      }}
      onLostPointerCapture={() => {
        endDrag();
      }}
    >
      <div
        className={cn(
          "absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 overflow-hidden rounded-full",
          dark ? "bg-text-dark/15" : "bg-border"
        )}
      >
        <div
          className={cn(
            "absolute inset-y-0 left-0 origin-left rounded-full",
            dark ? "bg-text-dark/70" : "bg-accent"
          )}
          style={{ width: `${clamped * 100}%` }}
        />
      </div>

      {interactive && (
        <div
          className={cn(
            "absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border",
            dark
              ? "border-text-dark/40 bg-text-dark"
              : "border-accent/60 bg-accent shadow-[0_0_12px_color-mix(in_srgb,var(--accent)_35%,transparent)]",
            isDragging && "scale-125"
          )}
          style={{ left: `${clamped * 100}%` }}
        />
      )}
    </div>
  );
}
