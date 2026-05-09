"use client";

import { getAccessToken } from "@/lib/api";

export const REALTIME_EVENT = "beatforge-realtime-event";

export type RealtimePayload = {
  taskId?: string;
  title?: string;
  status?: string;
  progressStage?: string;
  progressPercent?: number;
  assetId?: string;
  updatedAt?: string;
};

export type RealtimeMessage = {
  type: "CONNECTED" | "TASK_STATUS" | "NOTIFICATION";
  data: RealtimePayload;
};

export function connectRealtime(onMessage: (message: RealtimeMessage) => void) {
  const token = getAccessToken();
  if (!token || typeof window === "undefined") {
    return () => undefined;
  }
  const protocol = window.location.protocol === "https:" ? "wss" : "ws";
  const configuredBase = process.env.NEXT_PUBLIC_API_BASE_URL;
  const apiUrl = configuredBase ? new URL(configuredBase) : null;
  const host = apiUrl
    ? apiUrl.host
    : ["localhost", "127.0.0.1"].includes(window.location.hostname)
      ? "localhost:9528"
      : window.location.host;
  const ws = new WebSocket(`${protocol}://${host}/ws?token=${encodeURIComponent(token)}`);

  ws.onmessage = (event) => {
    try {
      const message = JSON.parse(event.data) as RealtimeMessage;
      onMessage(message);
      window.dispatchEvent(new CustomEvent(REALTIME_EVENT, { detail: message }));
    } catch {
      // Ignore malformed realtime frames; HTTP polling remains the fallback.
    }
  };

  return () => ws.close();
}
