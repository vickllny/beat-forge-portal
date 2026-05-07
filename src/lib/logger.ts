"use client";

type LogPayload = Record<string, unknown>;

function formatPayload(payload?: LogPayload) {
  return payload ? payload : {};
}

export const logger = {
  info(message: string, payload?: LogPayload) {
    console.info(`[beatforge] ${message}`, formatPayload(payload));
  },
  warn(message: string, payload?: LogPayload) {
    console.warn(`[beatforge] ${message}`, formatPayload(payload));
  },
  error(message: string, payload?: LogPayload) {
    console.error(`[beatforge] ${message}`, formatPayload(payload));
  },
};
