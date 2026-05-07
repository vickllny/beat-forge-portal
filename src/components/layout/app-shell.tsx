"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AudioLines, Bell, ChevronLeft, ChevronRight } from "lucide-react";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { UserAccountMenu } from "@/components/layout/user-account-menu";
import { WorkspaceSearch } from "@/components/layout/workspace-search";
import { useI18n } from "@/lib/i18n";
import { navItems } from "@/lib/mock-data";
import { api, clearAuthSession, CREDIT_BALANCE_CHANGED_EVENT, getAccessToken, getStoredUser, type BillingSubscriptionResponse, type StoredUser } from "@/lib/api";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const [balance, setBalance] = useState<number | null>(null);
  const [subscription, setSubscription] = useState<BillingSubscriptionResponse | null>(null);
  const [user, setUser] = useState<StoredUser | null>(null);
  const [ready, setReady] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const navLabel: Record<string, string> = {
    Generate: t("generator"),
    Library: t("library"),
    Billing: t("billing"),
    Plugins: t("plugins"),
    Settings: t("settings"),
  };

  useEffect(() => {
    if (!getAccessToken()) {
      router.replace("/login");
      return;
    }
    setReady(true);
    setUser(getStoredUser());
    const refreshCredits = () => {
      api.getCredits().then((credits) => setBalance(credits.balance)).catch(() => setBalance(null));
    };
    api.getProfile()
      .then((profile) => setUser({ userId: profile.userId, email: profile.email, displayName: profile.displayName }))
      .catch(() => null);
    refreshCredits();
    api.getSubscription().then(setSubscription).catch(() => setSubscription(null));
    api.getOnboarding().then((status) => setShowOnboarding(!status.completed)).catch(() => setShowOnboarding(false));
    window.addEventListener(CREDIT_BALANCE_CHANGED_EVENT, refreshCredits);
    return () => window.removeEventListener(CREDIT_BALANCE_CHANGED_EVENT, refreshCredits);
  }, [router]);

  const logout = async () => {
    try {
      await api.logout();
    } catch {
      // If the token is invalid, clearing the browser session is still the right outcome.
    } finally {
      clearAuthSession();
      router.replace("/");
    }
  };

  const isActive = (href: string) => {
    if (href === "/app/library") return pathname === href || pathname.startsWith("/app/tracks/");
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const completeOnboarding = async () => {
    setShowOnboarding(false);
    try {
      await api.completeOnboarding();
    } catch {
      window.localStorage.setItem("beatforge.onboarding.completed", "1");
    }
  };

  if (!ready) {
    return (
      <div className="grid min-h-screen place-items-center bg-cyber-bg bg-cyberGlow text-cyber-muted">
        {t("checkingSession")}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cyber-bg bg-cyberGlow text-cyber-text">
      <header className="sticky top-0 z-40 border-b border-cyber-border/70 bg-cyber-bg/88 backdrop-blur-xl">
        <div className="flex h-20 items-center justify-between px-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3.5">
            <span className="grid size-11 place-items-center rounded-2xl border border-cyber-cyan/30 bg-cyber-cyan/10 text-cyber-cyan">
              <AudioLines size={22} />
            </span>
            <span className="font-display text-xl font-bold tracking-tight">Beat Forge AI</span>
          </Link>
          <WorkspaceSearch />
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button aria-label={t("notifications")} className="grid size-9 place-items-center rounded-lg border border-cyber-border bg-cyber-panel text-cyber-muted transition hover:text-cyber-cyan">
              <Bell size={16} />
            </button>
            <UserAccountMenu user={user} planName={subscription?.planName ?? null} balance={balance} onLogout={() => void logout()} compact />
          </div>
        </div>
      </header>
      <div className="flex items-start">
        <aside className={cn(
          "sticky top-20 hidden h-[calc(100vh-5rem)] shrink-0 border-r border-cyber-border bg-cyber-panel/40 p-4 transition-[width] duration-200 lg:block",
          sidebarCollapsed ? "w-20" : "w-64",
        )}>
          <button
            className={cn(
              "mb-4 flex w-full items-center rounded-xl border border-cyber-border bg-cyber-bg/70 px-3 py-2 text-xs font-semibold text-cyber-muted transition hover:border-cyber-cyan/40 hover:text-cyber-cyan",
              sidebarCollapsed ? "justify-center" : "justify-between",
            )}
            onClick={() => setSidebarCollapsed((next) => !next)}
            aria-label={sidebarCollapsed ? t("expandSidebar") : t("collapseSidebar")}
          >
            {sidebarCollapsed ? <ChevronRight size={17} /> : <><span>{t("workspaceNav")}</span><ChevronLeft size={17} /></>}
          </button>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-cyber-cyan/10 hover:text-cyber-cyan",
                  sidebarCollapsed ? "justify-center" : "gap-3",
                  isActive(item.href)
                    ? "border border-cyber-cyan/30 bg-cyber-cyan/10 text-cyber-cyan shadow-neon"
                    : "text-cyber-muted",
                )}
                title={navLabel[item.label] ?? item.label}
              >
                <item.icon size={17} />
                {sidebarCollapsed ? null : navLabel[item.label] ?? item.label}
              </Link>
            ))}
          </nav>
          <div className={cn("mt-8 rounded-card border border-cyber-purple/20 bg-cyber-purple/10 p-4", sidebarCollapsed ? "hidden" : "")}>
            <p className="text-sm font-semibold text-cyber-text">{t("studioPack")}</p>
            <p className="mt-2 text-xs leading-5 text-cyber-muted">{t("studioPackBody")}</p>
            <Link href="/pricing" className="mt-4 inline-flex text-xs font-semibold text-cyber-cyan">{t("upgradePlan")}</Link>
          </div>
        </aside>
        <main className="min-w-0 flex-1 px-4 py-4 sm:px-6 lg:px-8">{children}</main>
      </div>
      {showOnboarding ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-cyber-bg/80 px-4 backdrop-blur-sm">
          <div className="cyber-panel max-w-xl p-6 shadow-neon">
            <p className="text-sm font-semibold text-cyber-cyan">{t("startTour")}</p>
            <h2 className="mt-3 font-display text-3xl font-bold">{t("onboardingTitle")}</h2>
            <p className="mt-3 text-sm leading-6 text-cyber-muted">{t("onboardingBody")}</p>
            <div className="mt-5 space-y-3 text-sm text-cyber-muted">
              {[t("onboardingStepGenerate"), t("onboardingStepLibrary"), t("onboardingStepPackage"), t("onboardingStepBilling")].map((step, index) => (
                <p key={step} className="rounded-lg border border-cyber-border bg-cyber-panel px-3 py-2">
                  <span className="mr-2 text-cyber-cyan">0{index + 1}</span>{step}
                </p>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button className="cyber-button" onClick={() => void completeOnboarding()}>{t("finishOnboarding")}</button>
              <button className="cyber-button-secondary" onClick={() => void completeOnboarding()}>{t("skipOnboarding")}</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
