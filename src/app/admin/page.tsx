"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, AudioLines, CreditCard, Database, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { api, type AdminOverviewResponse } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function AdminPage() {
  const { t } = useI18n();
  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
  const [error, setError] = useState("");
  const adminCards = [
    [t("users"), overview?.metrics.users ?? "--", Users],
    [t("generationTasks"), overview?.metrics.generationTasks ?? "--", AudioLines],
    [t("failedTasks"), overview?.metrics.failedTasks ?? "--", AlertTriangle],
    [t("orders"), overview?.metrics.orders ?? "--", CreditCard],
    [t("assets"), overview?.metrics.assets ?? "--", Database],
  ] as const;

  useEffect(() => {
    api.getAdminOverview()
      .then(setOverview)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load admin overview"));
  }, []);

  return (
    <main className="min-h-screen bg-cyber-bg bg-cyberGlow px-4 py-8 text-cyber-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Badge tone="red">{t("adminMvp")}</Badge>
        <h1 className="mt-4 font-display text-3xl font-bold">{t("operationsDashboard")}</h1>
        <p className="mt-2 text-sm text-cyber-muted">{t("operationsDashboardBody")}</p>
        {error ? <p className="mt-4 rounded-lg border border-cyber-amber/30 bg-cyber-amber/10 px-3 py-2 text-sm text-cyber-amber">{error}</p> : null}
        <div className="mt-6 grid gap-4 md:grid-cols-3 xl:grid-cols-5">
          {adminCards.map(([label, value, Icon]) => (
            <div key={label as string} className="cyber-panel p-5">
              <Icon className="text-cyber-cyan" size={22} />
              <p className="mt-4 text-sm text-cyber-muted">{label as string}</p>
              <p className="mt-1 font-display text-3xl font-bold">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 overflow-hidden rounded-card border border-cyber-border">
          {(overview?.recentTasks ?? []).map((task) => (
            <div key={task.taskId} className="grid gap-2 border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm last:border-b-0 md:grid-cols-[180px_120px_1fr_180px]">
              <span className="font-mono text-xs text-cyber-muted">{task.taskId}</span>
              <Badge tone={task.status === "FAILED" ? "red" : task.status === "SUCCEEDED" ? "green" : "cyan"}>{task.status}</Badge>
              <span>{task.scene} / {task.genre} / {task.durationSeconds}s / {task.creditCost} credits</span>
              <span className="truncate text-cyber-muted">{task.updatedAt || task.createdAt}</span>
            </div>
          ))}
          {overview && overview.recentTasks.length === 0 ? <p className="bg-cyber-panel px-4 py-3 text-sm text-cyber-muted">{t("noTransactions")}</p> : null}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <section className="overflow-hidden rounded-card border border-cyber-border">
            <div className="border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm font-semibold">{t("failedTasks")}</div>
            {(overview?.failedTasks ?? []).map((task) => (
              <div key={task.taskId} className="border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm last:border-b-0">
                <p className="font-mono text-xs text-cyber-muted">{task.taskId}</p>
                <p className="mt-1">{task.scene} / {task.genre}</p>
                <p className="mt-1 text-xs text-cyber-amber">{task.errorCode || "FAILED"} {task.errorMessage}</p>
              </div>
            ))}
          </section>
          <section className="overflow-hidden rounded-card border border-cyber-border">
            <div className="border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm font-semibold">{t("orders")}</div>
            {(overview?.recentOrders ?? []).map((order) => (
              <div key={order.orderId} className="grid gap-2 border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm last:border-b-0 md:grid-cols-[160px_1fr_90px]">
                <span className="font-mono text-xs text-cyber-muted">{order.orderId}</span>
                <span>{order.itemCode} / ${(order.amountCents / 100).toFixed(2)} {order.currency}</span>
                <Badge tone={order.status === "PAID" ? "green" : "amber"}>{order.status}</Badge>
              </div>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
