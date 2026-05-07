"use client";

import { Globe2 } from "lucide-react";
import { languages, useI18n, type LanguageCode } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useI18n();

  return (
    <label className="inline-flex items-center gap-2 rounded-lg border border-cyber-border bg-cyber-panel px-2 py-1.5 text-xs text-cyber-muted">
      <Globe2 size={15} className="text-cyber-cyan" />
      <span className="sr-only">{t("language")}</span>
      <select
        aria-label={t("language")}
        className="max-w-28 bg-transparent text-cyber-text outline-none sm:max-w-none"
        value={language}
        onChange={(event) => setLanguage(event.target.value as LanguageCode)}
      >
        {languages.map((item) => (
          <option key={item.code} value={item.code} className="bg-cyber-panel text-cyber-text">
            {item.label}
          </option>
        ))}
      </select>
    </label>
  );
}
