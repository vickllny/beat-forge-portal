"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { api } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<ResetPasswordShell />}>
      <ResetPasswordForm />
    </Suspense>
  );
}

function ResetPasswordShell() {
  const { t } = useI18n();
  return (
    <main className="grid min-h-screen place-items-center bg-cyber-bg bg-cyberGlow px-4 py-10 text-cyber-text">
      <div className="w-full max-w-md cyber-panel p-6">
        <div className="flex items-center justify-between gap-3">
          <Badge>{t("resetPassword")}</Badge>
          <LanguageSwitcher />
        </div>
        <h1 className="mt-4 font-display text-3xl font-bold">{t("resetPasswordTitle")}</h1>
        <p className="mt-2 text-sm leading-6 text-cyber-muted">{t("checkingSession")}</p>
      </div>
    </main>
  );
}

function ResetPasswordForm() {
  const { t } = useI18n();
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = useMemo(() => searchParams.get("token") ?? "", [searchParams]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async () => {
    setError("");
    setMessage("");
    if (!token) {
      setError(t("passwordResetTokenMissing"));
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(t("passwordMismatch"));
      return;
    }

    setIsSubmitting(true);
    try {
      await api.confirmPasswordReset(token, newPassword);
      setMessage(t("passwordResetSuccess"));
      window.setTimeout(() => router.push("/login"), 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("passwordResetFailed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-cyber-bg bg-cyberGlow px-4 py-10 text-cyber-text">
      <div className="w-full max-w-md cyber-panel p-6">
        <div className="flex items-center justify-between gap-3">
          <Badge>{t("resetPassword")}</Badge>
          <LanguageSwitcher />
        </div>
        <h1 className="mt-4 font-display text-3xl font-bold">{t("resetPasswordTitle")}</h1>
        <p className="mt-2 text-sm leading-6 text-cyber-muted">{t("resetPasswordBody")}</p>

        <label className="mt-6 block text-sm font-semibold">
          {t("newPassword")}
          <input className="cyber-input mt-2" type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} autoComplete="new-password" />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          {t("confirmPassword")}
          <input className="cyber-input mt-2" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" />
        </label>

        {message ? <p className="mt-4 rounded-lg border border-cyber-cyan/30 bg-cyber-cyan/10 px-3 py-2 text-sm text-cyber-cyan">{message}</p> : null}
        {error ? <p className="mt-4 rounded-lg border border-cyber-amber/30 bg-cyber-amber/10 px-3 py-2 text-sm text-cyber-amber">{error}</p> : null}

        <button className="mt-6 cyber-button w-full" onClick={submit} disabled={isSubmitting}>
          <ShieldCheck size={16} /> {isSubmitting ? t("connecting") : t("resetPassword")}
        </button>

        <p className="mt-5 text-center text-sm text-cyber-muted">
          <Link className="font-semibold text-cyber-cyan" href="/login">{t("backToLogin")}</Link>
        </p>
      </div>
    </main>
  );
}
