"use client";

import { type FormEvent, useEffect, useState } from "react";
import { AlertTriangle, AudioLines, ClipboardList, CreditCard, Database, ShieldCheck, Ticket, Users } from "lucide-react";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { Badge } from "@/components/ui/badge";
import {
  api,
  type AdminAuditLog,
  type AdminOverviewResponse,
  type AdminRefundRequest,
  type AdminSupportTicket,
  type AdminTaskSummary,
  type AdminUserSummary,
} from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function AdminPage() {
  const { t } = useI18n();
  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
  const [adminMe, setAdminMe] = useState<{ email: string; role: string; permissions: string[] } | null>(null);
  const [users, setUsers] = useState<AdminUserSummary[]>([]);
  const [tasks, setTasks] = useState<AdminTaskSummary[]>([]);
  const [tickets, setTickets] = useState<AdminSupportTicket[]>([]);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>([]);
  const [refunds, setRefunds] = useState<AdminRefundRequest[]>([]);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketEmail, setTicketEmail] = useState("");
  const [ticketDescription, setTicketDescription] = useState("");
  const [refundOrderNo, setRefundOrderNo] = useState("");
  const [refundReason, setRefundReason] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const adminCards = [
    [t("users"), overview?.metrics.users ?? "--", Users],
    [t("generationTasks"), overview?.metrics.generationTasks ?? "--", AudioLines],
    [t("failedTasks"), overview?.metrics.failedTasks ?? "--", AlertTriangle],
    [t("orders"), overview?.metrics.orders ?? "--", CreditCard],
    [t("assets"), overview?.metrics.assets ?? "--", Database],
  ] as const;

  useEffect(() => {
    loadAdminData()
      .catch((err) => setError(err instanceof Error ? err.message : t("adminLoadFailed")));
  }, []);

  async function loadAdminData(nextKeyword = keyword) {
    const [overviewData, meData, usersData, tasksData, ticketsData, auditData, refundsData] = await Promise.all([
      api.getAdminOverview(),
      api.getAdminMe(),
      api.listAdminUsers(nextKeyword),
      api.listAdminTasks(),
      api.listAdminTickets(),
      api.listAdminAuditLogs(),
      api.listAdminRefunds(),
    ]);
    setOverview(overviewData);
    setAdminMe(meData);
    setUsers(usersData.items);
    setTasks(tasksData.items);
    setTickets(ticketsData.items);
    setAuditLogs(auditData.items);
    setRefunds(refundsData.items);
  }

  async function markUserRisk(userNo: string) {
    setActionMessage("");
    await api.updateAdminUserStatus(userNo, "RISK", "Admin manual risk review");
    setActionMessage(t("adminUserMarkedRisk"));
    await loadAdminData();
  }

  async function grantTrialCredits(userNo: string) {
    setActionMessage("");
    await api.adjustAdminCredits(userNo, 5, "Support goodwill credit adjustment");
    setActionMessage(t("adminCreditsGranted"));
    await loadAdminData();
  }

  async function retryFailedTask(taskId: string) {
    setActionMessage("");
    await api.retryAdminTask(taskId, "Admin retry after support review");
    setActionMessage(t("adminTaskQueuedRetry"));
    await loadAdminData();
  }

  async function createTicket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setActionMessage("");
    await api.createAdminTicket({
      requesterEmail: ticketEmail,
      subject: ticketSubject,
      description: ticketDescription,
      category: "SUPPORT",
      priority: "NORMAL",
    });
    setTicketEmail("");
    setTicketSubject("");
    setTicketDescription("");
    setActionMessage(t("adminTicketCreated"));
    await loadAdminData();
  }

  async function syncSupportInbox() {
    setActionMessage("");
    const result = await api.syncAdminSupportInbox();
    setActionMessage(result.enabled
      ? t("adminSupportInboxFinished").replace("{created}", String(result.created)).replace("{skipped}", String(result.skipped))
      : t("adminSupportInboxDisabled"));
    await loadAdminData();
  }

  async function replyTicket(ticketId: string) {
    setActionMessage("");
    await api.replyAdminTicket(ticketId, "Thanks for reaching out to Beat Forge Support. We have received your request and will follow up shortly.");
    setActionMessage(t("adminReplyQueued"));
    await loadAdminData();
  }

  async function createRefund(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setActionMessage("");
    await api.createAdminRefund({ orderNo: refundOrderNo, reason: refundReason });
    setRefundOrderNo("");
    setRefundReason("");
    setActionMessage(t("adminRefundCreated"));
    await loadAdminData();
  }

  async function reviewRefund(refundId: string, decision: "APPROVED" | "REJECTED" | "MANUALLY_REFUNDED") {
    setActionMessage("");
    await api.reviewAdminRefund(refundId, decision, `Admin marked refund as ${decision}`);
    setActionMessage(
      decision === "APPROVED"
        ? t("adminRefundApproved")
        : decision === "REJECTED"
          ? t("adminRefundRejected")
          : t("adminRefundDone"),
    );
    await loadAdminData();
  }

  return (
    <main className="min-h-screen bg-cyber-bg bg-cyberGlow px-4 py-8 text-cyber-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge tone="red">{t("adminMvp")}</Badge>
            <h1 className="mt-4 font-display text-3xl font-bold">{t("operationsDashboard")}</h1>
            <p className="mt-2 text-sm text-cyber-muted">{t("operationsDashboardBody")}</p>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <div className="cyber-panel flex items-center gap-3 px-4 py-3 text-sm">
              <ShieldCheck size={18} className="text-cyber-green" />
              <div>
                <p className="font-semibold">{adminMe?.role ?? t("adminRole")}</p>
                <p className="text-xs text-cyber-muted">{adminMe?.email ?? t("loading")}</p>
              </div>
            </div>
          </div>
        </div>
        {error ? <p className="mt-4 rounded-lg border border-cyber-amber/30 bg-cyber-amber/10 px-3 py-2 text-sm text-cyber-amber">{error}</p> : null}
        {actionMessage ? <p className="mt-4 rounded-lg border border-cyber-green/30 bg-cyber-green/10 px-3 py-2 text-sm text-cyber-green">{actionMessage}</p> : null}
        <div className="mt-6 grid gap-4 md:grid-cols-3 xl:grid-cols-5">
          {adminCards.map(([label, value, Icon]) => (
            <div key={label as string} className="cyber-panel p-5">
              <Icon className="text-cyber-cyan" size={22} />
              <p className="mt-4 text-sm text-cyber-muted">{label as string}</p>
              <p className="mt-1 font-display text-3xl font-bold">{value}</p>
            </div>
          ))}
        </div>

        <section className="mt-6 cyber-panel p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold">{t("adminUsersRiskTitle")}</h2>
              <p className="text-sm text-cyber-muted">{t("adminUsersRiskBody")}</p>
            </div>
            <form
              className="flex gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                loadAdminData(keyword).catch((err) => setError(err instanceof Error ? err.message : t("adminSearchFailed")));
              }}
            >
              <input
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder={t("adminSearchKeywordPlaceholder")}
                className="rounded-xl border border-cyber-border bg-cyber-bg px-3 py-2 text-sm outline-none focus:border-cyber-cyan"
              />
              <button className="rounded-xl bg-cyber-cyan px-4 py-2 text-sm font-semibold text-cyber-bg">{t("search")}</button>
            </form>
          </div>
          <div className="mt-4 overflow-hidden rounded-card border border-cyber-border">
            {users.map((user) => (
              <div key={user.userNo} className="grid gap-3 border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm last:border-b-0 lg:grid-cols-[150px_1fr_120px_100px_220px]">
                <span className="font-mono text-xs text-cyber-muted">{user.userNo}</span>
                <span>{user.displayName} / {user.email}</span>
                <Badge tone={user.status === "ACTIVE" ? "green" : user.status === "RISK" ? "amber" : "red"}>{user.status}</Badge>
                <span className="text-cyber-muted">{user.planType}</span>
                <span className="flex gap-2">
                  <button className="rounded-lg border border-cyber-border px-2 py-1 text-xs text-cyber-amber" onClick={() => markUserRisk(user.userNo)}>{t("adminMarkRisk")}</button>
                  <button className="rounded-lg border border-cyber-border px-2 py-1 text-xs text-cyber-cyan" onClick={() => grantTrialCredits(user.userNo)}>{t("adminGrantCredits")}</button>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-card border border-cyber-border">
            <div className="flex items-center gap-2 border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm font-semibold">
              <ClipboardList size={16} className="text-cyber-cyan" />
              {t("adminTaskOpsTitle")}
            </div>
            {tasks.map((task) => (
              <div key={task.taskId} className="grid gap-2 border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm last:border-b-0 md:grid-cols-[150px_100px_1fr_90px]">
                <span className="font-mono text-xs text-cyber-muted">{task.taskId}</span>
                <Badge tone={task.status === "FAILED" ? "red" : task.status === "SUCCEEDED" ? "green" : "cyan"}>{task.status}</Badge>
                <span>{task.scene} / {task.genre} / {task.durationSeconds}s</span>
                {task.status === "FAILED" ? (
                  <button className="rounded-lg border border-cyber-border px-2 py-1 text-xs text-cyber-cyan" onClick={() => retryFailedTask(task.taskId)}>{t("retry")}</button>
                ) : <span className="text-xs text-cyber-muted">{task.progressPercent}%</span>}
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-card border border-cyber-border">
            <div className="border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm font-semibold">{t("orders")}</div>
            {(overview?.recentOrders ?? []).map((order) => (
              <div key={order.orderId} className="grid gap-2 border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm last:border-b-0 md:grid-cols-[160px_1fr_90px]">
                <span className="font-mono text-xs text-cyber-muted">{order.orderId}</span>
                <span>{order.itemCode} / ${(order.amountCents / 100).toFixed(2)} {order.currency}</span>
                <Badge tone={order.status === "PAID" ? "green" : "amber"}>{order.status}</Badge>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[420px_1fr]">
          <form className="cyber-panel p-5" onSubmit={createTicket}>
            <div className="flex items-center gap-2">
              <Ticket size={18} className="text-cyber-cyan" />
              <h2 className="font-display text-xl font-bold">{t("adminCreateTicketTitle")}</h2>
            </div>
            <input value={ticketEmail} onChange={(event) => setTicketEmail(event.target.value)} required placeholder={t("adminRequesterEmail")} className="mt-4 w-full rounded-xl border border-cyber-border bg-cyber-bg px-3 py-2 text-sm outline-none focus:border-cyber-cyan" />
            <input value={ticketSubject} onChange={(event) => setTicketSubject(event.target.value)} required placeholder={t("adminSubject")} className="mt-3 w-full rounded-xl border border-cyber-border bg-cyber-bg px-3 py-2 text-sm outline-none focus:border-cyber-cyan" />
            <textarea value={ticketDescription} onChange={(event) => setTicketDescription(event.target.value)} required placeholder={t("adminTicketDescription")} className="mt-3 min-h-28 w-full rounded-xl border border-cyber-border bg-cyber-bg px-3 py-2 text-sm outline-none focus:border-cyber-cyan" />
            <button className="mt-3 rounded-xl bg-cyber-cyan px-4 py-2 text-sm font-semibold text-cyber-bg">{t("adminCreateTicket")}</button>
          </form>
          <div className="overflow-hidden rounded-card border border-cyber-border">
            <div className="flex items-center justify-between border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm font-semibold">
              <span>{t("adminSupportTickets")}</span>
              <button className="rounded-lg border border-cyber-border px-2 py-1 text-xs text-cyber-cyan" onClick={syncSupportInbox}>{t("adminSyncInbox")}</button>
            </div>
            {tickets.map((ticket) => (
              <div key={ticket.ticketId} className="grid gap-2 border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm last:border-b-0 md:grid-cols-[150px_1fr_100px_80px]">
                <span className="font-mono text-xs text-cyber-muted">{ticket.ticketId}</span>
                <span>{ticket.subject} / {ticket.requesterEmail}</span>
                <Badge tone={ticket.status === "OPEN" ? "amber" : "green"}>{ticket.status}</Badge>
                <button className="rounded-lg border border-cyber-border px-2 py-1 text-xs text-cyber-cyan" onClick={() => replyTicket(ticket.ticketId)}>{t("adminReply")}</button>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[420px_1fr]">
          <form className="cyber-panel p-5" onSubmit={createRefund}>
            <div className="flex items-center gap-2">
              <CreditCard size={18} className="text-cyber-amber" />
              <h2 className="font-display text-xl font-bold">{t("adminRefundTitle")}</h2>
            </div>
            <p className="mt-2 text-sm text-cyber-muted">{t("adminRefundBody")}</p>
            <input value={refundOrderNo} onChange={(event) => setRefundOrderNo(event.target.value)} required placeholder={t("adminOrderNo")} className="mt-4 w-full rounded-xl border border-cyber-border bg-cyber-bg px-3 py-2 text-sm outline-none focus:border-cyber-cyan" />
            <textarea value={refundReason} onChange={(event) => setRefundReason(event.target.value)} required placeholder={t("adminRefundReason")} className="mt-3 min-h-24 w-full rounded-xl border border-cyber-border bg-cyber-bg px-3 py-2 text-sm outline-none focus:border-cyber-cyan" />
            <button className="mt-3 rounded-xl bg-cyber-amber px-4 py-2 text-sm font-semibold text-cyber-bg">{t("adminCreateRefund")}</button>
          </form>
          <div className="overflow-hidden rounded-card border border-cyber-border">
            <div className="border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm font-semibold">{t("adminRefundRequests")}</div>
            {refunds.map((refund) => (
              <div key={refund.refundId} className="grid gap-2 border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm last:border-b-0 md:grid-cols-[130px_130px_1fr_180px]">
                <span className="font-mono text-xs text-cyber-muted">{refund.refundId}</span>
                <Badge tone={refund.status === "REQUESTED" ? "amber" : refund.status === "REJECTED" ? "red" : "green"}>{refund.status}</Badge>
                <span>{refund.orderId} / ${(refund.amountCents / 100).toFixed(2)} {refund.currency}</span>
                <span className="flex gap-2">
                  <button className="rounded-lg border border-cyber-border px-2 py-1 text-xs text-cyber-green" onClick={() => reviewRefund(refund.refundId, "APPROVED")}>{t("adminApprove")}</button>
                  <button className="rounded-lg border border-cyber-border px-2 py-1 text-xs text-cyber-cyan" onClick={() => reviewRefund(refund.refundId, "MANUALLY_REFUNDED")}>{t("adminDone")}</button>
                  <button className="rounded-lg border border-cyber-border px-2 py-1 text-xs text-cyber-red" onClick={() => reviewRefund(refund.refundId, "REJECTED")}>{t("adminReject")}</button>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 overflow-hidden rounded-card border border-cyber-border">
          <div className="border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm font-semibold">{t("adminAuditTrail")}</div>
          {auditLogs.map((log) => (
            <div key={log.logId} className="grid gap-2 border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm last:border-b-0 md:grid-cols-[150px_190px_130px_1fr_170px]">
              <span className="font-mono text-xs text-cyber-muted">{log.logId}</span>
              <span>{log.action}</span>
              <span className="text-cyber-muted">{log.targetType}</span>
              <span className="truncate">{log.reason || log.targetId}</span>
              <span className="truncate text-xs text-cyber-muted">{log.createdAt}</span>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
