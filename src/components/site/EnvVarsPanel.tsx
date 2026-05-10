import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { applyEnvVars, deleteEnvVar, listEnvVars, upsertEnvVar, type EnvVar } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye, EyeOff, Loader2, Lock, Plus, RefreshCw, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function EnvVarsPanel({ siteId }: { siteId: string }) {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["env", siteId], queryFn: () => listEnvVars(siteId) });

  const [k, setK] = useState("");
  const [v, setV] = useState("");
  const [secret, setSecret] = useState(true);
  const [reveal, setReveal] = useState<Record<string, boolean>>({});

  const upsert = useMutation({
    mutationFn: (vars: { key: string; value: string; is_secret: boolean }) => upsertEnvVar(siteId, vars),
    onSuccess: () => { toast.success("Saved"); setK(""); setV(""); qc.invalidateQueries({ queryKey: ["env", siteId] }); },
    onError: (e: Error) => toast.error(e.message),
  });
  const del = useMutation({
    mutationFn: (key: string) => deleteEnvVar(siteId, key),
    onSuccess: () => { toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["env", siteId] }); },
    onError: (e: Error) => toast.error(e.message),
  });
  const apply = useMutation({
    mutationFn: () => applyEnvVars(siteId),
    onSuccess: () => toast.success("Restarting container with new variables"),
    onError: (e: Error) => toast.error(e.message),
  });

  const vars = q.data?.vars ?? [];

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">Environment variables</h3>
          <p className="text-xs text-muted-foreground">
            Injected into the container at runtime. Apply changes to restart with the new values.
          </p>
        </div>
        <Button size="sm" variant="outline" onClick={() => apply.mutate()} disabled={apply.isPending}>
          {apply.isPending ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="mr-1.5 h-3.5 w-3.5" />}
          Apply &amp; restart
        </Button>
      </div>

      <Card className="p-4">
        <form
          className="grid gap-3 sm:grid-cols-[1fr_1fr_auto_auto] sm:items-end"
          onSubmit={(e) => { e.preventDefault(); if (!k.trim()) return; upsert.mutate({ key: k.trim(), value: v, is_secret: secret }); }}
        >
          <div className="space-y-1.5">
            <Label htmlFor="env-k">Key</Label>
            <Input id="env-k" value={k} onChange={(e) => setK(e.target.value.toUpperCase().replace(/[^A-Z0-9_]/g, "_"))} placeholder="DATABASE_URL" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="env-v">Value</Label>
            <Input id="env-v" type={secret ? "password" : "text"} value={v} onChange={(e) => setV(e.target.value)} placeholder="postgres://…" />
          </div>
          <div className="flex items-center gap-2 pb-2">
            <Switch id="env-secret" checked={secret} onCheckedChange={setSecret} />
            <Label htmlFor="env-secret" className="cursor-pointer">Secret</Label>
          </div>
          <Button type="submit" disabled={upsert.isPending || !k.trim()}>
            {upsert.isPending ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Plus className="mr-1.5 h-3.5 w-3.5" />}
            Save
          </Button>
        </form>
      </Card>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Key</TableHead>
              <TableHead>Value</TableHead>
              <TableHead className="w-[100px]">Updated</TableHead>
              <TableHead className="w-[80px] text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {q.isLoading && <TableRow><TableCell colSpan={4} className="py-8 text-center"><Loader2 className="mx-auto h-4 w-4 animate-spin" /></TableCell></TableRow>}
            {!q.isLoading && vars.length === 0 && (
              <TableRow><TableCell colSpan={4} className="py-8 text-center text-sm text-muted-foreground">No variables set.</TableCell></TableRow>
            )}
            {vars.map((ev: EnvVar) => (
              <TableRow key={ev.key}>
                <TableCell className="font-mono text-xs">{ev.key}</TableCell>
                <TableCell className="font-mono text-xs">
                  <div className="flex items-center gap-2">
                    {ev.is_secret && <Lock className="h-3 w-3 text-muted-foreground" />}
                    <span className="truncate">
                      {ev.is_secret && !reveal[ev.key] ? "••••••••" : ev.value}
                    </span>
                    {ev.is_secret && (
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0"
                        onClick={() => setReveal((r) => ({ ...r, [ev.key]: !r[ev.key] }))}>
                        {reveal[ev.key] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </Button>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {new Date(ev.updated_at).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => del.mutate(ev.key)} disabled={del.isPending}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}