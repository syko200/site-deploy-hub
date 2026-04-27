import { useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { apiFetch, type SiteDetail } from "@/lib/api";
import { Loader2, RefreshCw } from "lucide-react";

interface Props {
  siteId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function LogsDialog({ siteId, open, onOpenChange }: Props) {
  const query = useQuery({
    queryKey: ["site", siteId],
    queryFn: () => apiFetch<{ site: SiteDetail }>(`/sites/${siteId}`),
    enabled: !!siteId && open,
  });

  const deployment = query.data?.site.deployments?.[0];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl w-[calc(100vw-2rem)] sm:w-full">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between gap-2 pr-6">
            <span>Deployment logs</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => query.refetch()}
              disabled={query.isFetching}
            >
              {query.isFetching ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
              <span className="ml-2 hidden sm:inline">Refresh</span>
            </Button>
          </DialogTitle>
          <DialogDescription asChild>
            {deployment ? (
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                <span>Status: <span className="font-medium">{deployment.status}</span></span>
                {deployment.started_at && <span>Started: {new Date(deployment.started_at).toLocaleString()}</span>}
                {deployment.finished_at && <span>Finished: {new Date(deployment.finished_at).toLocaleString()}</span>}
                {deployment.duration_seconds != null && <span>Duration: {deployment.duration_seconds}s</span>}
              </div>
            ) : (
              <span>{query.isLoading ? "Loading…" : "No deployments yet."}</span>
            )}
          </DialogDescription>
        </DialogHeader>
        <pre className="mt-2 max-h-[60vh] overflow-auto rounded-md border bg-muted/50 p-4 font-mono text-xs whitespace-pre-wrap">
{deployment?.logs || (query.isLoading ? "Loading…" : "No logs available.")}
        </pre>
      </DialogContent>
    </Dialog>
  );
}