import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SiteStatus } from "@/lib/api";

const styles: Record<SiteStatus, string> = {
  live: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  building: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  pending: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  error: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30",
  stopped: "bg-muted text-muted-foreground border-border",
};

export default function StatusBadge({ status }: { status: SiteStatus }) {
  const label = status.charAt(0).toUpperCase() + status.slice(1);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        styles[status] ?? styles.stopped
      )}
    >
      {status === "building" && <Loader2 className="h-3 w-3 animate-spin" />}
      {status !== "building" && (
        <span className={cn("h-1.5 w-1.5 rounded-full", {
          "bg-emerald-500": status === "live",
          "bg-blue-500": status === "pending",
          "bg-red-500": status === "error",
          "bg-muted-foreground": status === "stopped",
        })} />
      )}
      {label}
    </span>
  );
}