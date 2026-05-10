import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  apiFetch, rollbackToDeployment, streamDeploymentLogs,
  type Deployment, type SiteDetail,
} from "@/lib/api";
import { Loader2, RefreshCw, Radio, RotateCcw, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface Props {
  siteId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ACTIVE_STATUSES = new Set(["pending", "queued", "building", "running", "in_progress"]);

export default function LogsDialog({ siteId, open, onOpenChange }: Props) {
  const qc = useQueryClient();
  const [tab, setTab] = useState<"logs" | "deployments">("logs");
  const [selectedDeploymentId, setSelectedDeploymentId] = useState<string | null>(null);
  const [live, setLive] = useState(true);
  const [autoScroll, setAutoScroll] = useState(true);
  const [streamBuffer, setStreamBuffer] = useState<string>("");
  const [streaming, setStreaming] = useState(false);
  const [rollbackTarget, setRollbackTarget] = useState<Deployment | null>(null);
  const preRef = useRef<HTMLPreElement>(null);

  const query = useQuery({
    queryKey: ["site", siteId],
    queryFn: () => apiFetch<{ site: SiteDetail }>(`/sites/${siteId}`),
    enabled: !!siteId && open,
  });

  const deployments = query.data?.site.deployments ?? [];
  const activeDeployment = useMemo(
    () => deployments.find((d) => selectedDeploymentId === d.id) ?? deployments[0],
    [deployments, selectedDeploymentId]
  );

  const isStreamable = !!activeDeployment && ACTIVE_STATUSES.has(activeDeployment.status.toLowerCase());

  // Reset buffer when switching deployment / closing
  useEffect(() => {
    setStreamBuffer("");
  }, [activeDeployment?.id, open]);

  // Live stream lifecycle
  useEffect(() => {
    if (!open || !siteId || !activeDeployment || !live || !isStreamable) {
      setStreaming(false);
      return;
    }
    setStreaming(true);
    let closed = false;
    let handle: { close: () => void } | null = null;
    streamDeploymentLogs(siteId, activeDeployment.id, {
      onChunk: (text) => setStreamBuffer((prev) => prev + text),
      onDone: () => {
        setStreaming(false);
        qc.invalidateQueries({ queryKey: ["site", siteId] });
        qc.invalidateQueries({ queryKey: ["sites"] });
      },
      onError: (err) => {
        setStreaming(false);
        // Don't toast on planned-API-not-ready 404s; just surface inline
        setStreamBuffer((p) => p + `\n[stream stopped: ${err.message}]\n`);
      },
    }).then((h) => {
      if (closed) h.close();
      else handle = h;
    });
    return () => {
      closed = true;
      handle?.close();
      setStreaming(false);
    };
  }, [open, siteId, activeDeployment?.id, live, isStreamable, qc]);

  // Auto-scroll
  useEffect(() => {
    if (autoScroll && preRef.current) {
      preRef.current.scrollTop = preRef.current.scrollHeight;
    }
  }, [streamBuffer, autoScroll]);

  const rollback = useMutation({
    mutationFn: (deploymentId: string) => rollbackToDeployment(siteId!, deploymentId),
    onSuccess: () => {
      toast.success("Rollback started");
      setRollbackTarget(null);
      qc.invalidateQueries({ queryKey: ["site", siteId] });
      qc.invalidateQueries({ queryKey: ["sites"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const displayedLogs =
    (activeDeployment?.logs ?? "") + (streamBuffer ? (activeDeployment?.logs ? "\n" : "") + streamBuffer : "");

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl w-[calc(100vw-2rem)] sm:w-full">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between gap-2 pr-6">
              <span>Deployments</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => query.refetch()}
                disabled={query.isFetching}
              >
                {query.isFetching ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                <span className="ml-2 hidden sm:inline">Refresh</span>
              </Button>
            </DialogTitle>
            <DialogDescription>
              View build logs in real time and roll back to a previous deployment.
            </DialogDescription>
          </DialogHeader>

          <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
            <TabsList>
              <TabsTrigger value="logs">Logs</TabsTrigger>
              <TabsTrigger value="deployments">
                History {deployments.length > 0 && `(${deployments.length})`}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="logs" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border bg-muted/30 px-3 py-2 text-xs">
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {activeDeployment ? (
                    <>
                      <span>Status: <span className="font-medium">{activeDeployment.status}</span></span>
                      {activeDeployment.commit_sha && (
                        <span className="font-mono">{activeDeployment.commit_sha.slice(0, 7)}</span>
                      )}
                      {activeDeployment.started_at && (
                        <span>Started: {new Date(activeDeployment.started_at).toLocaleString()}</span>
                      )}
                      {activeDeployment.duration_seconds != null && (
                        <span>{activeDeployment.duration_seconds}s</span>
                      )}
                    </>
                  ) : (
                    <span>{query.isLoading ? "Loading…" : "No deployments yet."}</span>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Switch
                      id="live"
                      checked={live}
                      disabled={!isStreamable}
                      onCheckedChange={setLive}
                    />
                    <Label htmlFor="live" className="flex cursor-pointer items-center gap-1">
                      <Radio className={`h-3 w-3 ${streaming ? "animate-pulse text-primary" : ""}`} />
                      Live
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch id="autoscroll" checked={autoScroll} onCheckedChange={setAutoScroll} />
                    <Label htmlFor="autoscroll" className="cursor-pointer">Auto-scroll</Label>
                  </div>
                </div>
              </div>

              <pre
                ref={preRef}
                className="max-h-[55vh] min-h-[280px] overflow-auto rounded-md border bg-muted/50 p-4 font-mono text-xs whitespace-pre-wrap"
              >
{displayedLogs || (query.isLoading ? "Loading…" : "No logs available.")}
              </pre>
            </TabsContent>

            <TabsContent value="deployments">
              <div className="max-h-[60vh] overflow-auto rounded-md border">
                {deployments.length === 0 && (
                  <div className="py-12 text-center text-sm text-muted-foreground">
                    {query.isLoading ? "Loading…" : "No deployments yet."}
                  </div>
                )}
                <ul className="divide-y">
                  {deployments.map((d, idx) => {
                    const isCurrent = d.is_current ?? idx === 0;
                    const canRollback =
                      !isCurrent &&
                      d.status.toLowerCase() === "success" || d.status.toLowerCase() === "live";
                    return (
                      <li key={d.id} className="flex flex-wrap items-center gap-3 px-3 py-2.5 text-sm">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            {isCurrent && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                                <CheckCircle2 className="h-3 w-3" /> Current
                              </span>
                            )}
                            <span className="font-medium capitalize">{d.status}</span>
                            {d.commit_sha && (
                              <span className="font-mono text-xs text-muted-foreground">
                                {d.commit_sha.slice(0, 7)}
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 truncate text-xs text-muted-foreground">
                            {d.commit_message || "—"}
                          </div>
                          <div className="mt-0.5 text-[11px] text-muted-foreground">
                            {d.started_at && new Date(d.started_at).toLocaleString()}
                            {d.duration_seconds != null && ` · ${d.duration_seconds}s`}
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setSelectedDeploymentId(d.id);
                              setTab("logs");
                            }}
                          >
                            View logs
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={!canRollback || rollback.isPending}
                            onClick={() => setRollbackTarget(d)}
                          >
                            <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                            Rollback
                          </Button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!rollbackTarget} onOpenChange={(o) => !o && setRollbackTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Roll back to {rollbackTarget?.commit_sha?.slice(0, 7) ?? "this deployment"}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              The site's container will be replaced with the build artifact from this deployment.
              Traffic will swap as soon as the rollback completes.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                if (rollbackTarget) rollback.mutate(rollbackTarget.id);
              }}
              disabled={rollback.isPending}
            >
              {rollback.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Roll back
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}