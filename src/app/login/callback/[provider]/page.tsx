"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { api, apiRequest, hasAuthSession, saveAuthSession, type AuthTokenResponse } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function OAuthCallbackPage() {
  const { t } = useI18n();
  const params = useParams<{ provider: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [message, setMessage] = useState(t("completingOauth"));

  useEffect(() => {
    const code = searchParams.get("code");
    if (!code) {
      setMessage(t("oauthMissingCode"));
      return;
    }
    if (params.provider !== "google" && params.provider !== "github") {
      setMessage(t("oauthSignInFailed"));
      return;
    }

    const oauthCodeKey = `beatforge.oauthCallback.${params.provider}.${code}`;
    if (window.sessionStorage.getItem(oauthCodeKey) === "processing") {
      return;
    }
    window.sessionStorage.setItem(oauthCodeKey, "processing");

    const bindProvider = window.localStorage.getItem("beatforge.oauthBindProvider");
    if (bindProvider === params.provider && hasAuthSession() && (params.provider === "google" || params.provider === "github")) {
      api.bindOauthConnectionCallback(params.provider, code).then(() => {
        window.localStorage.removeItem("beatforge.oauthBindProvider");
        window.sessionStorage.removeItem(oauthCodeKey);
        router.replace("/app/settings");
      }).catch((err) => {
        window.sessionStorage.removeItem(oauthCodeKey);
        setMessage(err instanceof Error ? err.message : t("oauthSignInFailed"));
      });
      return;
    }

    apiRequest<AuthTokenResponse>(`/auth/oauth/${params.provider}/callback`, {
      method: "POST",
      body: JSON.stringify({ code }),
    }).then((session) => {
      window.sessionStorage.removeItem(oauthCodeKey);
      saveAuthSession(session);
      router.replace("/app/generate");
    }).catch((err) => {
      window.sessionStorage.removeItem(oauthCodeKey);
      setMessage(err instanceof Error ? err.message : t("oauthSignInFailed"));
    });
  }, [params.provider, router, searchParams, t]);

  return (
    <main className="grid min-h-screen place-items-center bg-cyber-bg bg-cyberGlow px-4 py-10 text-cyber-text">
      <div className="w-full max-w-md cyber-panel p-6">
        <Badge>OAuth</Badge>
        <h1 className="mt-4 font-display text-3xl font-bold">{t("signingIn")}</h1>
        <p className="mt-3 text-sm leading-6 text-cyber-muted">{message}</p>
      </div>
    </main>
  );
}
