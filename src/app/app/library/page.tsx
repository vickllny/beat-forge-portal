"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Download, Filter, Repeat, Search, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { api, type AssetSummaryResponse, type TaskDetailResponse } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { REALTIME_EVENT, type RealtimeMessage } from "@/lib/realtime";

export default function LibraryPage() {
  const { t } = useI18n();
  const [assets, setAssets] = useState<AssetSummaryResponse[]>([]);
  const [tasks, setTasks] = useState<TaskDetailResponse[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [keyword, setKeyword] = useState("");
  const [sceneFilter, setSceneFilter] = useState("ALL");
  const [genreFilter, setGenreFilter] = useState("ALL");
  const [loopFilter, setLoopFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("NEWEST");

  useEffect(() => {
    Promise.all([api.listAssets(), api.listTasks()])
      .then(([nextAssets, nextTasks]) => {
        setAssets(nextAssets);
        setTasks(nextTasks);
      })
      .catch((err) => setError(err instanceof Error ? err.message : t("failedLoadAsset")))
      .finally(() => setIsLoading(false));
  }, [t]);

  useEffect(() => {
    let refreshTimer: number | null = null;

    const refresh = () => {
      Promise.all([api.listAssets(), api.listTasks()])
        .then(([nextAssets, nextTasks]) => {
          setAssets(nextAssets);
          setTasks(nextTasks);
        })
        .catch(() => null);
    };

    const scheduleRefresh = (delay = 0) => {
      if (refreshTimer !== null) {
        window.clearTimeout(refreshTimer);
      }
      refreshTimer = window.setTimeout(() => {
        refresh();
        refreshTimer = null;
      }, delay);
    };

    const onRealtime = (event: Event) => {
      const message = (event as CustomEvent<RealtimeMessage>).detail;
      if (message?.type === "TASK_STATUS" && message.data.taskId) {
        setTasks((current) => {
          const found = current.some((task) => task.taskId === message.data.taskId);
          const nextTasks = current.map((task) => {
            if (task.taskId !== message.data.taskId) {
              return task;
            }
            return {
              ...task,
              title: message.data.title || task.title,
              status: message.data.status || task.status,
              progressStage: message.data.progressStage || task.progressStage,
              progressPercent: message.data.progressPercent ?? task.progressPercent,
              assetId: message.data.assetId || task.assetId,
              updatedAt: message.data.updatedAt || task.updatedAt,
            };
          });
          if (found) {
            return nextTasks;
          }
          return current;
        });
        const isTerminal = ["SUCCEEDED", "FAILED", "CANCELLED"].includes((message.data.status || "").toUpperCase());
        scheduleRefresh(isTerminal ? 1200 : 0);
        return;
      }
      if (message?.type === "NOTIFICATION") {
        scheduleRefresh(800);
      }
    };
    window.addEventListener(REALTIME_EVENT, onRealtime);
    return () => {
      window.removeEventListener(REALTIME_EVENT, onRealtime);
      if (refreshTimer !== null) {
        window.clearTimeout(refreshTimer);
      }
    };
  }, []);

  const statusLabel = (status: string) => {
    const normalized = status.toUpperCase();
    if (normalized === "READY") return t("statusReady");
    if (normalized === "SUCCEEDED") return t("statusSucceeded");
    if (normalized === "FAILED") return t("statusFailed");
    if (normalized === "CANCELLED") return t("statusCancelled");
    if (normalized === "RUNNING") return t("statusRunning");
    if (normalized === "PENDING") return t("statusPending");
    return status;
  };

  const cards = useMemo(() => {
    const assetTaskIds = new Set(assets.map((asset) => asset.taskId));
    const taskCards = tasks
      .filter((task) => !task.assetId)
      .filter((task) => !assetTaskIds.has(task.taskId))
      .map((task) => {
        const input = task.input ?? {};
        return {
          assetId: "",
          taskId: task.taskId,
          title: task.title,
          scene: String(input.scene ?? ""),
          genre: String(input.genre ?? ""),
          moods: Array.isArray(input.moods) ? input.moods.map(String) : [],
          durationSeconds: Number(input.durationSeconds ?? 0),
          loopable: Boolean(input.loopable),
          licenseType: "PENDING",
          status: task.status,
          previewUrl: "",
          waveformPeaks: [],
          formats: [],
          createdAt: task.createdAt,
          isTaskOnly: true,
        };
      });
    return [...taskCards, ...assets.map((asset) => ({ ...asset, isTaskOnly: false }))];
  }, [assets, tasks]);

  const sceneOptions = useMemo(() => Array.from(new Set(cards.map((asset) => asset.scene).filter(Boolean))).sort(), [cards]);
  const genreOptions = useMemo(() => Array.from(new Set(cards.map((asset) => asset.genre).filter(Boolean))).sort(), [cards]);
  const filteredAssets = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();
    return cards
      .filter((asset) => sceneFilter === "ALL" || asset.scene === sceneFilter)
      .filter((asset) => genreFilter === "ALL" || asset.genre === genreFilter)
      .filter((asset) => loopFilter === "ALL" || (loopFilter === "LOOP" ? asset.loopable : !asset.loopable))
      .filter((asset) => !normalizedKeyword || asset.title.toLowerCase().includes(normalizedKeyword))
      .sort((a, b) => {
        const left = new Date(a.createdAt).getTime();
        const right = new Date(b.createdAt).getTime();
        return sortOrder === "OLDEST" ? left - right : right - left;
      });
  }, [cards, genreFilter, keyword, loopFilter, sceneFilter, sortOrder]);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge>{t("myLibrary")}</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold">{t("generatedAssets")}</h1>
          <p className="mt-2 text-sm text-cyber-muted">{t("libraryBody")}</p>
        </div>
        <button className="cyber-button-secondary">
          <Filter size={16} /> {t("filters")}
        </button>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <label className="relative xl:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-cyber-muted" size={16} />
          <input className="cyber-input pl-10" value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder={t("searchAssetName")} />
        </label>
        <select className="cyber-input" value={sceneFilter} onChange={(event) => setSceneFilter(event.target.value)}>
          <option value="ALL">{t("allScenes")}</option>
          {sceneOptions.map((scene) => <option key={scene} value={scene}>{scene}</option>)}
        </select>
        <select className="cyber-input" value={genreFilter} onChange={(event) => setGenreFilter(event.target.value)}>
          <option value="ALL">{t("allGenres")}</option>
          {genreOptions.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
        </select>
        <select className="cyber-input" value={loopFilter} onChange={(event) => setLoopFilter(event.target.value)}>
          <option value="ALL">{t("allLoopTypes")}</option>
          <option value="LOOP">{t("loopable")}</option>
          <option value="ONE_SHOT">{t("oneShot")}</option>
        </select>
        <select className="cyber-input" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
          <option value="NEWEST">{t("newest")}</option>
          <option value="OLDEST">{t("oldest")}</option>
        </select>
      </div>

      {error ? <p className="mt-6 rounded-lg border border-cyber-amber/30 bg-cyber-amber/10 px-3 py-2 text-sm text-cyber-amber">{error}</p> : null}
      {isLoading ? <p className="mt-6 text-sm text-cyber-muted">{t("loadingAssets")}</p> : null}

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {filteredAssets.map((asset) => {
          const content = (
            <>
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-lg border border-cyber-cyan/20 bg-cyber-cyan/10 text-cyber-cyan">
                <Download size={20} />
              </span>
              <Badge tone={asset.status === "READY" ? "green" : "purple"}>{statusLabel(asset.status)}</Badge>
            </div>
            <h2 className="mt-5 font-semibold text-cyber-text">{asset.title}</h2>
            <p className="mt-2 text-sm text-cyber-muted">{asset.scene} / {asset.genre}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {asset.moods.map((mood) => <Badge key={mood} tone="muted">{mood}</Badge>)}
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 text-xs text-cyber-muted">
              <span>{asset.durationSeconds}s</span>
              <span className="inline-flex items-center gap-1"><Repeat size={13} /> {asset.loopable ? t("loop") : t("oneShot")}</span>
              <span className="inline-flex items-center gap-1"><ShieldCheck size={13} /> {asset.licenseType}</span>
            </div>
            <button className="mt-5 cyber-button-secondary w-full" disabled={asset.isTaskOnly}>
              <Download size={15} /> {t("export")}
            </button>
            </>
          );
          return asset.isTaskOnly ? (
            <div key={asset.taskId} className="cyber-panel group block overflow-hidden p-5 opacity-80">
              {content}
            </div>
          ) : (
            <Link key={asset.assetId} href={`/app/tracks/${asset.assetId}`} className="cyber-panel group block overflow-hidden p-5 transition duration-200 hover:-translate-y-1 hover:border-cyber-cyan/40">
              {content}
            </Link>
          );
        })}
      </div>
      {!isLoading && filteredAssets.length === 0 && !error ? (
        <div className="mt-6 cyber-panel p-6 text-sm text-cyber-muted">{assets.length === 0 ? t("noAssets") : t("noFilteredAssets")}</div>
      ) : null}
    </div>
  );
}
