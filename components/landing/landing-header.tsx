"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/shared/status-pill";
import { MagneticWrap } from "@/components/shared/magnetic-wrap";
import { SmoothAnchor } from "@/components/shared/smooth-anchor";
import { navLinks } from "@/data/landing-content";
import { cn } from "@/lib/utils/cn";

export function LandingHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 0.92]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const backgroundColor = useTransform(bgOpacity, (v) => `rgba(8, 10, 13, ${v})`);
  const borderBottomColor = useTransform(
    borderOpacity,
    (v) => `rgba(244, 240, 232, ${v * 0.12})`
  );

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 border-b border-transparent"
        style={{ backgroundColor, borderBottomColor }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            className="font-display text-sm font-semibold tracking-[0.25em] text-text-primary"
          >
            LAUNCHSIFT
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
            {navLinks.map((link) => (
              <SmoothAnchor
                key={link.href}
                href={link.href}
                className="text-sm text-text-muted transition-colors hover:text-text-primary"
              >
                {link.label}
              </SmoothAnchor>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <StatusPill className="hidden sm:inline-flex" />
            <MagneticWrap strength={0.2}>
              <Button asChild size="sm" className="hidden sm:inline-flex">
                <Link href="/dashboard">Private Access</Link>
              </Button>
            </MagneticWrap>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[60] md:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!mobileOpen}
      >
        <motion.div
          className="absolute inset-0 bg-black/60"
          initial={false}
          animate={{ opacity: mobileOpen ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setMobileOpen(false)}
        />
        <motion.nav
          className="absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col border-l border-border bg-surface p-6"
          initial={false}
          animate={{ x: mobileOpen ? 0 : "100%" }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          aria-label="Mobile"
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="font-display text-xs tracking-[0.2em]">MENU</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <StatusPill className="mb-6 w-fit" />

          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <SmoothAnchor
                  href={link.href}
                  className="block rounded-lg px-3 py-3 text-base text-text-primary transition-colors hover:bg-surface-elevated"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </SmoothAnchor>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-8">
            <Button asChild className="w-full">
              <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                Private Access
              </Link>
            </Button>
          </div>
        </motion.nav>
      </div>
    </>
  );
}
