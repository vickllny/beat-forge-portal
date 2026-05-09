"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  BrainCircuit,
  Disc3,
  Download,
  Gamepad2,
  ListMusic,
  RadioTower,
  ShieldCheck,
  Sparkles,
  Swords,
  WandSparkles,
  Waves,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Waveform } from "@/components/ui/waveform";
import { useI18n } from "@/lib/i18n";

const proofCards = [
  { title: "seoLandingProofLoopTitle", body: "seoLandingProofLoopBody", icon: Disc3 },
  { title: "seoLandingProofScenesTitle", body: "seoLandingProofScenesBody", icon: Gamepad2 },
  { title: "seoLandingProofExportsTitle", body: "seoLandingProofExportsBody", icon: Download },
  { title: "seoLandingProofRightsTitle", body: "seoLandingProofRightsBody", icon: ShieldCheck },
];

const useCases = [
  { title: "seoLandingUseCaseJamTitle", body: "seoLandingUseCaseJamBody", icon: RadioTower },
  { title: "seoLandingUseCaseIndieTitle", body: "seoLandingUseCaseIndieBody", icon: Boxes },
  { title: "seoLandingUseCaseBattleTitle", body: "seoLandingUseCaseBattleBody", icon: Swords },
  { title: "seoLandingUseCaseSfxTitle", body: "seoLandingUseCaseSfxBody", icon: ListMusic },
  { title: "seoLandingUseCaseEngineTitle", body: "seoLandingUseCaseEngineBody", icon: BrainCircuit },
];

const workflow = [
  { title: "seoLandingWorkflowStepOneTitle", body: "seoLandingWorkflowStepOneBody" },
  { title: "seoLandingWorkflowStepTwoTitle", body: "seoLandingWorkflowStepTwoBody" },
  { title: "seoLandingWorkflowStepThreeTitle", body: "seoLandingWorkflowStepThreeBody" },
  { title: "seoLandingWorkflowStepFourTitle", body: "seoLandingWorkflowStepFourBody" },
];

const comparison = [
  ["seoLandingCompareRowOne", "seoLandingCompareRowOneB"],
  ["seoLandingCompareRowTwo", "seoLandingCompareRowTwoB"],
  ["seoLandingCompareRowThree", "seoLandingCompareRowThreeB"],
  ["seoLandingCompareRowFour", "seoLandingCompareRowFourB"],
];

const faqs = [
  ["seoLandingFaqCommercialQ", "seoLandingFaqCommercialA"],
  ["seoLandingFaqLoopQ", "seoLandingFaqLoopA"],
  ["seoLandingFaqSfxQ", "seoLandingFaqSfxA"],
  ["seoLandingFaqGenericQ", "seoLandingFaqGenericA"],
  ["seoLandingFaqFormatsQ", "seoLandingFaqFormatsA"],
  ["seoLandingFaqTheoryQ", "seoLandingFaqTheoryA"],
];

