export type ScoreType = "risk" | "momentum" | "confidence";

export function getScoreColor(score: number, type: ScoreType): string {
  if (type === "confidence") {
    if (score >= 70) return "var(--positive)";
    if (score >= 40) return "var(--warning)";
    return "var(--negative)";
  }
  if (type === "risk") {
    if (score >= 70) return "var(--negative)";
    if (score >= 40) return "var(--warning)";
    return "var(--positive)";
  }
  // momentum
  if (score >= 70) return "var(--positive)";
  if (score >= 40) return "var(--warning)";
  return "var(--text-muted)";
}

export function getScoreLabel(score: number, type: ScoreType): string {
  if (type === "confidence") {
    if (score >= 70) return "High confidence";
    if (score >= 40) return "Moderate confidence";
    return "Low confidence";
  }
  if (type === "risk") {
    if (score >= 70) return "High detected risk";
    if (score >= 40) return "Moderate detected risk";
    return "Lower detected risk";
  }
  if (score >= 70) return "Strong early activity";
  if (score >= 40) return "Moderate early activity";
  return "Limited early activity";
}

export function getScoreBgClass(score: number, type: ScoreType): string {
  if (type === "risk") {
    if (score >= 70) return "bg-negative/15 text-negative border-negative/30";
    if (score >= 40) return "bg-warning/15 text-warning border-warning/30";
    return "bg-positive/15 text-positive border-positive/30";
  }
  if (type === "momentum") {
    if (score >= 70) return "bg-positive/15 text-positive border-positive/30";
    if (score >= 40) return "bg-warning/15 text-warning border-warning/30";
    return "bg-surface-elevated text-text-muted border-border";
  }
  if (score >= 70) return "bg-positive/15 text-positive border-positive/30";
  if (score >= 40) return "bg-warning/15 text-warning border-warning/30";
  return "bg-surface-elevated text-text-muted border-border";
}
