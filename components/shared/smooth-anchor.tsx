"use client";

import { handleSmoothAnchorClick } from "@/lib/utils/smooth-scroll";
import { cn } from "@/lib/utils/cn";

interface SmoothAnchorProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export function SmoothAnchor({ href, className, onClick, ...props }: SmoothAnchorProps) {
  return (
    <a
      href={href}
      className={cn(className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) handleSmoothAnchorClick(event, href);
      }}
      {...props}
    />
  );
}
