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