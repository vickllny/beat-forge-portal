"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AudioLines, Cpu, LogIn, Sparkles, Waves } from "lucide-react";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { UserAccountMenu } from "@/components/layout/user-account-menu";
import { AUTH_SESSION_CHANGED_EVENT, api, clearAuthSession, getStoredUser, hasAuthSession, type StoredUser } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export function SiteHeader() {
  const { t } = useI18n();
  const router = useRouter();
  const [user, setUser] = useState<StoredUser | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [planName, setPlanName] = useState<string | null>(null);
  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    const syncAuthState = () => {
      const loggedIn = hasAuthSession();
      setIsLoggedIn(loggedIn);
      setUser(getStoredUser());
      if (loggedIn) {
        api.getSubscription().then((subscription) => setPlanName(subscription.planName)).catch(() => setPlanName(null));
        api.getCredits().then((credits) => setBalance(credits.balance)).catch(() => setBalance(null));
      } else {
        setPlanName(null);
        setBalance(null);
      }
    };
    syncAuthState();
    window.addEventListener(AUTH_SESSION_CHANGED_EVENT, syncAuthState);
    window.addEventListener("storage", syncAuthState);
    return () => {
      window.removeEventListener(AUTH_SESSION_CHANGED_EVENT, syncAuthState);
      window.removeEventListener("storage", syncAuthState);
    };
  }, []);

  const logout = async () => {
    try {
      await api.logout();
    } catch {
      // Local logout should still work if the token is already expired.
    } finally {
      clearAuthSession();
      router.push("/");
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-cyber-cyan/15 bg-cyber-panel/80 backdrop-blur-2xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyber-cyan/70 to-transparent" />
      <div className="relative mx-auto flex h-24 max-w-[92rem] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-3.5">
          <span className="relative grid size-12 place-items-center rounded-2xl border border-cyber-cyan/35 bg-cyber-cyan/10 text-cyber-cyan shadow-neon">
            <span className="absolute -right-1 -top-1 size-3 rounded-full border border-cyber-bg bg-cyber-green shadow-[0_0_18px_rgba(84,255,184,0.8)]" />
            <AudioLines size={23} />
          </span>
          <span>
            <span className="block font-display text-xl font-bold tracking-tight text-cyber-text">Beat Forge AI</span>
            <span className="mt-1 hidden items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-cyber-muted sm:flex">
              <Cpu size={12} className="text-cyber-cyan" /> {t("aiAudioEngine")}
            </span>
          </span>
        </Link>
        <nav className="ml-12 hidden items-center gap-9 text-[14px] font-medium tracking-wide text-cyber-muted md:flex xl:ml-16">
          <Link className="relative py-2 transition after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-cyber-cyan after:transition hover:text-cyber-cyan hover:after:scale-x-100" href="/app/generate">{t("generator")}</Link>
          <Link className="relative py-2 transition after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-cyber-cyan after:transition hover:text-cyber-cyan hover:after:scale-x-100" href="/app/library">{t("library")}</Link>
          <Link className="relative py-2 transition after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-cyber-cyan after:transition hover:text-cyber-cyan hover:after:scale-x-100" href="/pricing">{t("pricing")}</Link>
          <Link className="relative py-2 transition after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-cyber-cyan after:transition hover:text-cyber-cyan hover:after:scale-x-100" href="/admin">{t("admin")}</Link>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-cyber-green/25 bg-cyber-green/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyber-green lg:inline-flex">
            <Waves size={13} /> {t("realtimeForge")}
          </span>
          <LanguageSwitcher />
          {isLoggedIn ? (
            <>
              <Link className="cyber-button" href="/app/generate">
                <Sparkles size={16} /> {t("enterApp")}
              </Link>
              <UserAccountMenu user={user} planName={planName} balance={balance} onLogout={() => void logout()} compact />
            </>
          ) : (
            <>
              <Link className="cyber-button-secondary hidden sm:inline-flex" href="/login">
                <LogIn size={16} /> {t("signIn")}
              </Link>
              <Link className="cyber-button" href="/app/generate">
                <Sparkles size={16} /> {t("start")}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
