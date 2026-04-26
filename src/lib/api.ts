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

  const res = await fetch(`${API_BASE}${path}`, { ...init, headers });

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