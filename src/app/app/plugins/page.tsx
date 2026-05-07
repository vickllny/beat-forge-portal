"use client";

import { Box, Code2, Download, Gamepad2, PlugZap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/lib/i18n";
import { apiEndpoints } from "@/lib/mock-data";

const plugins = [
  { name: "Unity Export Pack", detail: "OGG, metadata.json, license.txt for Assets/GeneratedMusic.", icon: Box },
  { name: "Unreal Export Pack", detail: "WAV-first bundle for Content/AIHappyMusic import flows.", icon: Gamepad2 },
  { name: "Godot / Cocos Pack", detail: "Lightweight MP3, OGG, and metadata package.", icon: PlugZap },
];

export default function PluginsPage() {
  const { t } = useI18n();

  return (
    <div>
      <Badge>{t("engineWorkflow")}</Badge>
      <h1 className="mt-4 font-display text-3xl font-bold">{t("pluginReadiness")}</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-cyber-muted">{t("pluginReadinessBody")}</p>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {plugins.map((plugin) => (
          <div key={plugin.name} className="cyber-panel p-5">
            <plugin.icon className="text-cyber-cyan" size={24} />
            <h2 className="mt-4 font-semibold">{plugin.name}</h2>
            <p className="mt-2 text-sm leading-6 text-cyber-muted">{plugin.detail}</p>
            <button className="mt-5 cyber-button-secondary w-full">
              <Download size={16} /> {t("exportSample")}
            </button>
          </div>
        ))}
      </div>
      <div className="mt-6 cyber-panel p-5">
        <h2 className="flex items-center gap-2 font-semibold"><Code2 size={18} className="text-cyber-purple" /> {t("mvpApiEndpoints")}</h2>
        <div className="mt-4 grid gap-2 md:grid-cols-2">
          {apiEndpoints.map((endpoint) => (
            <code key={endpoint} className="rounded-lg border border-cyber-border bg-cyber-bg px-3 py-2 text-sm text-cyber-muted">{endpoint}</code>
          ))}
        </div>
      </div>
    </div>
  );
}
