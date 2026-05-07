"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AudioLines, Command, Loader2, Search, Sparkles } from "lucide-react";
import { api, type AssetSummaryResponse } from "@/lib/api";
import { scenes } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type SearchResult = {
  id: string;
  type: "asset" | "scene";
  title: string;
  subtitle: string;
  href: string;
};

export function WorkspaceSearch() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [assets, setAssets] = useState<AssetSummaryResponse[]>([]);
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    const onMouseDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onMouseDown);
    };
  }, []);

  useEffect(() => {
    if (!open || assets.length > 0 || isLoading) return;
    setIsLoading(true);
    api.listAssets()
      .then(setAssets)
      .catch(() => setAssets([]))
      .finally(() => setIsLoading(false));
  }, [assets.length, isLoading, open]);

  const results = useMemo<SearchResult[]>(() => {
    const normalized = query.trim().toLowerCase();
    const assetResults = assets.map((asset) => ({
      id: asset.assetId,
      type: "asset" as const,
      title: asset.title,
      subtitle: `${asset.scene} / ${asset.genre} / ${asset.taskId}`,
      href: `/app/tracks/${asset.assetId}`,
    }));
    const sceneResults = scenes.map((scene) => ({
      id: scene.name,
      type: "scene" as const,
      title: scene.name,
      subtitle: `${t("scene")} / ${scene.tone}`,
      href: `/app/generate?scene=${encodeURIComponent(scene.name)}`,
    }));
    const merged = [...assetResults, ...sceneResults];
    if (!normalized) return merged.slice(0, 8);
    return merged.filter((item) => `${item.title} ${item.subtitle}`.toLowerCase().includes(normalized)).slice(0, 10);
  }, [assets, query, t]);

  return (
    <div ref={containerRef} className="relative hidden w-full max-w-xl lg:block">
      <div className={cn(
        "flex items-center gap-2 rounded-2xl border border-cyber-border bg-cyber-panel/80 px-4 py-2.5 text-sm text-cyber-muted transition",
        open ? "border-cyber-cyan/40 shadow-[0_0_28px_rgba(49,230,255,0.12)]" : "",
      )}>
        <Search size={16} />
        <input
          ref={inputRef}
          className="min-w-0 flex-1 bg-transparent text-cyber-text outline-none placeholder:text-cyber-muted"
          placeholder={t("searchPlaceholder")}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
        />
        <span className="ml-auto inline-flex items-center gap-1 rounded border border-cyber-border px-2 py-0.5 text-xs">
          <Command size={12} /> K
        </span>
      </div>

      {open ? (
        <div className="absolute inset-x-0 top-full z-50 mt-3 overflow-hidden rounded-2xl border border-cyber-border bg-cyber-bg/95 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-xl">
          {isLoading ? (
            <p className="flex items-center gap-2 px-3 py-3 text-sm text-cyber-muted">
              <Loader2 size={15} className="animate-spin" /> {t("searchLoading")}
            </p>
          ) : null}
          {!isLoading && results.length === 0 ? (
            <p className="px-3 py-3 text-sm text-cyber-muted">{t("searchNoResults")}</p>
          ) : null}
          {!isLoading && results.map((result) => (
            <Link
              key={`${result.type}-${result.id}`}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition hover:bg-cyber-cyan/10"
              href={result.href}
              onClick={() => setOpen(false)}
            >
              <span className="grid size-9 place-items-center rounded-lg border border-cyber-cyan/20 bg-cyber-cyan/10 text-cyber-cyan">
                {result.type === "asset" ? <AudioLines size={16} /> : <Sparkles size={16} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-cyber-text">{result.title}</span>
                <span className="mt-0.5 block truncate text-xs text-cyber-muted">{result.subtitle}</span>
              </span>
              <span className="rounded-full border border-cyber-border px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-cyber-muted">
                {result.type === "asset" ? t("asset") : t("scene")}
              </span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
