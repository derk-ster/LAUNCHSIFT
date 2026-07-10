import { cn } from "@/lib/utils/cn";
import { formatScore } from "@/lib/utils/formatting";
import { getScoreBgClass, getScoreColor, getScoreLabel, type ScoreType } from "@/lib/utils/score-colors";

interface ScoreDisplayProps {
  score: number;
  type: ScoreType;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export function ScoreDisplay({ score, type, size = "md", showLabel = false, className }: ScoreDisplayProps) {
  const sizeClasses = {
    sm: "h-10 w-10 text-sm",
    md: "h-14 w-14 text-lg",
    lg: "h-20 w-20 text-2xl",
  };

  return (
    <div className={cn("flex flex-col items-center gap-1", className)}>
      <div
        className={cn(
          "flex items-center justify-center rounded-full border font-mono font-bold",
          getScoreBgClass(score, type),
          sizeClasses[size]
        )}
        style={{ color: getScoreColor(score, type) }}
        title={getScoreLabel(score, type)}
      >
        {formatScore(score)}
      </div>
      {showLabel && (
        <span className="text-center text-[10px] uppercase tracking-wider text-text-muted">
          {type}
        </span>
      )}
    </div>
  );
}
