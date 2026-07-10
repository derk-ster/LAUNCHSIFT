import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { navLinks } from "@/data/landing-content";

export function LandingFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-display text-sm font-semibold tracking-[0.25em] text-text-primary"
            >
              LAUNCHSIFT
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Early launch intelligence for Solana. Not financial advice.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text-muted transition-colors hover:text-text-primary"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/dashboard"
              className="text-sm text-text-muted transition-colors hover:text-text-primary"
            >
              Dashboard
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex items-start gap-3 rounded-[var(--radius-md)] border border-border bg-surface/50 p-4">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden />
          <p className="text-xs leading-relaxed text-text-muted">
            <strong className="font-medium text-text-primary">Risk notice:</strong> LaunchSift
            provides analytical signals only. Scores and alerts do not guarantee safety or
            profitability. New token launches carry significant risk of loss. Always conduct
            your own research before making any financial decisions.
          </p>
        </div>

        <p className="mt-8 text-xs text-text-muted">
          © {year} LaunchSift. All demo data is fictional.
        </p>
      </div>
    </footer>
  );
}
