 "use client";

import Link from "next/link";
import { Check, CreditCard, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/lib/i18n";
import { creditPacks, pricingPlans } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function PricingPage() {
  const { t } = useI18n();

  return (
    <main className="min-h-screen bg-cyber-bg bg-cyberGlow text-cyber-text">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge>{t("pricingBadge")}</Badge>
          <h1 className="mt-4 font-display text-5xl font-bold">{t("pricingTitle")}</h1>
          <p className="mt-4 text-lg leading-8 text-cyber-muted">{t("pricingBody")}</p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-5">
          {pricingPlans.map((plan) => (
            <div key={plan.name} className={cn("cyber-panel p-6", plan.featured && "border-cyber-cyan/50 shadow-neon")}>
              {plan.featured ? <Badge className="mb-4">{t("mostUseful")}</Badge> : <div className="mb-4 h-7" />}
              <h2 className="font-display text-2xl font-bold">{plan.name}</h2>
              <p className="mt-2 text-sm text-cyber-muted">{plan.audience}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-4xl font-bold">{plan.price}</span>
                {plan.price.startsWith("$") ? <span className="mb-1 text-cyber-muted">{t("perMonth")}</span> : null}
              </div>
              <p className="mt-3 text-sm font-medium text-cyber-cyan">{plan.credits}</p>
              <ul className="mt-6 space-y-3 text-sm text-cyber-muted">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check size={16} className="mt-0.5 shrink-0 text-cyber-green" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/app/billing" className={cn("mt-7 w-full", plan.featured ? "cyber-button" : "cyber-button-secondary")}>
                <CreditCard size={16} /> {t("choose")} {plan.name}
              </Link>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-card border border-cyber-purple/20 bg-cyber-purple/10 p-5 text-sm text-cyber-muted">
          <Sparkles className="mb-3 text-cyber-purple" size={22} />
          {t("creditModel")}
        </div>
        <section className="mt-8">
          <Badge tone="amber">{t("topUps")}</Badge>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {creditPacks.map((pack) => (
              <div key={pack.name} className="cyber-panel p-5">
                <h2 className="font-display text-xl font-bold">{pack.name}</h2>
                <p className="mt-2 text-sm text-cyber-muted">{pack.audience}</p>
                <p className="mt-5 font-display text-3xl font-bold">{pack.price}</p>
                <Link href="/app/billing" className="mt-5 cyber-button-secondary w-full">
                  <CreditCard size={16} /> {t("addCredits")}
                </Link>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
