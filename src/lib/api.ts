import { supabase } from "@/integrations/supabase/client";

export const API_BASE = "https://deploy-api.itpautomations.com";

let onUnauthorized: (() => void) | null = null;
export function setUnauthorizedHandler(fn: () => void) {
  onUnauthorized = fn;
}

export async function apiFetch<T = unknown>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  // Debug: log auth header presence (truncated) so we can verify JWT attachment
  if (token) {
    console.debug(
      `[apiFetch] ${init.method ?? "GET"} ${path} — Authorization: Bearer ${token.slice(0, 20)}… (len=${token.length})`
    );
  } else {
    console.warn(`[apiFetch] ${init.method ?? "GET"} ${path} — NO TOKEN`);
  }

  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  } catch (err) {
    // "Failed to fetch" almost always means CORS preflight failed or the server is unreachable.
    console.error(
      `[apiFetch] Network error calling ${API_BASE}${path}. ` +
        `This is usually a CORS issue — the backend must allow origin "${window.location.origin}" ` +
        `and respond to OPTIONS preflight with Access-Control-Allow-Headers including "authorization, content-type".`,
      err
    );
    throw new Error(
      `Cannot reach ${API_BASE}. Likely CORS — backend must allow origin ${window.location.origin}.`
    );
  }

  if (res.status === 401) {
    onUnauthorized?.();
    throw new Error("Unauthorized");
  }

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.error) message = body.error;
      else if (body?.message) message = body.message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export type SiteStatus = "live" | "building" | "pending" | "error" | "stopped";

export interface Site {
  id: string;
  slug: string;
  domain: string;
  status: SiteStatus;
  created_at: string;
  repo_url: string;
}

export interface Deployment {
  id: string;
  status: string;
  started_at: string | null;
  finished_at: string | null;
  duration_seconds: number | null;
  logs: string;
  commit_sha?: string | null;
  commit_message?: string | null;
  branch?: string | null;
  is_current?: boolean;
}

export interface SiteDetail extends Site {
  deployments: Deployment[];
}

export interface Customer {
  id: string;
  name: string;
}

export interface DeployPayload {
  customer_id: string;
  slug: string;
  repo_url: string;
  branch: string;
  port: number;
  build_template: string;
}

// ──────────────────────────────────────────────────────────────────────────
// Planned endpoints (frontend-ready, will activate when backend ships).
// All paths are namespaced under /sites/:siteId/* to keep authorization simple.
// ──────────────────────────────────────────────────────────────────────────

// Metrics ------------------------------------------------------------------
export interface MetricPoint {
  t: string;            // ISO timestamp
  cpu_pct: number;      // 0-100
  mem_mb: number;
  disk_mb: number;
  net_in_kb: number;
  net_out_kb: number;
}
export interface SiteMetrics {
  range: string;
  points: MetricPoint[];
  limits: { cpu_pct: number; mem_mb: number; disk_mb: number };
  current: { cpu_pct: number; mem_mb: number; disk_mb: number; uptime_seconds: number };
}
export const getSiteMetrics = (siteId: string, range = "1h") =>
  apiFetch<SiteMetrics>(`/sites/${siteId}/metrics?range=${encodeURIComponent(range)}`);

// Environment variables ----------------------------------------------------
export interface EnvVar {
  key: string;
  value: string;       // masked when is_secret = true and not revealed
  is_secret: boolean;
  updated_at: string;
}
export const listEnvVars = (siteId: string) =>
  apiFetch<{ vars: EnvVar[] }>(`/sites/${siteId}/env`);
export const upsertEnvVar = (siteId: string, v: { key: string; value: string; is_secret: boolean }) =>
  apiFetch(`/sites/${siteId}/env`, { method: "PUT", body: JSON.stringify(v) });
export const deleteEnvVar = (siteId: string, key: string) =>
  apiFetch(`/sites/${siteId}/env/${encodeURIComponent(key)}`, { method: "DELETE" });
export const applyEnvVars = (siteId: string) =>
  apiFetch(`/sites/${siteId}/env/apply`, { method: "POST" });

// Container lifecycle ------------------------------------------------------
export const redeploySite = (siteId: string, opts: { branch?: string; commit_sha?: string } = {}) =>
  apiFetch(`/sites/${siteId}/redeploy`, { method: "POST", body: JSON.stringify(opts) });
export const restartSite = (siteId: string) =>
  apiFetch(`/sites/${siteId}/restart`, { method: "POST" });
export const stopSite = (siteId: string) =>
  apiFetch(`/sites/${siteId}/stop`, { method: "POST" });
export const startSite = (siteId: string) =>
  apiFetch(`/sites/${siteId}/start`, { method: "POST" });

