import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getSiteSettings, updateSiteSettings, type SiteSettings } from "@/lib/api";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Github, Loader2, Save } from "lucide-react";
import { toast } from "sonner";

export default function SettingsPanel({ siteId }: { siteId: string }) {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["settings", siteId], queryFn: () => getSiteSettings(siteId) });
  const [form, setForm] = useState<SiteSettings | null>(null);

  useEffect(() => { if (q.data?.settings) setForm(q.data.settings); }, [q.data]);

  const save = useMutation({
    mutationFn: (partial: Partial<SiteSettings>) => updateSiteSettings(siteId, partial),
    onSuccess: () => { toast.success("Settings saved"); qc.invalidateQueries({ queryKey: ["settings", siteId] }); qc.invalidateQueries({ queryKey: ["site", siteId] }); },
    onError: (e: Error) => toast.error(e.message),
  });

  if (q.isLoading || !form) {
    return <div className="flex justify-center py-12"><Loader2 className="h-5 w-5 animate-spin text-muted-foreground" /></div>;
  }

  const isStatic = form.build_template === "static-vite";

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => { e.preventDefault(); save.mutate(form); }}
    >
      <div>
        <h3 className="text-base font-semibold">Build &amp; deploy settings</h3>
        <p className="text-xs text-muted-foreground">Changes apply on the next deployment.</p>
      </div>

      <Card className="space-y-4 p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Branch">
            <Input value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} />
          </Field>
          <Field label="Build template">
            <Select value={form.build_template} onValueChange={(v) => setForm({ ...form, build_template: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="static-vite">static-vite</SelectItem>
                <SelectItem value="node-vite">node-vite</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          {!isStatic && (
            <Field label="Container port">
              <Input type="number" value={form.port} onChange={(e) => setForm({ ...form, port: Number(e.target.value) })} />
            </Field>
          )}
          <Field label="Output directory" hint="e.g. dist">
            <Input value={form.output_dir ?? ""} placeholder="dist"
              onChange={(e) => setForm({ ...form, output_dir: e.target.value })} />
          </Field>
          <Field label="Install command">
            <Input value={form.install_command ?? ""} placeholder="npm ci"
              onChange={(e) => setForm({ ...form, install_command: e.target.value })} />
          </Field>
          <Field label="Build command">
            <Input value={form.build_command ?? ""} placeholder="npm run build"
              onChange={(e) => setForm({ ...form, build_command: e.target.value })} />
          </Field>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Github className="mt-0.5 h-5 w-5 text-muted-foreground" />
            <div>
              <Label htmlFor="auto-deploy" className="cursor-pointer text-sm font-medium">
                Auto-deploy on push
              </Label>
              <p className="text-xs text-muted-foreground">
                Trigger a new deployment whenever a commit lands on <code className="font-mono">{form.branch}</code>.
              </p>
              {form.webhook_configured ? (
                <div className="mt-1 flex items-center gap-1 text-xs text-emerald-600">
                  <CheckCircle2 className="h-3 w-3" /> GitHub webhook configured
                </div>
              ) : form.webhook_url ? (
                <div className="mt-2 rounded-md border bg-muted/30 p-2 text-xs">
                  <div className="mb-1 text-muted-foreground">Add this webhook URL in GitHub → Settings → Webhooks:</div>
                  <code className="break-all font-mono">{form.webhook_url}</code>
                </div>
              ) : null}
            </div>
          </div>
          <Switch
            id="auto-deploy"
            checked={form.auto_deploy_on_push}
            onCheckedChange={(v) => setForm({ ...form, auto_deploy_on_push: v })}
          />
        </div>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" disabled={save.isPending}>
          {save.isPending ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Save className="mr-1.5 h-3.5 w-3.5" />}
          Save changes
        </Button>
      </div>
    </form>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
      {hint && <p className="text-[11px] text-muted-foreground">{hint}</p>}
    </div>
  );
}