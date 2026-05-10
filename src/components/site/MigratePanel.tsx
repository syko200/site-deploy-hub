import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listHosts, migrateSite, type Host } from "@/lib/api";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Server, Loader2, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function MigratePanel({ siteId }: { siteId: string }) {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["hosts"], queryFn: listHosts });
  const [target, setTarget] = useState<Host | null>(null);

  const migrate = useMutation({
    mutationFn: (hostId: string) => migrateSite(siteId, hostId),
    onSuccess: () => {
      toast.success("Migration started — site will swap when transfer completes");
      setTarget(null);
      qc.invalidateQueries({ queryKey: ["site", siteId] });
      qc.invalidateQueries({ queryKey: ["sites"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const hosts = q.data?.hosts ?? [];
  const current = hosts.find((h) => h.is_current);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Migrate to another host</h3>
        <p className="text-xs text-muted-foreground">
          Snapshot the container, transfer it to a target VPS, swap DNS. Zero rebuilds.
        </p>
      </div>

      {q.isLoading && <Card className="flex justify-center p-8"><Loader2 className="h-5 w-5 animate-spin" /></Card>}
      {q.isError && <Card className="p-6 text-sm text-muted-foreground">{(q.error as Error).message}</Card>}

      {hosts.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {hosts.map((h) => {
            const disabled = h.is_current;
            return (
              <Card key={h.id} className={`p-4 ${disabled ? "opacity-70" : ""}`}>
                <div className="flex items-start gap-2">
                  <Server className="mt-0.5 h-4 w-4 text-muted-foreground" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <div className="font-medium">{h.name}</div>
                      {h.is_current && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                          <CheckCircle2 className="h-3 w-3" /> Current
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">{h.region} · {h.sites_count} sites</div>
                  </div>
                </div>
                <div className="mt-3 space-y-2 text-xs">
                  <Bar label="CPU" pct={h.cpu_used_pct} />
                  <Bar label="Memory" pct={h.mem_used_pct} />
                  <Bar label="Disk" pct={h.disk_used_pct} />
                </div>
                <Button size="sm" className="mt-3 w-full" disabled={disabled} variant="outline" onClick={() => setTarget(h)}>
                  <ArrowRight className="mr-1.5 h-3.5 w-3.5" /> Migrate here
                </Button>
              </Card>
            );
          })}
        </div>
      )}

      <AlertDialog open={!!target} onOpenChange={(o) => !o && setTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Migrate to {target?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              The container snapshot, env vars, and persisted volumes will be copied from
              {current ? <> <strong>{current.name}</strong></> : " the current host"} to <strong>{target?.name}</strong>.
              DNS will swap when the transfer completes (typically under 60s of perceived downtime).
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => { e.preventDefault(); if (target) migrate.mutate(target.id); }}
              disabled={migrate.isPending}
            >
              {migrate.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Start migration
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function Bar({ label, pct }: { label: string; pct: number }) {
  return (
    <div>
      <div className="flex justify-between text-[11px] text-muted-foreground"><span>{label}</span><span>{pct.toFixed(0)}%</span></div>
      <Progress className="h-1.5" value={Math.min(100, pct)} />
    </div>
  );
}