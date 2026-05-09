"use client";

import { useEffect, useState } from "react";
import { RefreshCcw } from "lucide-react";
import { api } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export type CaptchaState = {
  token: string;
  answer: string;
};

export function CaptchaBox({ value, onChange }: { value: CaptchaState; onChange: (value: CaptchaState) => void }) {
  const { t } = useI18n();
  const [imageSvg, setImageSvg] = useState("");
  const [error, setError] = useState("");

  const refresh = async () => {
    setError("");
    try {
      const captcha = await api.getCaptcha();
      setImageSvg(captcha.imageSvg);
      onChange({ token: captcha.captchaToken, answer: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Captcha failed");
    }
  };

  useEffect(() => {
    if (!value.token) {
      refresh();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value.token]);

  return (
    <div className="rounded-xl border border-cyber-border bg-cyber-panel p-3">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold">{t("captcha")}</span>
        <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-cyber-cyan hover:text-white" onClick={() => void refresh()}>
          <RefreshCcw size={13} /> {t("refreshCaptcha")}
        </button>
      </div>
      <div className="flex gap-2">
        {imageSvg ? <img className="h-14 w-40 rounded-xl border border-cyber-border object-cover" src={imageSvg} alt={t("captcha")} /> : <div className="h-14 w-40 rounded-xl border border-cyber-border" />}
        <input
          className="cyber-input"
          value={value.answer}
          onChange={(event) => onChange({ ...value, answer: event.target.value })}
          placeholder={t("captchaAnswer")}
          inputMode="numeric"
        />
      </div>
      {error ? <p className="mt-2 text-xs text-cyber-amber">{error}</p> : null}
    </div>
  );
}
