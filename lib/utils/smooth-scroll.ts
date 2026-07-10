import type { MouseEvent } from "react";
import { prefersReducedMotion } from "@/lib/utils/accessibility";

const HEADER_OFFSET = 72;

export function smoothScrollToElement(element: HTMLElement) {
  const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);

  if (prefersReducedMotion()) {
    window.scrollTo({ top });
    return;
  }

  window.scrollTo({ top, behavior: "smooth" });
}

export function smoothScrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  if (!id) return;
  const element = document.getElementById(id);
  if (element) smoothScrollToElement(element);
}

export function smoothScrollToProgress(container: HTMLElement, progress: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  const rect = container.getBoundingClientRect();
  const containerTop = rect.top + window.scrollY;
  const containerHeight = container.offsetHeight;
  const viewportHeight = window.innerHeight;
  const scrollSpan = Math.max(containerHeight - viewportHeight, 0);
  const top = Math.max(0, containerTop + scrollSpan * clamped - HEADER_OFFSET);

  if (prefersReducedMotion()) {
    window.scrollTo({ top });
    return;
  }

  window.scrollTo({ top, behavior: "smooth" });
}

export function handleSmoothAnchorClick(
  event: MouseEvent<HTMLAnchorElement>,
  href: string
) {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return;

  const hash = href.slice(hashIndex);
  if (hash.length <= 1) return;

  const isSamePageHash =
    href.startsWith("#") ||
    (href.startsWith("/#") && typeof window !== "undefined" && window.location.pathname === "/");

  if (!isSamePageHash) return;

  event.preventDefault();
  smoothScrollToHash(hash);
  window.history.pushState(null, "", hash);
}
