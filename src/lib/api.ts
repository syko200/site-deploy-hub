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