export function SeoLandingContent() {
  const { t } = useI18n();

  return (
    <main className="min-h-screen bg-cyber-bg bg-cyberGlow text-cyber-text">
      <SiteHeader />
      <section className="relative overflow-hidden border-b border-cyber-border">
        <div className="absolute inset-0 bg-gridNoise bg-[length:48px_48px] opacity-55" />
        <div className="absolute -left-32 top-24 h-72 w-72 rounded-full bg-cyber-cyan/15 blur-3xl" />
        <div className="absolute right-0 top-8 h-96 w-96 rounded-full bg-cyber-purple/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.86fr] lg:px-8 lg:py-24">
          <div>
            <Badge>{t("seoLandingHeroEyebrow")}</Badge>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
              {t("seoLandingHeroTitle")}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-cyber-muted">
              {t("seoLandingHeroBody")}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link className="cyber-button px-5 py-3" href="/app/generate">
                <Sparkles size={18} /> {t("seoLandingPrimaryCta")}
              </Link>
              <Link className="cyber-button-secondary px-5 py-3" href="/pricing">
                {t("seoLandingSecondaryCta")} <ArrowRight size={18} />
              </Link>
            </div>
            <div className="mt-8 grid max-w-3xl gap-3 text-sm sm:grid-cols-3">
              {[t("seoLandingTrustOne"), t("seoLandingTrustTwo"), t("seoLandingTrustThree")].map((item) => (
                <div key={item} className="rounded-2xl border border-cyber-border bg-cyber-panel/60 p-4 text-cyber-muted">
                  <BadgeCheck className="mb-3 text-cyber-green" size={18} />
                  <span className="font-semibold text-cyber-text">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="cyber-panel p-5 shadow-neon">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-cyber-muted">Generated asset preview</p>
                <h2 className="mt-1 font-display text-2xl font-bold">Crystal Dungeon Loop</h2>
              </div>
              <Badge tone="green">Loop</Badge>
            </div>
            <Waveform className="mt-6" />
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {["BGM", "96 BPM", "OGG + WAV"].map((item) => (
                <div key={item} className="rounded-xl border border-cyber-border bg-cyber-panel p-3 text-sm text-cyber-muted">
                  <span className="font-semibold text-cyber-text">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-cyber-cyan/20 bg-cyber-cyan/5 p-4">
              <div className="flex items-center gap-3 text-sm font-semibold text-cyber-cyan">
                <Waves size={18} /> Realtime generation pipeline
              </div>
              <p className="mt-2 text-sm leading-6 text-cyber-muted">
                Scene template → async task → waveform preview → library export.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge tone="purple">{t("seoLandingHeroEyebrow")}</Badge>
          <h2 className="mt-4 font-display text-4xl font-bold">{t("seoLandingProofTitle")}</h2>
          <p className="mt-4 text-lg leading-8 text-cyber-muted">{t("seoLandingProofBody")}</p>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {proofCards.map((card) => (
            <article key={card.title} className="cyber-panel p-5 transition duration-200 hover:-translate-y-1 hover:border-cyber-cyan/40">
              <card.icon className="text-cyber-cyan" size={24} />
              <h3 className="mt-4 font-semibold">{t(card.title)}</h3>
              <p className="mt-2 text-sm leading-6 text-cyber-muted">{t(card.body)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-cyber-border bg-cyber-panel/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Badge>{t("seoLandingUseCasesBadge")}</Badge>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold">{t("seoLandingUseCasesTitle")}</h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {useCases.map((item) => (
              <article key={item.title} className="rounded-3xl border border-cyber-border bg-cyber-bg/45 p-5">
                <item.icon className="text-cyber-purple" size={24} />
                <h3 className="mt-4 font-semibold">{t(item.title)}</h3>
                <p className="mt-2 text-sm leading-6 text-cyber-muted">{t(item.body)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <Badge tone="green">{t("seoLandingWorkflowBadge")}</Badge>
          <h2 className="mt-4 font-display text-4xl font-bold">{t("seoLandingWorkflowTitle")}</h2>
        </div>
        <div className="grid gap-4">
          {workflow.map((step, index) => (
            <article key={step.title} className="cyber-panel flex gap-4 p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl border border-cyber-cyan/30 bg-cyber-cyan/10 font-display font-bold text-cyber-cyan">
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold">{t(step.title)}</h3>
                <p className="mt-2 text-sm leading-6 text-cyber-muted">{t(step.body)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="cyber-panel overflow-hidden">
          <div className="border-b border-cyber-border p-6">
            <h2 className="font-display text-3xl font-bold">{t("seoLandingCompareTitle")}</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-cyber-muted">{t("seoLandingCompareBody")}</p>
          </div>
          <div className="grid border-b border-cyber-border bg-cyber-panel/60 text-sm font-semibold sm:grid-cols-2">
            <div className="border-b border-cyber-border p-4 text-cyber-muted sm:border-b-0 sm:border-r">{t("seoLandingCompareGeneric")}</div>
            <div className="p-4 text-cyber-cyan">{t("seoLandingCompareBeatForge")}</div>
          </div>
          {comparison.map(([generic, beatForge]) => (
            <div key={generic} className="grid border-b border-cyber-border text-sm last:border-b-0 sm:grid-cols-2">
              <div className="border-b border-cyber-border p-4 text-cyber-muted sm:border-b-0 sm:border-r">{t(generic)}</div>
              <div className="p-4 text-cyber-text">{t(beatForge)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-cyber-border bg-cyber-panel/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Badge tone="purple">{t("seoLandingFaqBadge")}</Badge>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold">{t("seoLandingFaqTitle")}</h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {faqs.map(([question, answer]) => (
              <article key={question} className="rounded-3xl border border-cyber-border bg-cyber-bg/45 p-5">
                <h3 className="font-semibold">{t(question)}</h3>
                <p className="mt-3 text-sm leading-6 text-cyber-muted">{t(answer)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="cyber-panel relative overflow-hidden p-7 md:p-10">
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-cyber-cyan/10 blur-3xl" />
          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <WandSparkles className="text-cyber-green" size={28} />
              <h2 className="mt-4 font-display text-3xl font-bold">{t("seoLandingFinalTitle")}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-cyber-muted">{t("seoLandingFinalBody")}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link className="cyber-button" href="/app/generate">
                <Sparkles size={18} /> {t("seoLandingPrimaryCta")}
              </Link>
              <Link className="cyber-button-secondary" href="/pricing">
                {t("seoLandingSecondaryCta")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-cyber-border px-4 py-8 text-sm text-cyber-muted sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>{t("footerCopyright")}</p>
          <nav className="flex flex-wrap gap-4">
            <Link className="transition hover:text-cyber-cyan" href="/legal/terms">{t("termsOfService")}</Link>
            <Link className="transition hover:text-cyber-cyan" href="/legal/privacy">{t("privacyPolicy")}</Link>
            <Link className="transition hover:text-cyber-cyan" href="/legal/refund">{t("refundPolicy")}</Link>
            <a className="transition hover:text-cyber-cyan" href="mailto:support@beatforge.cc">{t("support")}</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
