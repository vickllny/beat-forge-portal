"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, CreditCard, LogOut, Settings, UserRound } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { StoredUser } from "@/lib/api";
import { cn } from "@/lib/utils";

export function UserAccountMenu({
  user,
  planName,
  balance,
  onLogout,
  compact = false,
}: {
  user: StoredUser | null;
  planName?: string | null;
  balance?: number | null;
  onLogout: () => void;
  compact?: boolean;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const displayName = user?.displayName || user?.email || t("account");
  const visiblePlan = planName || t("freePlan");

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("mousedown", close);
    return () => window.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={menuRef} className="relative">
      <button
        className={cn(
          "flex items-center gap-3 rounded-2xl border border-cyber-cyan/25 bg-cyber-panel/85 px-3 py-2 text-left shadow-[0_14px_44px_rgba(0,0,0,0.26)] transition hover:border-cyber-cyan/45 hover:bg-cyber-cyan/10",
          compact ? "grid size-9 place-items-center gap-0 rounded-lg p-0 shadow-none" : "",
          open ? "border-cyber-cyan/50 bg-cyber-cyan/10" : "",
        )}
        onClick={() => setOpen((next) => !next)}
        aria-expanded={open}
      >
        <span className={cn("grid place-items-center bg-cyber-cyan/12 text-cyber-cyan", compact ? "size-9 rounded-lg bg-transparent" : "size-9 rounded-full")}>
          <UserRound size={compact ? 16 : 17} />
        </span>
        <span className={cn("hidden min-w-0 sm:block", compact ? "sm:hidden" : "")}>
          <span className="block max-w-32 truncate text-sm font-semibold text-cyber-text">{displayName}</span>
          <span className="mt-0.5 inline-flex items-center gap-1 rounded-full border border-cyber-amber/30 bg-cyber-amber/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-cyber-amber">
            {visiblePlan}
          </span>
        </span>
        <ChevronDown size={15} className={cn("text-cyber-muted transition", compact ? "hidden" : "", open ? "rotate-180 text-cyber-cyan" : "")} />
      </button>

      {open ? (
        <div className="absolute right-0 mt-3 w-72 overflow-hidden rounded-2xl border border-cyber-border bg-cyber-bg/95 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-xl">
          <div className="rounded-xl border border-cyber-cyan/15 bg-cyber-cyan/10 p-3">
            <p className="truncate text-sm font-semibold text-cyber-text">{displayName}</p>
            <p className="mt-1 truncate text-xs text-cyber-muted">{user?.email ?? "--"}</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <span className="rounded-lg border border-cyber-amber/25 bg-cyber-amber/10 px-2 py-1.5 text-cyber-amber">
                {t("currentPlan")}: {visiblePlan}
              </span>
              <span className="rounded-lg border border-cyber-cyan/25 bg-cyber-cyan/10 px-2 py-1.5 text-cyber-cyan">
                {balance ?? "--"} {t("credits")}
              </span>
            </div>
          </div>
          <Link className="mt-2 flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-cyber-muted transition hover:bg-cyber-cyan/10 hover:text-cyber-cyan" href="/app/settings" onClick={() => setOpen(false)}>
            <Settings size={16} /> {t("profileSecurity")}
          </Link>
          <Link className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-cyber-muted transition hover:bg-cyber-cyan/10 hover:text-cyber-cyan" href="/app/billing" onClick={() => setOpen(false)}>
            <CreditCard size={16} /> {t("manageBilling")}
          </Link>
          <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-cyber-muted transition hover:bg-cyber-amber/10 hover:text-cyber-amber" onClick={onLogout}>
            <LogOut size={16} /> {t("logout")}
          </button>
        </div>
      ) : null}
    </div>
  );
}
