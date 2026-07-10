import { cn } from "@/lib/utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 font-mono text-xs uppercase tracking-[0.2em]",
            dark ? "text-text-dark/60" : "text-accent"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl",
          dark ? "text-text-dark" : "text-text-primary"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-balance text-sm leading-relaxed sm:text-base",
            dark ? "text-text-dark/70" : "text-text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
