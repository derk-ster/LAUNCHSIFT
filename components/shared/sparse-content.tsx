import { cn } from "@/lib/utils/cn";

interface SparseContentProps {
  children?: React.ReactNode;
  isEmpty?: boolean;
  emptyMessage?: string;
  className?: string;
  emptyClassName?: string;
  minHeight?: string;
}

export function SparseContent({
  children,
  isEmpty,
  emptyMessage = "Nothing to show yet.",
  className,
  emptyClassName,
  minHeight = "min-h-[120px]",
}: SparseContentProps) {
  const empty = isEmpty ?? !children;

  if (empty) {
    return (
      <div
        className={cn(
          "flex items-center justify-center px-4 text-center",
          minHeight,
          emptyClassName,
          className
        )}
      >
        <p className="max-w-xs text-sm leading-relaxed text-text-muted">{emptyMessage}</p>
      </div>
    );
  }

  return <div className={className}>{children}</div>;
}
