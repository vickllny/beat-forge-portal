"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Download, Pause, Play, Repeat, RotateCcw, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Waveform } from "@/components/ui/waveform";
import { useI18n } from "@/lib/i18n";
import { durations, genres, instruments, moods, scenes, vocals } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { api, ApiError, notifyCreditBalanceChanged, type AssetDetailResponse, type TaskDetailResponse } from "@/lib/api";
import { REALTIME_EVENT, type RealtimeMessage } from "@/lib/realtime";

type TaskPayload = {
  title?: string;
  scene: string;
  genre: string;
  moods: string[];
  instruments: string[];
  durationSeconds: number;
  loopable: boolean;
  vocalType: string;
  energy: string;
  format: string;
  prompt: string;
  creditCost: number;
};

export function GeneratorWorkbench() {
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const [title, setTitle] = useState("");
  const [scene, setScene] = useState(scenes[0].name);
  const [genre, setGenre] = useState(genres[0]);
  const [selectedMoods, setSelectedMoods] = useState(["Epic", "Tense"]);
  const [selectedInstruments, setSelectedInstruments] = useState(["Strings", "Drums", "Choir"]);
  const [vocal, setVocal] = useState("Choir");
  const [duration, setDuration] = useState(120);
  const [loopable, setLoopable] = useState(true);
  const [energy, setEnergy] = useState(78);
  const [task, setTask] = useState<TaskDetailResponse | null>(null);
  const [asset, setAsset] = useState<AssetDetailResponse | null>(null);
  const [assetId, setAssetId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [creditErrorOpen, setCreditErrorOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pollTimer = useRef<number | null>(null);
  const statusSteps = [t("pending"), t("generating"), t("processingAudio"), t("ready")];
  const statusIndex = task?.progressStage === "READY" ? 3 : task?.progressStage === "PROCESSING_AUDIO" ? 2 : task?.progressStage === "GENERATING" ? 1 : 0;
  const statusBadgeLabel = task ? taskStatusLabel(task.progressStage || task.status) : statusSteps[statusIndex];
  const displayTitle = (task?.title ?? title.trim()) || `${scene} ${t("draft")}`;
  const sceneLabels: Record<string, string> = {
    "Boss Fight": t("sceneBossFight"),
    Dungeon: t("sceneDungeon"),
    "Main Menu": t("sceneMainMenu"),
    Victory: t("sceneVictory"),
    "Sci-Fi Lab": t("sceneSciFiLab"),
    Forest: t("sceneForest"),
    Puzzle: t("scenePuzzle"),
    "UI SFX": t("sceneUiSfx"),
  };
  const toneLabels: Record<string, string> = {
    "Epic tension": t("toneEpicTension"),
    "Low danger": t("toneLowDanger"),
    "Signature theme": t("toneSignatureTheme"),
    "Reward sting": t("toneRewardSting"),
    "Cold pulse": t("toneColdPulse"),
    Exploration: t("toneExploration"),
    "Soft focus": t("toneSoftFocus"),
    Tactile: t("toneTactile"),
  };

  const creditCost = useMemo(() => estimateCreditCost(duration, loopable), [duration, loopable]);

  const toggleItem = (value: string, list: string[], update: (next: string[]) => void) => {
    update(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const generate = () => {
    submitTask(buildPayload(), "generate");
  };

  const submitTask = (payload: TaskPayload, idPrefix: string) => {
    setError("");
    setCreditErrorOpen(false);
    setTask(null);
    setAsset(null);
    setAssetId(null);
    setPlaybackProgress(0);
    setIsPending(true);
    const idempotencyKey = `${idPrefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    api.createTask(payload, idempotencyKey).then((created) => {
      notifyCreditBalanceChanged();
      void pollTask(created.taskId);
      if (pollTimer.current) window.clearInterval(pollTimer.current);
      pollTimer.current = window.setInterval(() => void pollTask(created.taskId), 10000);
    }).catch((err) => {
      if (err instanceof ApiError && err.code === "CREDIT_NOT_ENOUGH") {
        setCreditErrorOpen(true);
      }
      setError(err instanceof Error ? err.message : t("failedCreateTask"));
      setIsPending(false);
    });
  };

  const buildPayload = (overrides: Partial<TaskPayload> = {}): TaskPayload => {
    const nextDuration = overrides.durationSeconds ?? duration;
    const nextLoopable = overrides.loopable ?? loopable;
    const nextMoods = overrides.moods ?? selectedMoods;
    const nextInstruments = overrides.instruments ?? selectedInstruments;
    const nextScene = overrides.scene ?? scene;
    const nextGenre = overrides.genre ?? genre;
    const nextEnergy = overrides.energy ?? (energy >= 70 ? "High" : energy >= 40 ? "Medium" : "Low");
    const nextTitle = (overrides.title ?? title.trim()) || undefined;
    return {
    title: nextTitle,
    scene: nextScene,
    genre: nextGenre,
    moods: nextMoods,
    instruments: nextInstruments,
    durationSeconds: nextDuration,
    loopable: nextLoopable,
    vocalType: overrides.vocalType ?? vocal,
    energy: nextEnergy,
    format: overrides.format ?? "ogg",
    prompt: overrides.prompt ?? `${nextScene}, ${nextGenre}, ${nextMoods.join(" + ")}`,
    creditCost: overrides.creditCost ?? estimateCreditCost(nextDuration, nextLoopable),
    };
  };

  const remix = (action: "tense" | "epic" | "drums" | "noVocal" | "cut30" | "loop") => {
    const actionLabels: Record<typeof action, string> = {
      tense: "make the arrangement more tense, darker, and more suspenseful",
      epic: "make the arrangement more epic, cinematic, and climactic",
      drums: "add stronger drums and more rhythmic impact",
      noVocal: "remove vocals, choir, and human voice elements",
      cut30: "create a concise 30 second version that preserves the main motif",
      loop: "create a seamless loopable version with clean intro and outro boundaries",
    };
    const nextMoods = action === "tense"
      ? unique([...selectedMoods, "Tense"])
      : action === "epic"
        ? unique([...selectedMoods, "Epic"])
        : selectedMoods;
    const nextInstruments = action === "drums"
      ? unique([...selectedInstruments, "Drums"])
      : action === "noVocal"
        ? selectedInstruments.filter((item) => !["Choir", "Vocals"].includes(item))
        : selectedInstruments;
    const nextDuration = action === "cut30" ? 30 : duration;
    const nextLoopable = action === "loop" || action === "cut30" ? true : loopable;
    const nextVocal = action === "noVocal" ? "None" : vocal;
    const remixTitle = `${displayTitle.replace(/\s+Draft$/, "")} ${t("remix")}`;
    const prompt = `${scene}, ${genre}, ${nextMoods.join(" + ")}. Remix instruction: ${actionLabels[action]}. Keep the core game scene identity and avoid copyrighted melodies.`;

    setTitle(remixTitle);
    setSelectedMoods(nextMoods);
    setSelectedInstruments(nextInstruments);
    setDuration(nextDuration);
    setLoopable(nextLoopable);
    setVocal(nextVocal);
    submitTask(buildPayload({
      title: remixTitle,
      moods: nextMoods,
      instruments: nextInstruments,
      durationSeconds: nextDuration,
      loopable: nextLoopable,
      vocalType: nextVocal,
      prompt,
      creditCost: estimateCreditCost(nextDuration, nextLoopable),
    }), `remix-${action}`);
  };

  const pollTask = async (taskId: string) => {
    try {
      const nextTask = await api.getTask(taskId);
      setTask(nextTask);
      if (nextTask.assetId) {
        setAssetId(nextTask.assetId);
        void loadAsset(nextTask.assetId);
      }
      if (["SUCCEEDED", "FAILED", "CANCELLED"].includes(nextTask.status)) {
        setIsPending(false);
        notifyCreditBalanceChanged();
        if (pollTimer.current) window.clearInterval(pollTimer.current);
        pollTimer.current = null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t("failedPollTask"));
      setIsPending(false);
      if (pollTimer.current) window.clearInterval(pollTimer.current);
      pollTimer.current = null;
    }
  };

  const loadAsset = async (nextAssetId: string) => {
    try {
      setAsset(await api.getAsset(nextAssetId));
    } catch {
      // Asset detail can lag a polling tick behind task success; polling will retry.
    }
  };

  const download = async (format: string) => {
    if (!assetId) return;
    const result = await api.getDownload(assetId, format);
    window.open(result.downloadUrl, "_blank", "noopener,noreferrer");
  };

  const retry = () => {
    if (!task) return;
    setError("");
    setCreditErrorOpen(false);
    setIsPending(true);
    api.retryTask(task.taskId).then((retried) => {
      notifyCreditBalanceChanged();
      void pollTask(retried.taskId);
      if (pollTimer.current) window.clearInterval(pollTimer.current);
      pollTimer.current = window.setInterval(() => void pollTask(retried.taskId), 10000);
    }).catch((err) => {
      if (err instanceof ApiError && err.code === "CREDIT_NOT_ENOUGH") {
        setCreditErrorOpen(true);
      }
      setError(err instanceof Error ? err.message : t("failedRetryTask"));
      setIsPending(false);
    });
  };

  const togglePlayback = async () => {
    if (!asset?.previewUrl || !audioRef.current) {
      setError(t("previewUnavailable"));
      return;
    }
    try {
      if (audioRef.current.paused) {
        await audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    } catch {
      setError(t("previewPlaybackFailed"));
    }
  };

  const syncPlaybackProgress = () => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) {
      setPlaybackProgress(0);
      return;
    }
    setPlaybackProgress(audio.currentTime / audio.duration);
  };

  useEffect(() => () => {
    if (pollTimer.current) window.clearInterval(pollTimer.current);
  }, []);

  useEffect(() => {
    const onRealtime = (event: Event) => {
      const message = (event as CustomEvent<RealtimeMessage>).detail;
      if (message?.type !== "TASK_STATUS" || !message.data.taskId || message.data.taskId !== task?.taskId) {
        return;
      }
      setTask((current) => current ? {
        ...current,
        status: message.data.status ?? current.status,
        progressStage: message.data.progressStage ?? current.progressStage,
        progressPercent: message.data.progressPercent ?? current.progressPercent,
        assetId: message.data.assetId || current.assetId,
        updatedAt: message.data.updatedAt ?? current.updatedAt,
      } : current);
      if (message.data.assetId) {
        setAssetId(message.data.assetId);
        void loadAsset(message.data.assetId);
      }
      if (["SUCCEEDED", "FAILED", "CANCELLED"].includes(message.data.status ?? "")) {
        setIsPending(false);
        notifyCreditBalanceChanged();
        if (pollTimer.current) window.clearInterval(pollTimer.current);
        pollTimer.current = null;
      }
    };
    window.addEventListener(REALTIME_EVENT, onRealtime);
    return () => window.removeEventListener(REALTIME_EVENT, onRealtime);
  }, [task?.taskId]);

  useEffect(() => {
    const requestedScene = searchParams.get("scene");
    if (requestedScene && scenes.some((item) => item.name === requestedScene)) {
      setScene(requestedScene);
    }
    const requestedGenre = searchParams.get("genre");
    if (requestedGenre && genres.includes(requestedGenre)) {
      setGenre(requestedGenre);
    }
    const requestedDuration = Number(searchParams.get("duration"));
    if (durations.includes(requestedDuration)) {
      setDuration(requestedDuration);
    }
    const requestedLoopable = searchParams.get("loopable");
    if (requestedLoopable === "true" || requestedLoopable === "false") {
      setLoopable(requestedLoopable === "true");
    }
    const requestedMoods = searchParams.get("moods");
    if (requestedMoods) {
      setSelectedMoods(requestedMoods.split(",").filter(Boolean));
    }
  }, [searchParams]);

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
      <section className="cyber-panel p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Badge tone="purple">{t("promptBuilder")}</Badge>
            <h1 className="mt-3 font-display text-3xl font-bold">{t("createMusic")}</h1>
            <p className="mt-2 text-sm leading-6 text-cyber-muted">{t("createMusicBody")}</p>
          </div>
          <div className="rounded-lg border border-cyber-amber/30 bg-cyber-amber/10 px-4 py-3 text-sm text-cyber-amber">
            {creditCost} {t("credits")}
          </div>
        </div>

        <div className="mt-6 space-y-6">
          <label className="block">
            <span className="text-sm font-semibold">{t("trackName")}</span>
            <input
              className="cyber-input mt-2"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={128}
              placeholder={t("trackNamePlaceholder")}
            />
          </label>

          <div>
            <label className="text-sm font-semibold">{t("gameScene")}</label>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {scenes.slice(0, 8).map((item) => (
                <button
                  key={item.name}
                  onClick={() => setScene(item.name)}
                  className={cn(
                    "rounded-lg border p-4 text-left transition hover:border-cyber-cyan",
                    scene === item.name ? "border-cyber-cyan bg-cyber-cyan/10 shadow-neon" : "border-cyber-border bg-cyber-panel",
                  )}
                >
                  <item.icon size={20} className={scene === item.name ? "text-cyber-cyan" : "text-cyber-muted"} />
                  <span className="mt-3 block text-sm font-semibold">{sceneLabels[item.name] ?? item.name}</span>
                  <span className="mt-1 block text-xs text-cyber-muted">{toneLabels[item.tone] ?? item.tone}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold">{t("genre")}</span>
              <select className="cyber-input mt-2" value={genre} onChange={(event) => setGenre(event.target.value)}>
                {genres.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold">{t("vocalType")}</span>
              <select className="cyber-input mt-2" value={vocal} onChange={(event) => setVocal(event.target.value)}>
                {vocals.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>

          <div>
            <span className="text-sm font-semibold">{t("mood")}</span>
            <div className="mt-3 flex flex-wrap gap-2">
              {moods.map((item) => (
                <button key={item} onClick={() => toggleItem(item, selectedMoods, setSelectedMoods)} className={cn("rounded-full border px-3 py-1.5 text-xs font-medium transition", selectedMoods.includes(item) ? "border-cyber-cyan bg-cyber-cyan/10 text-cyber-cyan" : "border-cyber-border text-cyber-muted hover:text-cyber-text")}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-sm font-semibold">{t("instruments")}</span>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {instruments.map((item) => (
                <label key={item} className="flex items-center gap-3 rounded-lg border border-cyber-border bg-cyber-panel px-3 py-2 text-sm text-cyber-muted">
                  <input type="checkbox" checked={selectedInstruments.includes(item)} onChange={() => toggleItem(item, selectedInstruments, setSelectedInstruments)} className="accent-cyber-cyan" />
                  {item}
                </label>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div>
              <span className="text-sm font-semibold">{t("duration")}</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {durations.map((item) => (
                  <button key={item} onClick={() => setDuration(item)} className={cn("rounded-lg border px-3 py-2 text-sm", duration === item ? "border-cyber-cyan bg-cyber-cyan/10 text-cyber-cyan" : "border-cyber-border text-cyber-muted")}>
                    {item}s
                  </button>
                ))}
              </div>
            </div>
            <label>
              <span className="text-sm font-semibold">{t("energy")}</span>
              <input type="range" min="1" max="100" value={energy} onChange={(event) => setEnergy(Number(event.target.value))} className="mt-5 w-full accent-cyber-cyan" />
              <span className="text-xs text-cyber-muted">{energy >= 70 ? t("high") : energy >= 40 ? t("medium") : t("low")}</span>
            </label>
            <div>
              <span className="text-sm font-semibold">{t("loopable")}</span>
              <button onClick={() => setLoopable(!loopable)} className={cn("mt-2 flex w-full items-center justify-between rounded-lg border px-3 py-2 text-sm", loopable ? "border-cyber-green bg-cyber-green/10 text-cyber-green" : "border-cyber-border text-cyber-muted")}>
                <span>{loopable ? t("on") : t("off")}</span>
                <Repeat size={16} />
              </button>
            </div>
          </div>

          <textarea className="cyber-input min-h-24" value={`${scene}, ${genre}, ${selectedMoods.join(" + ")}, ${selectedInstruments.join(" + ")}, ${duration}s, ${loopable ? t("seamlessLoop") : t("oneShot")}, ${vocal} ${t("vocal")}, ${energy >= 70 ? t("high") : energy >= 40 ? t("medium") : t("low")} ${t("energy")}`} readOnly />

          <button onClick={generate} className="cyber-button w-full py-3" disabled={isPending}>
            <Sparkles size={18} /> {isPending ? t("creatingTask") : t("generateTrack")}
          </button>
          {error ? <p className="rounded-lg border border-cyber-amber/30 bg-cyber-amber/10 px-3 py-2 text-sm text-cyber-amber">{error}</p> : null}
        </div>
      </section>

      <section className="space-y-6">
        <div className="cyber-panel p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Badge tone={task?.status === "FAILED" ? "red" : statusIndex === 3 ? "green" : statusIndex === 2 ? "purple" : "cyan"}>{statusBadgeLabel}</Badge>
              <h2 className="mt-3 font-display text-2xl font-bold">{displayTitle}</h2>
              <p className="mt-2 text-sm text-cyber-muted">{task?.taskId ?? `${genre} / ${selectedMoods.join(" + ")} / ${duration}s`}</p>
            </div>
            <button onClick={() => void togglePlayback()} className="grid size-11 place-items-center rounded-full bg-cyberGradient text-cyber-bg shadow-neon" aria-label={isPlaying ? t("pausePreview") : t("playPreview")}>
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>
          </div>
          <Waveform className="mt-6 h-32" active={Boolean(asset?.previewUrl)} progress={playbackProgress} peaks={asset?.waveformPeaks} />
          {asset?.previewUrl ? (
            <audio
              ref={audioRef}
              className="hidden"
              src={asset.previewUrl}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                setPlaybackProgress(0);
              }}
              onTimeUpdate={syncPlaybackProgress}
              onLoadedMetadata={syncPlaybackProgress}
            />
          ) : (
            <p className="mt-4 rounded-lg border border-cyber-border bg-cyber-panel px-3 py-2 text-sm text-cyber-muted">
              {task?.status === "SUCCEEDED" ? t("previewPreparing") : t("previewWaiting")}
            </p>
          )}
          <div className="mt-5 grid grid-cols-3 gap-2">
            {["MP3", "WAV", "OGG"].map((format) => (
              <button key={format} className="cyber-button-secondary px-3" onClick={() => download(format)} disabled={!assetId}>
                <Download size={15} /> {format}
              </button>
            ))}
          </div>
          {task?.status === "FAILED" ? (
            <button onClick={retry} className="mt-3 cyber-button-secondary w-full">
              <RotateCcw size={15} /> {t("retryFailedTask")}
            </button>
          ) : null}
        </div>

        <div className="cyber-panel p-5">
          <h3 className="font-semibold">{t("taskProgress")}</h3>
          <div className="mt-4 space-y-3">
            {statusSteps.map((step, index) => (
              <div key={step} className="flex items-center gap-3">
                <span className={cn("grid size-7 place-items-center rounded-full border text-xs", index <= statusIndex ? "border-cyber-cyan bg-cyber-cyan/10 text-cyber-cyan" : "border-cyber-border text-cyber-muted")}>{index + 1}</span>
                <span className={cn("text-sm", index <= statusIndex ? "text-cyber-text" : "text-cyber-muted")}>{step}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cyber-panel p-5">
          <h3 className="font-semibold">{t("remixActions")}</h3>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {[
              { label: t("moreTense"), action: "tense" as const },
              { label: t("moreEpic"), action: "epic" as const },
              { label: t("addDrums"), action: "drums" as const },
              { label: t("noVocal"), action: "noVocal" as const },
              { label: t("cut30"), action: "cut30" as const },
              { label: t("loopVersion"), action: "loop" as const },
            ].map((item) => (
              <button key={item.action} className="cyber-button-secondary justify-start px-3" onClick={() => remix(item.action)} disabled={isPending}>
                <RotateCcw size={15} /> {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="cyber-panel p-5">
          <h3 className="font-semibold">{t("apiPayload")}</h3>
          <pre className="mt-4 overflow-auto rounded-lg border border-cyber-border bg-cyber-bg p-4 text-xs leading-5 text-cyber-muted">
{JSON.stringify(buildPayload(), null, 2)}
          </pre>
        </div>
      </section>
      {creditErrorOpen ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-cyber-bg/80 px-4 backdrop-blur-sm">
          <div className="cyber-panel max-w-md border-cyber-amber/40 p-6 shadow-[0_0_60px_rgba(255,199,87,0.16)]">
            <Badge tone="amber">{t("creditNotEnoughTitle")}</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold">{t("creditNotEnoughHeading")}</h2>
            <p className="mt-3 text-sm leading-6 text-cyber-muted">{t("creditNotEnoughBody")}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a className="cyber-button" href="/app/billing">{t("addCredits")}</a>
              <button className="cyber-button-secondary" onClick={() => setCreditErrorOpen(false)}>{t("close")}</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );

  function taskStatusLabel(status: string) {
    const normalized = status.toUpperCase();
    if (normalized === "READY") return t("ready");
    if (normalized === "PROCESSING_AUDIO") return t("processingAudio");
    if (normalized === "GENERATING") return t("generating");
    if (normalized === "PENDING") return t("pending");
    if (normalized === "SUCCEEDED") return t("statusSucceeded");
    if (normalized === "FAILED") return t("statusFailed");
    if (normalized === "CANCELLED") return t("statusCancelled");
    if (normalized === "RUNNING") return t("statusRunning");
    return status;
  }
}

function estimateCreditCost(durationSeconds: number, loopable: boolean) {
  const base = durationSeconds === 120 ? 6 : durationSeconds === 60 ? 3 : 1;
  return base + (loopable ? 2 : 0);
}

function unique(items: string[]) {
  return Array.from(new Set(items));
}
