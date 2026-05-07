"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CreditCard, Download, Gem, ReceiptText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { api, type BillingOrderResponse, type BillingSubscriptionResponse, type CheckoutResponse, type CreditSummaryResponse } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function BillingPage() {
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const [credits, setCredits] = useState<CreditSummaryResponse | null>(null);
  const [subscription, setSubscription] = useState<BillingSubscriptionResponse | null>(null);
  const [orders, setOrders] = useState<BillingOrderResponse[]>([]);
  const [latestCheckout, setLatestCheckout] = useState<CheckoutResponse | null>(null);
  const [error, setError] = useState("");
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const loadBilling = () => {
    api.getCredits()
      .then(setCredits)
      .catch((err) => setError(err instanceof Error ? err.message : t("failedLoadCredits")));
    api.getSubscription()
      .then(setSubscription)
      .catch(() => undefined);
    api.listBillingOrders()
      .then(setOrders)
      .catch(() => undefined);
  };

  useEffect(() => {
    loadBilling();
  }, [t]);

  useEffect(() => {
    const checkoutState = searchParams.get("checkout");
    if (checkoutState === "success") {
      setCheckoutMessage("Checkout returned successfully. If the webhook is delayed, refresh this page in a few seconds.");
      loadBilling();
    }
    if (checkoutState === "cancel") {
      setCheckoutMessage("Checkout was canceled and no payment was captured.");
    }
  }, [searchParams]);

  const checkout = async (itemCode: string) => {
    setCheckoutMessage("");
    const result = await api.createCheckout(itemCode);
    setLatestCheckout(result);
    setCheckoutMessage(`${result.provider} ${result.mode}: ${result.message}`);
    if (result.provider !== "LOCAL" && /^https?:\/\//.test(result.checkoutUrl)) {
      window.location.href = result.checkoutUrl;
      return;
    }
    setOrders(await api.listBillingOrders());
  };

  const confirmLocalCheckout = async () => {
    if (!latestCheckout) return;
    const result = await api.confirmLocalCheckout(latestCheckout.checkoutId);
    setCheckoutMessage(`${result.itemCode} ${result.status}: +${result.credits} credits`);
    setLatestCheckout(null);
    const [nextCredits, nextOrders, nextSubscription] = await Promise.all([
      api.getCredits(),
      api.listBillingOrders(),
      api.getSubscription(),
    ]);
    setCredits(nextCredits);
    setOrders(nextOrders);
    setSubscription(nextSubscription);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <section className="cyber-panel p-6">
        <Badge tone="amber">{credits?.planName ?? t("plan")}</Badge>
        <h1 className="mt-4 font-display text-3xl font-bold">{t("creditsSubscription")}</h1>
        {error ? <p className="mt-4 rounded-lg border border-cyber-amber/30 bg-cyber-amber/10 px-3 py-2 text-sm text-cyber-amber">{error}</p> : null}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            [t("balance"), credits?.balance ?? "--"],
            [t("monthlyLimit"), credits?.monthlyLimit ?? "--"],
            [t("usedThisMonth"), credits?.usedThisMonth ?? "--"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-card border border-cyber-border bg-cyber-panel p-5">
              <p className="text-sm text-cyber-muted">{label}</p>
              <p className="mt-2 font-display text-3xl font-bold">{value}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-8 font-semibold">{t("creditTransactions")}</h2>
        <div className="mt-4 overflow-hidden rounded-card border border-cyber-border">
          {(credits?.transactions ?? []).map((transaction) => (
            <div key={transaction.transactionId} className="grid gap-2 border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm last:border-b-0 md:grid-cols-[160px_1fr_120px]">
              <span className="font-mono text-xs text-cyber-muted">{transaction.transactionId}</span>
              <span>{transaction.detail}</span>
              <span className={transaction.amount > 0 ? "text-cyber-green" : "text-cyber-amber"}>{transaction.amount > 0 ? "+" : ""}{transaction.amount} {t("credits")}</span>
            </div>
          ))}
          {credits && credits.transactions.length === 0 ? <p className="bg-cyber-panel px-4 py-3 text-sm text-cyber-muted">{t("noTransactions")}</p> : null}
        </div>
        <h2 className="mt-8 font-semibold">{t("availablePlans")}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {(subscription?.plans ?? []).filter((plan) => plan.code !== "FREE").slice(0, 4).map((plan) => (
            <div key={plan.code} className="rounded-card border border-cyber-border bg-cyber-panel p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{plan.name}</h3>
                  <p className="mt-1 text-xs text-cyber-muted">{plan.audience}</p>
                </div>
                <Badge tone="cyan">${plan.monthlyPriceUsd ?? t("custom")}</Badge>
              </div>
              <p className="mt-3 text-sm text-cyber-muted">{plan.monthlyCredits ?? t("custom")} {t("monthlyCredits")}</p>
              <button className="mt-4 cyber-button-secondary w-full" onClick={() => checkout(plan.code)}>
                <CreditCard size={16} /> {t("startCheckout")}
              </button>
            </div>
          ))}
        </div>
        {checkoutMessage ? <p className="mt-4 rounded-lg border border-cyber-cyan/30 bg-cyber-cyan/10 px-3 py-2 text-sm text-cyber-cyan">{checkoutMessage}</p> : null}
        {latestCheckout?.provider === "LOCAL" ? (
          <button className="mt-3 cyber-button w-full md:w-auto" onClick={confirmLocalCheckout}>
            <ReceiptText size={16} /> Confirm local payment
          </button>
        ) : null}
        <h2 className="mt-8 font-semibold">{t("orders")}</h2>
        <div className="mt-4 overflow-hidden rounded-card border border-cyber-border">
          {orders.map((order) => (
            <div key={order.orderId} className="grid gap-2 border-b border-cyber-border bg-cyber-panel px-4 py-3 text-sm last:border-b-0 md:grid-cols-[140px_1fr_120px_100px]">
              <span className="font-mono text-xs text-cyber-muted">{order.orderId}</span>
              <span>{order.itemCode} · {order.mode} · ${(order.amountCents / 100).toFixed(2)} {order.currency}</span>
              <span className="text-cyber-cyan">+{order.credits} {t("credits")}</span>
              <Badge tone={order.status === "PAID" ? "green" : "amber"}>{order.status}</Badge>
            </div>
          ))}
          {orders.length === 0 ? <p className="bg-cyber-panel px-4 py-3 text-sm text-cyber-muted">{t("noTransactions")}</p> : null}
        </div>
      </section>
      <aside className="space-y-6">
        <div className="cyber-panel p-5">
          <Gem className="text-cyber-cyan" size={24} />
          <h2 className="mt-4 font-semibold">{t("upgradeStudio")}</h2>
          <p className="mt-2 text-sm leading-6 text-cyber-muted">{t("upgradeStudioBody")}</p>
          <Link className="mt-5 cyber-button w-full" href="/pricing">
            <CreditCard size={16} /> {t("comparePlans")}
          </Link>
        </div>
        <div className="cyber-panel p-5">
          <h2 className="font-semibold">{t("exports")}</h2>
          <div className="mt-4 space-y-2">
            <button className="cyber-button-secondary w-full justify-start"><Download size={16} /> {t("downloadInvoices")}</button>
            <button className="cyber-button-secondary w-full justify-start"><ReceiptText size={16} /> {t("licenseRecords")}</button>
          </div>
        </div>
      </aside>
    </div>
  );
}
