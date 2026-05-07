import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "cyan" | "purple" | "green" | "amber" | "red" | "muted";
  className?: string;
};

const tones = {
  cyan: "border-cyber-cyan/30 bg-cyber-cyan/10 text-cyber-cyan",
  purple: "border-cyber-purple/30 bg-cyber-purple/10 text-violet-300",
  green: "border-cyber-green/30 bg-cyber-green/10 text-cyber-green",
  amber: "border-cyber-amber/30 bg-cyber-amber/10 text-cyber-amber",
  red: "border-cyber-red/30 bg-cyber-red/10 text-cyber-red",
  muted: "border-cyber-border bg-cyber-panel text-cyber-muted",
};

export function Badge({ children, tone = "cyan", className }: BadgeProps) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium", tones[tone], className)}>
      {children}
    </span>
  );
}
