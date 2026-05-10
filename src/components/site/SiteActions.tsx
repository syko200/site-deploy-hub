import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { redeploySite, restartSite, startSite, stopSite } from "@/lib/api";
import { Play, RefreshCw, RotateCw, Square, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

type Action = "redeploy" | "restart" | "stop" | "start";

const FN: Record<Action, (id: string) => Promise<unknown>> = {
  redeploy: (id) => redeploySite(id),
  restart: restartSite,
  stop: stopSite,
  start: startSite,
};

const COPY: Record<Action, { label: string; desc: string; toast: string }> = {
  redeploy: { label: "Redeploy",  desc: "Pull latest commit and rebuild the container.", toast: "Redeploy queued" },
  restart:  { label: "Restart",   desc: "Restart the container without rebuilding.",     toast: "Restart sent" },
  stop:     { label: "Stop site", desc: "Stop the container. Domain will return 502.",   toast: "Stop sent" },
  start:    { label: "Start site",desc: "Start the stopped container.",                  toast: "Start sent" },
};

export default function SiteActions({ siteId, status }: { siteId: string; status: string }) {
  const qc = useQueryClient();
  const [pending, setPending] = useState<Action | null>(null);
  const stopped = status === "stopped";

  const m = useMutation({
    mutationFn: ({ action }: { action: Action }) => FN[action](siteId),
    onSuccess: (_d, vars) => {
      toast.success(COPY[vars.action].toast);
      setPending(null);
      qc.invalidateQueries({ queryKey: ["site", siteId] });
      qc.invalidateQueries({ queryKey: ["sites"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const Btn = ({ action, icon: Icon, variant = "outline" as const, hide }: {
    action: Action; icon: typeof Play; variant?: "outline" | "destructive" | "default"; hide?: boolean;
  }) => hide ? null : (
    <Button size="sm" variant={variant} onClick={() => setPending(action)} disabled={m.isPending}>
      {m.isPending && m.variables?.action === action
        ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
        : <Icon className="mr-1.5 h-3.5 w-3.5" />}
      {COPY[action].label}
    </Button>
  );

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Btn action="redeploy" icon={RefreshCw} variant="default" />
        <Btn action="restart" icon={RotateCw} hide={stopped} />
        <Btn action="stop" icon={Square} variant="destructive" hide={stopped} />
        <Btn action="start" icon={Play} hide={!stopped} />
      </div>

      <AlertDialog open={!!pending} onOpenChange={(o) => !o && setPending(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{pending && COPY[pending].label}?</AlertDialogTitle>
            <AlertDialogDescription>{pending && COPY[pending].desc}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => { e.preventDefault(); if (pending) m.mutate({ action: pending }); }}
              disabled={m.isPending}
            >
              {m.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}