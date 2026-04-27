import { FormEvent, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiFetch, type Customer, type DeployPayload } from "@/lib/api";
import { toast } from "sonner";
import { Loader2, Rocket } from "lucide-react";

const initial = {
  customer_id: "",
  slug: "",
  repo_url: "",
  branch: "main",
  port: 3000,
  build_template: "static-vite",
};

interface DeployFormProps {
  onDeployed?: () => void;
}

export default function DeployForm({ onDeployed }: DeployFormProps = {}) {
  const qc = useQueryClient();
  const [form, setForm] = useState(initial);

  const customersQuery = useQuery({
    queryKey: ["customers"],
    queryFn: () => apiFetch<{ customers: Customer[] }>("/customers"),
  });

  const deploy = useMutation({
    mutationFn: (payload: DeployPayload) =>
      apiFetch("/sites", { method: "POST", body: JSON.stringify(payload) }),
    onSuccess: () => {
      toast.success("Deployment started");
      setForm(initial);
      qc.invalidateQueries({ queryKey: ["sites"] });
      onDeployed?.();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.customer_id) {
      toast.error("Please select a customer");
      return;
    }
    const isStatic = form.build_template === "static-vite";
    deploy.mutate({
      ...form,
      slug: form.slug.toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
      port: isStatic ? 80 : Number(form.port),
    });
  };

  const isStatic = form.build_template === "static-vite";

  return (
    <aside className="bg-card/40 w-full max-w-sm flex-shrink-0 p-6 overflow-y-auto lg:border-l">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">Deploy a site</h2>
        <p className="text-sm text-muted-foreground">Spin up a new container from a Git repo.</p>
      </div>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label>Customer</Label>
          <Select
            value={form.customer_id}
            onValueChange={(v) => setForm({ ...form, customer_id: v })}
          >
            <SelectTrigger>
              <SelectValue placeholder={customersQuery.isLoading ? "Loading…" : "Select customer"} />
            </SelectTrigger>
            <SelectContent>
              {customersQuery.data?.customers?.map((c) => (
                <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="slug">Slug</Label>
          <Input
            id="slug"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            placeholder="my-site"
            pattern="[a-z0-9-]+"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="repo_url">Repository URL</Label>
          <Input
            id="repo_url"
            type="url"
            value={form.repo_url}
            onChange={(e) => setForm({ ...form, repo_url: e.target.value })}
            placeholder="https://github.com/org/repo"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="branch">Branch</Label>
            <Input
              id="branch"
              value={form.branch}
              onChange={(e) => setForm({ ...form, branch: e.target.value })}
              required
            />
          </div>
          {!isStatic && (
            <div className="space-y-2">
              <Label htmlFor="port">Port</Label>
              <Input
                id="port"
                type="number"
                value={form.port}
                onChange={(e) => setForm({ ...form, port: Number(e.target.value) })}
                required
              />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="build_template">Build template</Label>
          <Select
            value={form.build_template}
            onValueChange={(v) => setForm({ ...form, build_template: v })}
          >
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="static-vite">static-vite</SelectItem>
              <SelectItem value="node-vite">node-vite</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button type="submit" className="w-full" disabled={deploy.isPending}>
          {deploy.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Rocket className="mr-2 h-4 w-4" />}
          Deploy
        </Button>
      </form>
    </aside>
  );
}