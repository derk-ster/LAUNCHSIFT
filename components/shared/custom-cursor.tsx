"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { isFinePointer, prefersReducedMotion } from "@/lib/utils/accessibility";

function isTextInput(target: HTMLElement | null): boolean {
  return !!target?.closest("input, textarea, select, [contenteditable='true']");
}

function isDraggableSurface(target: HTMLElement | null): boolean {
  return !!target?.closest(
    "[data-draggable='true'], [data-drag-rail='true'], [role='slider'], .embla"
  );
}

function isInteractive(target: HTMLElement | null): boolean {
  return !!target?.closest(
    "a, button, [role='button'], input[type='range'], label, [data-magnetic='true']"
  );
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 600, damping: 28, mass: 0.2 });
  const ringY = useSpring(dotY, { stiffness: 600, damping: 28, mass: 0.2 });
  const scale = useMotionValue(1);
  const ringScale = useMotionValue(1);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return;

    const frame = requestAnimationFrame(() => setEnabled(true));
    const root = document.documentElement;
    root.classList.add("custom-cursor-active");

    const updateCursorState = (target: HTMLElement | null) => {
      if (isTextInput(target)) {
        scale.set(1);
        ringScale.set(1);
        return;
      }

      const dragging = isDraggingRef.current || isDraggableSurface(target);

      if (dragging) {
        scale.set(0.6);
        ringScale.set(1.4);
      } else if (isInteractive(target)) {
        scale.set(1);
        ringScale.set(1.6);
      } else {
        scale.set(1);
        ringScale.set(1);
      }
    };

    const updateFromPointer = (clientX: number, clientY: number) => {
      dotX.set(clientX);
      dotY.set(clientY);
      const target = document.elementFromPoint(clientX, clientY) as HTMLElement | null;
      updateCursorState(target);
    };

    const onPointerMove = (e: PointerEvent) => {
      updateFromPointer(e.clientX, e.clientY);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isTextInput(e.target as HTMLElement)) return;
      isDraggingRef.current = true;
      root.classList.add("custom-cursor-dragging");
      updateFromPointer(e.clientX, e.clientY);
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
      root.classList.remove("custom-cursor-dragging");
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("pointercancel", onPointerUp, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("custom-cursor-active", "custom-cursor-dragging");
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointercancel", onPointerUp);
    };
  }, [dotX, dotY, scale, ringScale]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9998] hidden md:block"
      aria-hidden="true"
    >
      <motion.div
        className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
        style={{ left: dotX, top: dotY, scale }}
      />
      <motion.div
        className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/60"
        style={{ left: ringX, top: ringY, scale: ringScale }}
      />
    </div>
  );
}
