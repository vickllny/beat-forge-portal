"use client";

import { useEffect, useState } from "react";
import { CreditCard, Github, Mail, ShieldCheck, UserRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CaptchaBox, type CaptchaState } from "@/components/auth/captcha-box";
import { api, type BillingSubscriptionResponse, type CreditSummaryResponse, type UserProfileResponse } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function SettingsPage() {
  const { t } = useI18n();
  const [profile, setProfile] = useState<UserProfileResponse | null>(null);
  const [credits, setCredits] = useState<CreditSummaryResponse | null>(null);
  const [subscription, setSubscription] = useState<BillingSubscriptionResponse | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [email, setEmail] = useState("");
  const [emailCode, setEmailCode] = useState("");
  const [emailDevCode, setEmailDevCode] = useState("");
  const [emailCaptcha, setEmailCaptcha] = useState<CaptchaState>({ token: "", answer: "" });
  const [emailCodeCooldown, setEmailCodeCooldown] = useState(0);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    Promise.allSettled([
      api.getProfile(),
      api.getCredits(),
      api.getSubscription(),
    ]).then(([profileResult, creditsResult, subscriptionResult]) => {
      if (profileResult.status === "fulfilled") setProfile(profileResult.value);
      if (creditsResult.status === "fulfilled") setCredits(creditsResult.value);
      if (subscriptionResult.status === "fulfilled") setSubscription(subscriptionResult.value);
      if (profileResult.status === "rejected") {
        setError(profileResult.reason instanceof Error ? profileResult.reason.message : t("profileLoadFailed"));
      }
    });
  }, [t]);

  useEffect(() => {
    if (emailCodeCooldown <= 0) return;
    const timer = window.setTimeout(() => setEmailCodeCooldown((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [emailCodeCooldown]);

  const google = profile?.oauthConnections.find((item) => item.provider === "google")?.status ?? "NOT_CONNECTED";
  const github = profile?.oauthConnections.find((item) => item.provider === "github")?.status ?? "NOT_CONNECTED";
  const connectionLabel = (status: string) => status === "CONNECTED" ? t("connected") : t("notConnected");

  const refreshProfile = async () => {
    const nextProfile = await api.getProfile();
    setProfile(nextProfile);
  };

  const sendBindCode = async () => {
    try {
      setError("");
      const result = await api.sendEmailCode(email || profile?.email || "", "BIND_EMAIL", emailCaptcha.token, emailCaptcha.answer);
      setEmailDevCode(result.devCode ?? "");
      setEmailCodeCooldown(60);
      setEmailCaptcha({ token: "", answer: "" });
      setNotice(t("codeSent"));
    } catch (err) {
      setError(err instanceof Error ? err.message : t("profileLoadFailed"));
    }
  };

  const bindEmail = async () => {
    try {
      setError("");
      const nextProfile = await api.bindEmail(email || profile?.email || "", emailCode);
      setProfile(nextProfile);
      setNotice(t("actionSucceeded"));
    } catch (err) {
      setError(err instanceof Error ? err.message : t("profileLoadFailed"));
    }
  };

  const savePassword = async () => {
    try {
      setError("");
      if (oldPassword) {
        await api.changePassword(oldPassword, newPassword);
      } else {
        await api.setPassword(newPassword);
      }
      setOldPassword("");
      setNewPassword("");
      setNotice(t("actionSucceeded"));
    } catch (err) {
      setError(err instanceof Error ? err.message : t("profileLoadFailed"));
    }
  };

  const toggleOauth = async (provider: "google" | "github", status: string) => {
    try {
      setError("");
      if (status === "CONNECTED") {
        await api.unbindOauthConnection(provider);
        await refreshProfile();
        setNotice(t("actionSucceeded"));
        return;
      }
      const result = await api.oauthConnectionAuthorize(provider);
      window.localStorage.setItem("beatforge.oauthBindProvider", provider);
      window.location.href = result.authorizeUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : t("profileLoadFailed"));
    }
  };

  return (
    <div className="w-full">
      <div>
        <Badge>{t("account")}</Badge>
        <h1 className="mt-4 font-display text-4xl font-bold">{t("profileSecurity")}</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-cyber-muted">{t("profileSecurityBody")}</p>
      </div>
      {error ? <p className="mt-4 rounded-lg border border-cyber-amber/30 bg-cyber-amber/10 px-3 py-2 text-sm text-cyber-amber">{error}</p> : null}
      {notice ? <p className="mt-4 rounded-lg border border-cyber-cyan/30 bg-cyber-cyan/10 px-3 py-2 text-sm text-cyber-cyan">{notice}</p> : null}
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <section className="cyber-panel p-5">
          <div className="flex items-center gap-4">
            <span className="grid size-16 place-items-center rounded-2xl border border-cyber-cyan/30 bg-cyber-cyan/10 text-cyber-cyan">
              <UserRound size={28} />
            </span>
            <div>
              <h2 className="font-semibold">{t("profile")}</h2>
              <p className="mt-1 text-sm text-cyber-muted">{t("profileReadonlyHint")}</p>
            </div>
          </div>
          <label className="mt-5 block text-sm font-semibold">
            {t("displayName")}
            <input className="cyber-input mt-2" value={profile?.displayName ?? ""} readOnly />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            {t("email")}
            <input className="cyber-input mt-2" value={profile?.email ?? ""} readOnly />
          </label>
          <p className="mt-5 rounded-lg border border-cyber-border bg-cyber-panel px-3 py-2 text-sm text-cyber-muted">{t("profileIdentityHint")}</p>
        </section>
        <section className="cyber-panel p-5">
          <h2 className="font-semibold">{t("oauthConnections")}</h2>
          <div className="mt-4 space-y-3 text-sm">
            <p className="flex items-center justify-between gap-3 rounded-lg border border-cyber-border bg-cyber-panel px-3 py-2">
              <span className="inline-flex items-center gap-2"><Mail size={16} /> Google <Badge tone={google === "CONNECTED" ? "green" : "muted"}>{connectionLabel(google)}</Badge></span>
              <button className="cyber-button-secondary px-3 py-1 text-xs" onClick={() => void toggleOauth("google", google)}>{google === "CONNECTED" ? t("disconnect") : t("connect")}</button>
            </p>
            <p className="flex items-center justify-between gap-3 rounded-lg border border-cyber-border bg-cyber-panel px-3 py-2">
              <span className="inline-flex items-center gap-2"><Github size={16} /> GitHub <Badge tone={github === "CONNECTED" ? "green" : "muted"}>{connectionLabel(github)}</Badge></span>
              <button className="cyber-button-secondary px-3 py-1 text-xs" onClick={() => void toggleOauth("github", github)}>{github === "CONNECTED" ? t("disconnect") : t("connect")}</button>
            </p>
            <p className="flex items-center justify-between rounded-lg border border-cyber-border bg-cyber-panel px-3 py-2"><ShieldCheck size={16} /> {t("sessionTtl")} <span className="text-cyber-muted">{profile ? `${profile.sessionTtl.accessTokenSeconds / 3600}h / ${Math.round(profile.sessionTtl.refreshTokenSeconds / 86400)}d` : "--"}</span></p>
          </div>
        </section>
        <section className="cyber-panel p-5">
          <h2 className="font-semibold">{t("bindEmail")}</h2>
          <p className="mt-2 text-sm leading-6 text-cyber-muted">{t("bindEmailBody")}</p>
          <label className="mt-4 block text-sm font-semibold">
            {t("email")}
            <input className="cyber-input mt-2" value={email || profile?.email || ""} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            {t("verificationCode")}
            <div className="mt-2 flex gap-2">
              <input className="cyber-input" value={emailCode} onChange={(event) => setEmailCode(event.target.value)} />
              <button className="cyber-button-secondary whitespace-nowrap" onClick={() => void sendBindCode()} disabled={emailCodeCooldown > 0}>
                {emailCodeCooldown > 0 ? `${t("resendIn")} ${emailCodeCooldown}s` : t("sendCode")}
              </button>
            </div>
            {emailDevCode ? <span className="mt-2 block text-xs text-cyber-amber">{t("devCodeHint")}: {emailDevCode}</span> : null}
          </label>
          <div className="mt-4">
            <CaptchaBox value={emailCaptcha} onChange={setEmailCaptcha} />
          </div>
          <button className="mt-5 cyber-button" onClick={() => void bindEmail()}>{t("bind")}</button>
        </section>
        <section className="cyber-panel p-5">
          <h2 className="font-semibold">{t("changePassword")}</h2>
          <p className="mt-2 text-sm leading-6 text-cyber-muted">{t("passwordSettingsBody")}</p>
          <label className="mt-4 block text-sm font-semibold">
            {t("oldPassword")}
            <input className="cyber-input mt-2" type="password" value={oldPassword} onChange={(event) => setOldPassword(event.target.value)} />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            {t("newPassword")}
            <input className="cyber-input mt-2" type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
          </label>
          <button className="mt-5 cyber-button" onClick={() => void savePassword()}>{oldPassword ? t("changePassword") : t("setPassword")}</button>
        </section>
        <section className="cyber-panel p-5 xl:col-span-2">
          <h2 className="font-semibold">{t("subscription")}</h2>
          <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
            <p className="rounded-lg border border-cyber-border bg-cyber-panel p-3">
              <span className="block text-cyber-muted">{t("currentPlan")}</span>
              <strong className="mt-1 block text-cyber-text">{subscription?.planName ?? credits?.planName ?? "--"}</strong>
            </p>
            <p className="rounded-lg border border-cyber-border bg-cyber-panel p-3">
              <span className="block text-cyber-muted">{t("creditBalance")}</span>
              <strong className="mt-1 block text-cyber-text">{credits?.balance ?? "--"}</strong>
            </p>
            <p className="rounded-lg border border-cyber-border bg-cyber-panel p-3">
              <span className="block text-cyber-muted">{t("billingProvider")}</span>
              <strong className="mt-1 block text-cyber-text">{subscription?.provider ?? "--"}</strong>
            </p>
          </div>
          <a className="mt-5 inline-flex cyber-button" href="/app/billing"><CreditCard size={16} /> {t("manageBilling")}</a>
        </section>
        <section className="cyber-panel p-5">
          <h2 className="font-semibold">{t("loginMethods")}</h2>
          <div className="mt-4 space-y-3 text-sm text-cyber-muted">
            <p className="rounded-lg border border-cyber-border bg-cyber-panel px-3 py-2">{t("emailCodeLoginEnabled")}</p>
            <p className="rounded-lg border border-cyber-border bg-cyber-panel px-3 py-2">{t("passwordLoginEnabled")}</p>
            <p className="rounded-lg border border-cyber-border bg-cyber-panel px-3 py-2">{t("oauthBindingEnabled")}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
