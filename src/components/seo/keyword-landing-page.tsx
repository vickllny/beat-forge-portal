import Link from "next/link";
import { ArrowRight, BadgeCheck, Boxes, BrainCircuit, Disc3, Download, Gamepad2, ListMusic, RadioTower, ShieldCheck, Sparkles, Swords, WandSparkles, Waves } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Waveform } from "@/components/ui/waveform";
import type { SeoKeywordPage } from "@/lib/seo-keyword-pages";

const proofIcons = [Disc3, Gamepad2, Download, ShieldCheck];
const useCaseIcons = [RadioTower, Boxes, Swords, ListMusic, BrainCircuit];

type KeywordLandingPageProps = {
  page: SeoKeywordPage;
};

export function KeywordLandingPage({ page }: KeywordLandingPageProps) {
  return (
    <main className="min-h-screen bg-cyber-bg bg-cyberGlow text-cyber-text">
      <SiteHeader />
      <section className="relative overflow-hidden border-b border-cyber-border">
        <div className="absolute inset-0 bg-gridNoise bg-[length:48px_48px] opacity-55" />
        <div className="absolute -left-32 top-24 h-72 w-72 rounded-full bg-cyber-cyan/15 blur-3xl" />
        <div className="absolute right-0 top-8 h-96 w-96 rounded-full bg-cyber-purple/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.86fr] lg:px-8 lg:py-24">
          <div>
            <Badge>{page.badge}</Badge>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
              {page.h1}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-cyber-muted">
              {page.heroBody}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link className="cyber-button px-5 py-3" href="/app/generate">
                <Sparkles size={18} /> Start generating
              </Link>
              <Link className="cyber-button-secondary px-5 py-3" href="/pricing">
                View pricing <ArrowRight size={18} />
              </Link>
            </div>
            <div className="mt-8 grid max-w-3xl gap-3 text-sm sm:grid-cols-3">
              {page.trust.map((item) => (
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
                <h2 className="mt-1 font-display text-2xl font-bold">{page.previewTitle}</h2>
              </div>
              <Badge tone="green">Ready</Badge>
            </div>
            <Waveform className="mt-6" />
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {page.previewTags.map((item) => (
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
                Scene template to async task to waveform preview to library export.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge tone="purple">{page.badge}</Badge>
          <h2 className="mt-4 font-display text-4xl font-bold">{page.proofTitle}</h2>
          <p className="mt-4 text-lg leading-8 text-cyber-muted">{page.proofBody}</p>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {page.proofCards.map((card, index) => {
            const Icon = proofIcons[index % proofIcons.length];
            return (
              <article key={card.title} className="cyber-panel p-5 transition duration-200 hover:-translate-y-1 hover:border-cyber-cyan/40">
                <Icon className="text-cyber-cyan" size={24} />
                <h3 className="mt-4 font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-cyber-muted">{card.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-cyber-border bg-cyber-panel/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Badge>{page.useCasesBadge}</Badge>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold">{page.useCasesTitle}</h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {page.useCases.map((item, index) => {
              const Icon = useCaseIcons[index % useCaseIcons.length];
              return (
                <article key={item.title} className="rounded-3xl border border-cyber-border bg-cyber-bg/45 p-5">
                  <Icon className="text-cyber-purple" size={24} />
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-cyber-muted">{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <Badge tone="green">{page.workflowBadge}</Badge>
          <h2 className="mt-4 font-display text-4xl font-bold">{page.workflowTitle}</h2>
        </div>
        <div className="grid gap-4">
          {page.workflow.map((step, index) => (
            <article key={step.title} className="cyber-panel flex gap-4 p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl border border-cyber-cyan/30 bg-cyber-cyan/10 font-display font-bold text-cyber-cyan">
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-cyber-muted">{step.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="cyber-panel overflow-hidden">
          <div className="border-b border-cyber-border p-6">
            <h2 className="font-display text-3xl font-bold">{page.comparisonTitle}</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-cyber-muted">{page.comparisonBody}</p>
          </div>
          <div className="grid border-b border-cyber-border bg-cyber-panel/60 text-sm font-semibold sm:grid-cols-2">
            <div className="border-b border-cyber-border p-4 text-cyber-muted sm:border-b-0 sm:border-r">{page.genericLabel}</div>
            <div className="p-4 text-cyber-cyan">{page.beatForgeLabel}</div>
          </div>
          {page.comparisonRows.map((row) => (
            <div key={row.generic} className="grid border-b border-cyber-border text-sm last:border-b-0 sm:grid-cols-2">
              <div className="border-b border-cyber-border p-4 text-cyber-muted sm:border-b-0 sm:border-r">{row.generic}</div>
              <div className="p-4 text-cyber-text">{row.beatForge}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-cyber-border bg-cyber-panel/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Badge tone="purple">{page.faqBadge}</Badge>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold">{page.faqTitle}</h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {page.faqs.map((faq) => (
              <article key={faq.question} className="rounded-3xl border border-cyber-border bg-cyber-bg/45 p-5">
                <h3 className="font-semibold">{faq.question}</h3>
                <p className="mt-3 text-sm leading-6 text-cyber-muted">{faq.answer}</p>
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
              <h2 className="mt-4 font-display text-3xl font-bold">{page.finalTitle}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-cyber-muted">{page.finalBody}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link className="cyber-button" href="/app/generate">
                <Sparkles size={18} /> Start generating
              </Link>
              <Link className="cyber-button-secondary" href="/pricing">
                View pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-cyber-border px-4 py-8 text-sm text-cyber-muted sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Beat Forge AI. Game-ready AI music for builders.</p>
          <nav className="flex flex-wrap gap-4">
            <Link className="transition hover:text-cyber-cyan" href="/legal/terms">Terms of Service</Link>
            <Link className="transition hover:text-cyber-cyan" href="/legal/privacy">Privacy Policy</Link>
            <Link className="transition hover:text-cyber-cyan" href="/legal/refund">Refund Policy</Link>
            <a className="transition hover:text-cyber-cyan" href="mailto:support@beatforge.cc">Support</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
