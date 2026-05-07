"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Github, Mail, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useI18n } from "@/lib/i18n";
import { api, hasAuthSession, saveAuthSession } from "@/lib/api";

export function AuthPanel({ mode }: { mode: "login" | "register" }) {
  const { t } = useI18n();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [devCode, setDevCode] = useState("");
  const [loginMode, setLoginMode] = useState<"password" | "code">("password");

  useEffect(() => {
    if (hasAuthSession()) router.replace("/app/generate");
  }, [router]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async () => {
    setError("");
    setIsSubmitting(true);
    try {
      const session = mode === "login"
        ? loginMode === "code" ? await api.emailCodeLogin(email, code) : await api.login(email, password)
        : await api.register(email, password, displayName);
      saveAuthSession(session);
      router.push("/app/generate");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("authenticationFailed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const sendLoginCode = async () => {
    setError("");
    try {
      const result = await api.sendEmailCode(email, "EMAIL_CODE_LOGIN");
      setDevCode(result.devCode ?? "");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("oauthRedirectFailed"));
    }
  };

  const continueWithOAuth = async (provider: "google" | "github") => {
    setError("");
    try {
      window.localStorage.removeItem("beatforge.oauthBindProvider");
      const result = await api.oauthAuthorize(provider);
      window.location.href = result.authorizeUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : t("oauthRedirectFailed"));
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-cyber-bg bg-cyberGlow px-4 py-10 text-cyber-text">
      <div className="w-full max-w-md cyber-panel p-6">
        <div className="flex items-center justify-between gap-3">
          <Badge>{mode === "login" ? t("welcomeBack") : t("createAccount")}</Badge>
          <LanguageSwitcher />
        </div>
        <h1 className="mt-4 font-display text-3xl font-bold">
          {mode === "login" ? t("loginTitle") : t("registerTitle")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-cyber-muted">{t("authBody")}</p>

        <div className="mt-6 grid gap-3">
          <button className="cyber-button-secondary w-full" onClick={() => continueWithOAuth("google")}>
            <Mail size={16} /> {t("continueGoogle")}
          </button>
          <button className="cyber-button-secondary w-full" onClick={() => continueWithOAuth("github")}>
            <Github size={16} /> {t("continueGithub")}
          </button>
        </div>

        <div className="my-6 h-px bg-cyber-border" />

        {mode === "login" ? (
          <div className="mb-4 grid grid-cols-2 gap-2">
            <button className={loginMode === "password" ? "cyber-button" : "cyber-button-secondary"} onClick={() => setLoginMode("password")}>
              {t("passwordLogin")}
            </button>
            <button className={loginMode === "code" ? "cyber-button" : "cyber-button-secondary"} onClick={() => setLoginMode("code")}>
              {t("emailCodeLogin")}
            </button>
          </div>
        ) : null}

        <label className="block text-sm font-semibold">
          {t("email")}
          <input className="cyber-input mt-2" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
        </label>
        {mode === "register" ? (
          <label className="mt-4 block text-sm font-semibold">
            {t("displayName")}
            <input className="cyber-input mt-2" value={displayName} onChange={(event) => setDisplayName(event.target.value)} autoComplete="name" />
          </label>
        ) : null}
        {mode === "login" && loginMode === "code" ? (
          <label className="mt-4 block text-sm font-semibold">
            {t("emailCode")}
            <div className="mt-2 flex gap-2">
              <input className="cyber-input" value={code} onChange={(event) => setCode(event.target.value)} autoComplete="one-time-code" />
              <button className="cyber-button-secondary whitespace-nowrap" onClick={() => void sendLoginCode()}>{t("sendCode")}</button>
            </div>
            {devCode ? <span className="mt-2 block text-xs text-cyber-amber">{t("devCodeHint")}: {devCode}</span> : null}
          </label>
        ) : (
          <label className="mt-4 block text-sm font-semibold">
            {t("password")}
            <input className="cyber-input mt-2" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" autoComplete={mode === "login" ? "current-password" : "new-password"} />
          </label>
        )}
        {error ? <p className="mt-4 rounded-lg border border-cyber-amber/30 bg-cyber-amber/10 px-3 py-2 text-sm text-cyber-amber">{error}</p> : null}
        <button className="mt-6 cyber-button w-full" onClick={submit} disabled={isSubmitting}>
          <ShieldCheck size={16} /> {isSubmitting ? t("connecting") : mode === "login" ? t("signIn") : t("createAccount")}
        </button>

        <p className="mt-5 text-center text-sm text-cyber-muted">
          {mode === "login" ? t("noAccount") : t("alreadyAccount")}{" "}
          <Link className="font-semibold text-cyber-cyan" href={mode === "login" ? "/register" : "/login"}>
            {mode === "login" ? t("createAccount") : t("signIn")}
          </Link>
        </p>
      </div>
    </main>
  );
}
