"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  Castle,
  Crown,
  Disc3,
  Download,
  Drama,
  Gamepad2,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Trees,
  Trophy,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Waveform } from "@/components/ui/waveform";
import { AUTH_SESSION_CHANGED_EVENT, hasAuthSession } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

const homeScenes = [
  { nameKey: "sceneBossFight", promptKey: "sceneBossFightPrompt", icon: Crown },
  { nameKey: "sceneDungeon", promptKey: "sceneDungeonPrompt", icon: Castle },
  { nameKey: "sceneMainMenu", promptKey: "sceneMainMenuPrompt", icon: Gamepad2 },
  { nameKey: "sceneVictory", promptKey: "sceneVictoryPrompt", icon: Trophy },
  { nameKey: "sceneSciFiLab", promptKey: "sceneSciFiLabPrompt", icon: Rocket },
  { nameKey: "sceneForest", promptKey: "sceneForestPrompt", icon: Trees },
  { nameKey: "scenePuzzle", promptKey: "scenePuzzlePrompt", icon: BrainCircuit },
  { nameKey: "sceneUiSfx", promptKey: "sceneUiSfxPrompt", icon: Disc3 },
];

const homeHighlights = [
  { labelKey: "featureLoopReady", detailKey: "featureLoopReadyBody", icon: Disc3 },
  { labelKey: "featureCommercialLicense", detailKey: "featureCommercialLicenseBody", icon: ShieldCheck },
  { labelKey: "featureEngineExport", detailKey: "featureEngineExportBody", icon: BadgeCheck },
  { labelKey: "featureRemixControls", detailKey: "featureRemixControlsBody", icon: Drama },
];

export default function HomePage() {
  const { t } = useI18n();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const syncAuthState = () => setIsLoggedIn(hasAuthSession());
    syncAuthState();
    window.addEventListener(AUTH_SESSION_CHANGED_EVENT, syncAuthState);
    window.addEventListener("storage", syncAuthState);
    return () => {
      window.removeEventListener(AUTH_SESSION_CHANGED_EVENT, syncAuthState);
      window.removeEventListener("storage", syncAuthState);
    };
  }, []);

  return (
    <main className="min-h-screen bg-cyber-bg bg-cyberGlow text-cyber-text">
      <SiteHeader />
      <section className="relative overflow-hidden border-b border-cyber-border">
        <div className="absolute inset-0 bg-gridNoise bg-[length:48px_48px] opacity-60" />
        <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:px-8">
          <div className="animate-rise-in">
            <Badge>{t("heroBadge")}</Badge>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-tight text-cyber-text sm:text-6xl">
              {t("heroTitle")}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-cyber-muted">
              {t("heroBody")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="cyber-button px-5 py-3" href="/app/generate">
                <Sparkles size={18} /> {isLoggedIn ? t("continueCreating") : t("startCreating")}
              </Link>
              <Link className="cyber-button-secondary px-5 py-3" href="#templates">
                {t("exploreTemplates")} <ArrowRight size={18} />
              </Link>
            </div>
            <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3 text-sm">
              {[t("loopBgm"), t("commercialUse"), t("engineExport")].map((item) => (
                <div key={item} className="border-l border-cyber-cyan/40 pl-3 text-cyber-muted">
                  <span className="block font-semibold text-cyber-text">{item}</span>
                  {t("readyForMvp")}
                </div>
              ))}
            </div>
          </div>
          <div className="cyber-panel p-5 animate-rise-in [animation-delay:120ms]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-cyber-muted">{t("nowGenerating")}</p>
                <h2 className="mt-1 font-display text-2xl font-bold">Dark Fantasy Boss Fight</h2>
              </div>
              <Badge tone="green">{t("ready")}</Badge>
            </div>
            <Waveform className="mt-6" />
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button className="cyber-button">
                <Play size={16} /> {t("preview")}
              </button>
              <button className="cyber-button-secondary">
                <Download size={16} /> {t("exportOgg")}
              </button>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {["120s", t("loopable"), "Choir + Drums"].map((item) => (
                <div key={item} className="rounded-lg border border-cyber-border bg-cyber-panel p-3 text-sm text-cyber-muted">
                  <span className="text-cyber-text">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="templates" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Badge tone="purple">{t("sceneTemplates")}</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold">{t("templatesTitle")}</h2>
          </div>
          <Link href="/app/generate" className="cyber-button-secondary">
            {t("openGenerator")} <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeScenes.map((scene) => (
            <div key={scene.nameKey} className="cyber-panel p-5 transition duration-200 hover:-translate-y-1 hover:border-cyber-cyan/40">
              <scene.icon className="text-cyber-cyan" size={24} />
              <h3 className="mt-4 font-semibold">{t(scene.nameKey)}</h3>
              <p className="mt-2 text-sm leading-6 text-cyber-muted">{t(scene.promptKey)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-cyber-border bg-cyber-panel/35">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {homeHighlights.map((feature) => (
            <div key={feature.labelKey} className="p-2">
              <feature.icon className="text-cyber-purple" size={24} />
              <h3 className="mt-4 font-semibold">{t(feature.labelKey)}</h3>
              <p className="mt-2 text-sm leading-6 text-cyber-muted">{t(feature.detailKey)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="cyber-panel flex flex-col justify-between gap-6 p-6 md:flex-row md:items-center">
          <div>
            <ShieldCheck className="text-cyber-green" size={26} />
            <h2 className="mt-3 font-display text-2xl font-bold">{t("shipTitle")}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-cyber-muted">{t("shipBody")}</p>
          </div>
          <Link className="cyber-button" href="/pricing">{t("viewPricing")}</Link>
        </div>
      </section>
      <footer className="border-t border-cyber-border px-4 py-8 text-sm text-cyber-muted sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>{t("footerCopyright")}</p>
          <nav className="flex flex-wrap gap-4">
            <Link className="transition hover:text-cyber-cyan" href="/legal/terms">{t("termsOfService")}</Link>
            <Link className="transition hover:text-cyber-cyan" href="/legal/privacy">{t("privacyPolicy")}</Link>
            <Link className="transition hover:text-cyber-cyan" href="/legal/refund">{t("refundPolicy")}</Link>
            <a className="transition hover:text-cyber-cyan" href="mailto:support@beatsforge.cc">{t("support")}</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
