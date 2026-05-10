import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { apiFetch, type SiteDetail } from "@/lib/api";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import StatusBadge from "@/components/StatusBadge";
import LogsPanel from "@/components/site/LogsPanel";
import MetricsPanel from "@/components/site/MetricsPanel";
import EnvVarsPanel from "@/components/site/EnvVarsPanel";
import DomainsPanel from "@/components/site/DomainsPanel";
import SettingsPanel from "@/components/site/SettingsPanel";
import MigratePanel from "@/components/site/MigratePanel";
import ActivityPanel from "@/components/site/ActivityPanel";
import SiteActions from "@/components/site/SiteActions";
import { ArrowLeft, ExternalLink, Loader2 } from "lucide-react";

export default function SiteDetailPage() {
  const { id } = useParams<{ id: string }>();
  const siteId = id!;

  const q = useQuery({
    queryKey: ["site", siteId],
    queryFn: () => apiFetch<{ site: SiteDetail }>(`/sites/${siteId}`),
  });

  const site = q.data?.site;

  return (
    <div className="flex h-screen flex-col bg-background">
      <header className="border-b bg-card/40 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Button asChild variant="ghost" size="sm">
              <Link to="/"><ArrowLeft className="h-4 w-4 sm:mr-1.5" /><span className="hidden sm:inline">Sites</span></Link>
            </Button>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-semibold tracking-tight">
                {site?.slug ?? (q.isLoading ? "Loading…" : "Site")}
              </h1>
              {site && (
                <a href={`https://${site.domain}`} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 truncate text-xs text-primary hover:underline">
                  <span className="truncate">{site.domain}</span><ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
            {site && <StatusBadge status={site.status} />}
          </div>
          {site && <SiteActions siteId={siteId} status={site.status} />}
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 sm:p-6">
        {q.isLoading && (
          <div className="flex justify-center py-16"><Loader2 className="h-5 w-5 animate-spin text-muted-foreground" /></div>
        )}
        {q.isError && (
          <div className="rounded-lg border bg-card p-6 text-center text-sm text-destructive">
            {(q.error as Error).message}
          </div>
        )}
        {site && (
          <Tabs defaultValue="logs" className="space-y-4">
            <TabsList className="flex w-full flex-wrap justify-start">
              <TabsTrigger value="logs">Logs &amp; rollback</TabsTrigger>
              <TabsTrigger value="metrics">Metrics</TabsTrigger>
              <TabsTrigger value="env">Env vars</TabsTrigger>
              <TabsTrigger value="domains">Domains</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
              <TabsTrigger value="migrate">Migrate</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>
            <TabsContent value="logs"><LogsPanel siteId={siteId} /></TabsContent>
            <TabsContent value="metrics"><MetricsPanel siteId={siteId} /></TabsContent>
            <TabsContent value="env"><EnvVarsPanel siteId={siteId} /></TabsContent>
            <TabsContent value="domains"><DomainsPanel siteId={siteId} /></TabsContent>
            <TabsContent value="settings"><SettingsPanel siteId={siteId} /></TabsContent>
            <TabsContent value="migrate"><MigratePanel siteId={siteId} /></TabsContent>
            <TabsContent value="activity"><ActivityPanel siteId={siteId} /></TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
}