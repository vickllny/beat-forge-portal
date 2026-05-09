"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Download, FileJson, FileText, Pause, Play, Repeat, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Waveform } from "@/components/ui/waveform";
import { api, downloadAuthenticatedFile, type AssetDetailResponse } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function TrackDetailPage() {
  const { t } = useI18n();
  const params = useParams<{ id: string }>();
  const [asset, setAsset] = useState<AssetDetailResponse | null>(null);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!params.id) return;
    api.getAsset(params.id)
      .then(setAsset)
      .catch((err) => setError(err instanceof Error ? err.message : t("failedLoadAsset")));
  }, [params.id, t]);

  const download = async (format: string) => {
    if (!asset) return;
    const result = await api.getDownload(asset.assetId, format);
    window.open(result.downloadUrl, "_blank", "noopener,noreferrer");
  };

  const exportFile = async (path: string, fallbackFileName: string) => {
    await downloadAuthenticatedFile(path, fallbackFileName);
  };

  const togglePlayback = async () => {
    if (!asset?.previewUrl || !audioRef.current) return;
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

  const remixHref = (action: string) => {
    if (!asset) return "/app/generate";
    const params = new URLSearchParams({
      scene: asset.scene,
      genre: asset.genre,
      duration: String(asset.durationSeconds),
      loopable: String(asset.loopable),
      moods: asset.moods.join(","),
      remix: action,
      sourceAsset: asset.assetId,
    });
    return `/app/generate?${params.toString()}`;
  };

  if (error) {
    return <div className="cyber-panel p-6 text-sm text-cyber-amber">{error}</div>;
  }

  if (!asset) {
    return <div className="cyber-panel p-6 text-sm text-cyber-muted">{t("loadingTrack")}</div>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
      <section className="cyber-panel p-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
          <div>
            <Badge tone="green">{statusLabel(asset.status)}</Badge>
            <h1 className="mt-4 font-display text-4xl font-bold">{asset.title}</h1>
            <p className="mt-3 text-sm text-cyber-muted">{asset.scene} / {asset.genre} / {asset.bpm ?? "--"} BPM / {new Date(asset.createdAt).toLocaleDateString()}</p>
          </div>
          <button onClick={() => void togglePlayback()} className="grid size-12 place-items-center rounded-full bg-cyberGradient text-cyber-bg shadow-neon" disabled={!asset.previewUrl} aria-label={isPlaying ? t("pausePreview") : t("playPreview")}>
            {isPlaying ? <Pause size={19} /> : <Play size={19} />}
          </button>
        </div>
        <Waveform className="mt-8 h-32" active={Boolean(asset.previewUrl)} progress={playbackProgress} peaks={asset.waveformPeaks} />
        {asset.previewUrl ? (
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
        ) : null}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {asset.downloads.map((downloadItem) => (
            <button key={downloadItem.format} className="cyber-button" onClick={() => download(downloadItem.format)}>
              <Download size={16} /> {t("downloadFormat")} {downloadItem.format}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button className="cyber-button-secondary" onClick={() => void exportFile(`/music/assets/${asset.assetId}/license`, `${asset.assetId}-license.txt`)}>
            <FileText size={16} /> {t("license")}
          </button>
          <button className="cyber-button-secondary" onClick={() => void exportFile(`/music/assets/${asset.assetId}/metadata`, `${asset.assetId}-metadata.json`)}>
            <FileJson size={16} /> {t("metadata")}
          </button>
          <button className="cyber-button-secondary" onClick={() => void exportFile(`/music/assets/${asset.assetId}/package?engine=unity`, `${asset.title}-unity.zip`)}>
            <Download size={16} /> Unity ZIP
          </button>
          <button className="cyber-button-secondary" onClick={() => void exportFile(`/music/assets/${asset.assetId}/package?engine=unreal`, `${asset.title}-unreal.zip`)}>
            <Download size={16} /> Unreal ZIP
          </button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-card border border-cyber-border bg-cyber-panel p-5">
            <h2 className="font-semibold">{t("promptParameters")}</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                [t("scene"), asset.scene],
                [t("genre"), asset.genre],
                [t("mood"), asset.moods.join(" + ")],
                [t("duration"), `${asset.durationSeconds}s`],
                [t("loopable"), asset.loopable ? t("yes") : t("no")],
                [t("engine"), asset.engineSupport],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-cyber-border pb-2">
                  <dt className="text-cyber-muted">{label}</dt>
                  <dd className="text-right text-cyber-text">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-card border border-cyber-border bg-cyber-panel p-5">
            <h2 className="font-semibold">{t("enginePackage")}</h2>
            <div className="mt-4 space-y-3 text-sm text-cyber-muted">
              <p className="flex items-center gap-2"><FileJson size={16} className="text-cyber-cyan" /> {t("packageMetadataBody")}</p>
              <p className="flex items-center gap-2"><FileText size={16} className="text-cyber-cyan" /> {t("packageLicenseBody")}</p>
              <p className="flex items-center gap-2"><Repeat size={16} className="text-cyber-cyan" /> {t("packageAudioBody")}</p>
            </div>
          </div>
        </div>
      </section>

      <aside className="space-y-6">
        <div className="cyber-panel p-5">
          <h2 className="font-semibold">{t("license")}</h2>
          <p className="mt-3 text-sm leading-6 text-cyber-muted">{t("licenseBodyPrefix")} {asset.licenseType.toLowerCase()} {t("licenseBodySuffix")}</p>
          <Badge tone="green" className="mt-4"><ShieldCheck size={13} className="mr-1" /> {asset.licenseType}</Badge>
        </div>
        <div className="cyber-panel p-5">
          <h2 className="font-semibold">{t("remix")}</h2>
          <div className="mt-4 space-y-2">
            {[
              { label: t("moreTense"), action: "tense" },
              { label: t("moreEpic"), action: "epic" },
              { label: t("removeVocal"), action: "noVocal" },
              { label: t("generate30Loop"), action: "cut30" },
            ].map((item) => (
              <Link key={item.action} href={remixHref(item.action)} className="cyber-button-secondary w-full justify-start">
                <Sparkles size={15} /> {item.label}
              </Link>
            ))}
          </div>
        </div>
        <Link href="/app/library" className="cyber-button-secondary w-full">{t("backToLibrary")}</Link>
      </aside>
    </div>
  );
}
