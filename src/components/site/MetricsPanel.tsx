import { useQuery } from "@tanstack/react-query";
import { getSiteMetrics } from "@/lib/api";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useState } from "react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { Cpu, MemoryStick, HardDrive, Activity, Loader2 } from "lucide-react";

const RANGES = [
  { value: "1h", label: "1h" },
  { value: "6h", label: "6h" },
  { value: "24h", label: "24h" },
  { value: "7d", label: "7d" },
];

function fmtUptime(s: number) {
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  return d > 0 ? `${d}d ${h}h` : h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export default function MetricsPanel({ siteId }: { siteId: string }) {
  const [range, setRange] = useState("1h");
  const q = useQuery({
    queryKey: ["site-metrics", siteId, range],
    queryFn: () => getSiteMetrics(siteId, range),
    refetchInterval: 15000,
  });

  const points = q.data?.points ?? [];
  const limits = q.data?.limits;
  const current = q.data?.current;

  const chartData = points.map((p) => ({
    t: new Date(p.t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    cpu: p.cpu_pct,
    mem: p.mem_mb,
    net_in: p.net_in_kb,
    net_out: p.net_out_kb,
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold">Resource usage</h3>
          <p className="text-xs text-muted-foreground">Container metrics sampled every minute.</p>
        </div>
        <ToggleGroup type="single" size="sm" value={range} onValueChange={(v) => v && setRange(v)}>
          {RANGES.map((r) => (
            <ToggleGroupItem key={r.value} value={r.value}>{r.label}</ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {q.isLoading && (
        <div className="flex justify-center py-12 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
        </div>
      )}
      {q.isError && (
        <Card className="p-6 text-sm text-muted-foreground">
          Metrics unavailable. {(q.error as Error).message}
        </Card>
      )}

      {q.data && (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat icon={Cpu} label="CPU" value={`${current?.cpu_pct.toFixed(1) ?? 0}%`}
              progress={current && limits ? (current.cpu_pct / limits.cpu_pct) * 100 : 0}
              caption={limits ? `limit ${limits.cpu_pct}%` : ""} />
            <Stat icon={MemoryStick} label="Memory" value={`${current?.mem_mb ?? 0} MB`}
              progress={current && limits ? (current.mem_mb / limits.mem_mb) * 100 : 0}
              caption={limits ? `limit ${limits.mem_mb} MB` : ""} />
            <Stat icon={HardDrive} label="Disk" value={`${current?.disk_mb ?? 0} MB`}
              progress={current && limits ? (current.disk_mb / limits.disk_mb) * 100 : 0}
              caption={limits ? `limit ${limits.disk_mb} MB` : ""} />
            <Stat icon={Activity} label="Uptime" value={current ? fmtUptime(current.uptime_seconds) : "—"} />
          </div>

          <Chart title="CPU %" data={chartData} dataKey="cpu" color="hsl(var(--primary))" />
          <Chart title="Memory (MB)" data={chartData} dataKey="mem" color="hsl(var(--chart-2, var(--primary)))" />
          <Chart title="Network in (KB/s)" data={chartData} dataKey="net_in" color="hsl(var(--chart-3, var(--primary)))" />
          <Chart title="Network out (KB/s)" data={chartData} dataKey="net_out" color="hsl(var(--chart-4, var(--primary)))" />
        </>
      )}
    </div>
  );
}

function Stat({ icon: Icon, label, value, progress, caption }: {
  icon: typeof Cpu; label: string; value: string; progress?: number; caption?: string;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-3.5 w-3.5" /> {label}
      </div>
      <div className="mt-1 text-xl font-semibold">{value}</div>
      {progress != null && <Progress className="mt-2 h-1.5" value={Math.min(100, progress)} />}
      {caption && <div className="mt-1 text-[11px] text-muted-foreground">{caption}</div>}
    </Card>
  );
}

function Chart({ title, data, dataKey, color }: { title: string; data: any[]; dataKey: string; color: string }) {
  return (
    <Card className="p-4">
      <div className="mb-2 text-xs font-medium text-muted-foreground">{title}</div>
      <div className="h-44 w-full">
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
            <defs>
              <linearGradient id={`grad-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.4} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="t" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
            <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
            <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", fontSize: 12 }} />
            <Area type="monotone" dataKey={dataKey} stroke={color} fill={`url(#grad-${dataKey})`} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}