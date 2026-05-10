import { useQuery } from "@tanstack/react-query";
import { listActivity } from "@/lib/api";
import { Card } from "@/components/ui/card";
import { Loader2, Circle } from "lucide-react";

export default function ActivityPanel({ siteId }: { siteId: string }) {
  const q = useQuery({ queryKey: ["activity", siteId], queryFn: () => listActivity(siteId), refetchInterval: 30000 });
  const events = q.data?.events ?? [];

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-base font-semibold">Activity</h3>
        <p className="text-xs text-muted-foreground">Audit trail of every action on this site.</p>
      </div>
      {q.isLoading && <Card className="flex justify-center p-8"><Loader2 className="h-4 w-4 animate-spin" /></Card>}
      {!q.isLoading && events.length === 0 && (
        <Card className="p-8 text-center text-sm text-muted-foreground">No activity yet.</Card>
      )}
      {events.length > 0 && (
        <Card className="divide-y">
          {events.map((e) => (
            <div key={e.id} className="flex items-start gap-3 p-3 text-sm">
              <Circle className="mt-1.5 h-2 w-2 fill-primary text-primary" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-medium">{e.message}</span>
                  <span className="text-xs text-muted-foreground">{new Date(e.created_at).toLocaleString()}</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  <span className="font-mono">{e.type}</span>{e.actor_email && <> · {e.actor_email}</>}
                </div>
              </div>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}