// Custom domains -----------------------------------------------------------
export type DomainSslStatus = "pending" | "issuing" | "active" | "failed";
export interface SiteDomain {
  id: string;
  hostname: string;
  is_primary: boolean;
  verified: boolean;
  ssl_status: DomainSslStatus;
  dns_records?: { type: string; name: string; value: string }[];
  created_at: string;
}
export const listDomains = (siteId: string) =>
  apiFetch<{ domains: SiteDomain[] }>(`/sites/${siteId}/domains`);
export const addDomain = (siteId: string, hostname: string) =>
  apiFetch<{ domain: SiteDomain }>(`/sites/${siteId}/domains`, {
    method: "POST",
    body: JSON.stringify({ hostname }),
  });
export const verifyDomain = (siteId: string, domainId: string) =>
  apiFetch(`/sites/${siteId}/domains/${domainId}/verify`, { method: "POST" });
export const setPrimaryDomain = (siteId: string, domainId: string) =>
  apiFetch(`/sites/${siteId}/domains/${domainId}/primary`, { method: "POST" });
export const removeDomain = (siteId: string, domainId: string) =>
  apiFetch(`/sites/${siteId}/domains/${domainId}`, { method: "DELETE" });

// Settings -----------------------------------------------------------------
export interface SiteSettings {
  branch: string;
  build_template: string;
  port: number;
  auto_deploy_on_push: boolean;
  build_command?: string | null;
  install_command?: string | null;
  output_dir?: string | null;
  webhook_url?: string | null;
  webhook_configured?: boolean;
}
export const getSiteSettings = (siteId: string) =>
  apiFetch<{ settings: SiteSettings }>(`/sites/${siteId}/settings`);
export const updateSiteSettings = (siteId: string, partial: Partial<SiteSettings>) =>
  apiFetch<{ settings: SiteSettings }>(`/sites/${siteId}/settings`, {
    method: "PATCH",
    body: JSON.stringify(partial),
  });

// Hosts + migration --------------------------------------------------------
export interface Host {
  id: string;
  name: string;
  region: string;
  cpu_used_pct: number;
  mem_used_pct: number;
  disk_used_pct: number;
  sites_count: number;
  is_current?: boolean;
}
export const listHosts = () => apiFetch<{ hosts: Host[] }>(`/hosts`);
export const migrateSite = (siteId: string, target_host_id: string) =>
  apiFetch(`/sites/${siteId}/migrate`, {
    method: "POST",
    body: JSON.stringify({ target_host_id }),
  });

// Activity / audit log -----------------------------------------------------
export interface ActivityEvent {
  id: string;
  type: string;
  message: string;
  actor_email?: string | null;
  created_at: string;
}
export const listActivity = (siteId: string) =>
  apiFetch<{ events: ActivityEvent[] }>(`/sites/${siteId}/activity`);

/**
 * Open a streaming connection to a deployment's logs.
 * Expected backend (planned): GET /sites/:siteId/deployments/:deploymentId/logs/stream
 *   - Server-Sent Events or chunked text/plain
 *   - Each chunk appended to the on-screen log buffer
 *   - Stream closes when the deployment finishes
 *
 * Returns an AbortController-like object: call `.close()` to stop streaming.
 */
export async function streamDeploymentLogs(
  siteId: string,
  deploymentId: string,
  handlers: {
    onChunk: (text: string) => void;
    onDone?: () => void;
    onError?: (err: Error) => void;
  }
): Promise<{ close: () => void }> {
  const controller = new AbortController();
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  (async () => {
    try {
      const res = await fetch(
        `${API_BASE}/sites/${siteId}/deployments/${deploymentId}/logs/stream`,
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          signal: controller.signal,
        }
      );
      if (!res.ok || !res.body) {
        throw new Error(`Stream failed (${res.status})`);
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const text = decoder.decode(value, { stream: true });
        // Strip optional SSE "data: " prefixes if backend uses text/event-stream
        const cleaned = text
          .split("\n")
          .map((l) => (l.startsWith("data: ") ? l.slice(6) : l))
          .join("\n");
        handlers.onChunk(cleaned);
      }
      handlers.onDone?.();
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      handlers.onError?.(err as Error);
    }
  })();

  return { close: () => controller.abort() };
}

/**
 * Roll a site back to a previous deployment.
 * Expected backend (planned): POST /sites/:siteId/rollback  body: { deployment_id }
 */
export async function rollbackToDeployment(siteId: string, deploymentId: string) {
  return apiFetch(`/sites/${siteId}/rollback`, {
    method: "POST",
    body: JSON.stringify({ deployment_id: deploymentId }),
  });
}