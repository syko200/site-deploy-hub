import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addDomain, listDomains, removeDomain, setPrimaryDomain, verifyDomain,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CheckCircle2, ExternalLink, Globe, Loader2, Plus, ShieldCheck, ShieldAlert, Star, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function DomainsPanel({ siteId }: { siteId: string }) {
  const qc = useQueryClient();
  const [hostname, setHostname] = useState("");
  const [removeId, setRemoveId] = useState<string | null>(null);

  const q = useQuery({ queryKey: ["domains", siteId], queryFn: () => listDomains(siteId) });

  const add = useMutation({
    mutationFn: () => addDomain(siteId, hostname.trim().toLowerCase()),
    onSuccess: () => { toast.success("Domain added — configure DNS to verify"); setHostname(""); qc.invalidateQueries({ queryKey: ["domains", siteId] }); },
    onError: (e: Error) => toast.error(e.message),
  });
  const verify = useMutation({
    mutationFn: (id: string) => verifyDomain(siteId, id),
    onSuccess: () => { toast.success("Verification started"); qc.invalidateQueries({ queryKey: ["domains", siteId] }); },
    onError: (e: Error) => toast.error(e.message),
  });
  const setPrimary = useMutation({
    mutationFn: (id: string) => setPrimaryDomain(siteId, id),
    onSuccess: () => { toast.success("Primary domain updated"); qc.invalidateQueries({ queryKey: ["domains", siteId] }); },
    onError: (e: Error) => toast.error(e.message),
  });
  const del = useMutation({
    mutationFn: (id: string) => removeDomain(siteId, id),
    onSuccess: () => { toast.success("Domain removed"); setRemoveId(null); qc.invalidateQueries({ queryKey: ["domains", siteId] }); },
    onError: (e: Error) => toast.error(e.message),
  });

  const domains = q.data?.domains ?? [];

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold">Custom domains</h3>
        <p className="text-xs text-muted-foreground">Point domains at your site. SSL is provisioned automatically.</p>
      </div>

      <Card className="p-4">
        <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); if (hostname.trim()) add.mutate(); }}>
          <Input
            value={hostname}
            onChange={(e) => setHostname(e.target.value)}
            placeholder="example.com"
            className="flex-1 min-w-[220px]"
          />
          <Button type="submit" disabled={add.isPending || !hostname.trim()}>
            {add.isPending ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Plus className="mr-1.5 h-3.5 w-3.5" />}
            Add domain
          </Button>
        </form>
      </Card>

      <div className="space-y-2">
        {q.isLoading && (
          <Card className="flex justify-center p-6"><Loader2 className="h-4 w-4 animate-spin" /></Card>
        )}
        {!q.isLoading && domains.length === 0 && (
          <Card className="p-8 text-center text-sm text-muted-foreground">No custom domains attached yet.</Card>
        )}
        {domains.map((d) => (
          <Card key={d.id} className="p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <a href={`https://${d.hostname}`} target="_blank" rel="noopener noreferrer"
                    className="truncate font-medium hover:underline">
                    {d.hostname}
                  </a>
                  <ExternalLink className="h-3 w-3 text-muted-foreground" />
                  {d.is_primary && <Badge variant="secondary"><Star className="mr-1 h-3 w-3" /> Primary</Badge>}
                  {d.verified
                    ? <Badge className="bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/15"><CheckCircle2 className="mr-1 h-3 w-3" /> Verified</Badge>
                    : <Badge variant="outline">Awaiting DNS</Badge>}
                  {d.ssl_status === "active"
                    ? <Badge variant="outline"><ShieldCheck className="mr-1 h-3 w-3" /> SSL active</Badge>
                    : <Badge variant="outline"><ShieldAlert className="mr-1 h-3 w-3" /> SSL {d.ssl_status}</Badge>}
                </div>
                {!!d.dns_records?.length && (
                  <div className="mt-3 rounded-md border bg-muted/30 p-2 text-xs">
                    <div className="mb-1 font-medium text-muted-foreground">Set these DNS records at your registrar:</div>
                    <table className="w-full font-mono">
                      <tbody>
                        {d.dns_records.map((r, i) => (
                          <tr key={i}><td className="pr-3">{r.type}</td><td className="pr-3">{r.name}</td><td className="break-all">{r.value}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {!d.verified && (
                  <Button size="sm" variant="outline" onClick={() => verify.mutate(d.id)} disabled={verify.isPending}>
                    {verify.isPending && <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />} Verify
                  </Button>
                )}
                {d.verified && !d.is_primary && (
                  <Button size="sm" variant="outline" onClick={() => setPrimary.mutate(d.id)} disabled={setPrimary.isPending}>
                    <Star className="mr-1.5 h-3.5 w-3.5" /> Make primary
                  </Button>
                )}
                <Button size="sm" variant="ghost" className="text-destructive" onClick={() => setRemoveId(d.id)}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <AlertDialog open={!!removeId} onOpenChange={(o) => !o && setRemoveId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove domain?</AlertDialogTitle>
            <AlertDialogDescription>The site will stop responding on this hostname.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={(e) => { e.preventDefault(); if (removeId) del.mutate(removeId); }}
              disabled={del.isPending}
            >
              {del.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}