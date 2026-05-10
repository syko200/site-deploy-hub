import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { apiFetch, type Site } from "@/lib/api";
import StatusBadge from "./StatusBadge";
import LogsDialog from "./LogsDialog";
import SitePreview from "./SitePreview";
import { ExternalLink, FileText, Loader2, Settings2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";

export default function SitesTable() {
  const qc = useQueryClient();
  const [logsSiteId, setLogsSiteId] = useState<string | null>(null);
  const [deleteSite, setDeleteSite] = useState<Site | null>(null);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["sites"],
    queryFn: () => apiFetch<{ sites: Site[] }>("/sites"),
  });

  const del = useMutation({
    mutationFn: (id: string) => apiFetch(`/sites/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      toast.success("Site deleted");
      setDeleteSite(null);
      qc.invalidateQueries({ queryKey: ["sites"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  // Realtime subscription
  useEffect(() => {
    const channel = supabase
      .channel("sites-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "sites" },
        () => {
          qc.invalidateQueries({ queryKey: ["sites"] });
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [qc]);

  const sites = data?.sites ?? [];

  const renderActions = (site: Site) => (
    <div className="flex justify-end gap-1">
      <Button asChild variant="ghost" size="sm">
        <Link to={`/sites/${site.id}`}>
          <Settings2 className="h-4 w-4" />
          <span className="ml-1.5 hidden sm:inline">Manage</span>
        </Link>
      </Button>
      <Button variant="ghost" size="sm" onClick={() => setLogsSiteId(site.id)}>
        <FileText className="h-4 w-4" />
        <span className="ml-1.5">Logs</span>
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="text-destructive hover:text-destructive"
        onClick={() => setDeleteSite(site)}
        aria-label="Delete site"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );

  return (
    <>
      {/* Mobile: card list */}
      <div className="space-y-3 md:hidden">
        {isLoading && (
          <div className="rounded-lg border bg-card py-12 text-center text-muted-foreground">
            <Loader2 className="mx-auto h-5 w-5 animate-spin" />
          </div>
        )}
        {isError && !isLoading && (
          <div className="rounded-lg border bg-card py-12 text-center text-destructive">
            {(error as Error)?.message ?? "Failed to load sites"}
          </div>
        )}
        {!isLoading && !isError && sites.length === 0 && (
          <div className="rounded-lg border bg-card py-16 text-center text-muted-foreground">
            No sites deployed yet
          </div>
        )}
        {sites.map((site) => (
          <div key={site.id} className="rounded-lg border bg-card p-4">
            <div className="flex gap-3">
              <SitePreview domain={site.domain} />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate font-medium">{site.slug}</div>
                    <a
                      href={`https://${site.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full items-center gap-1 truncate text-sm text-primary hover:underline"
                    >
                      <span className="truncate">{site.domain}</span>
                      <ExternalLink className="h-3 w-3 flex-shrink-0" />
                    </a>
                  </div>
                  <StatusBadge status={site.status} />
                </div>
                <div className="mt-2 truncate text-xs text-muted-foreground">
                  <a href={site.repo_url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {site.repo_url.replace(/^https?:\/\/(www\.)?github\.com\//, "")}
                  </a>
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {new Date(site.created_at).toLocaleDateString()}
                </div>
              </div>
            </div>
            <div className="mt-3 border-t pt-2">{renderActions(site)}</div>
          </div>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden rounded-lg border bg-card md:block md:overflow-x-auto">
        <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[140px]">Preview</TableHead>
            <TableHead>Slug</TableHead>
            <TableHead>Domain</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Repository</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && (
            <TableRow>
              <TableCell colSpan={7} className="py-12 text-center text-muted-foreground">
                <Loader2 className="mx-auto h-5 w-5 animate-spin" />
              </TableCell>
            </TableRow>
          )}
          {isError && !isLoading && (
            <TableRow>
              <TableCell colSpan={7} className="py-12 text-center text-destructive">
                {(error as Error)?.message ?? "Failed to load sites"}
              </TableCell>
            </TableRow>
          )}
          {!isLoading && !isError && sites.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} className="py-16 text-center text-muted-foreground">
                No sites deployed yet
              </TableCell>
            </TableRow>
          )}
          {sites.map((site) => (
            <TableRow key={site.id}>
              <TableCell>
                <SitePreview domain={site.domain} />
              </TableCell>
              <TableCell className="font-medium">{site.slug}</TableCell>
              <TableCell>
                <a
                  href={`https://${site.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  {site.domain}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </TableCell>
              <TableCell><StatusBadge status={site.status} /></TableCell>
              <TableCell className="max-w-[240px] truncate text-sm text-muted-foreground">
                <a href={site.repo_url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {site.repo_url.replace(/^https?:\/\/(www\.)?github\.com\//, "")}
                </a>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {new Date(site.created_at).toLocaleDateString()}
              </TableCell>
              <TableCell className="text-right">
                {renderActions(site)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        </Table>
      </div>

      <LogsDialog
        siteId={logsSiteId}
        open={!!logsSiteId}
        onOpenChange={(o) => !o && setLogsSiteId(null)}
      />

      <AlertDialog open={!!deleteSite} onOpenChange={(o) => !o && setDeleteSite(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {deleteSite?.slug}?</AlertDialogTitle>
            <AlertDialogDescription>
              Stop the container, delete DNS record, and remove site folder. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={(e) => {
                e.preventDefault();
                if (deleteSite) del.mutate(deleteSite.id);
              }}
              disabled={del.isPending}
            >
              {del.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}