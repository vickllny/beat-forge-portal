"use client";

import { logger } from "./logger";

const configuredApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const ACCESS_TOKEN_KEY = "beatforge.accessToken";
const REFRESH_TOKEN_KEY = "beatforge.refreshToken";
const USER_KEY = "beatforge.user";
export const AUTH_SESSION_CHANGED_EVENT = "beatforge-auth-session-changed";
export const CREDIT_BALANCE_CHANGED_EVENT = "beatforge-credit-balance-changed";

export class ApiError extends Error {
  code: string;
  status: number;

  constructor(message: string, code: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
  }
}

type ApiEnvelope<T> = {
  success: boolean;
  code: string;
  message: string;
  data: T;
  timestamp: number;
};

export type AuthTokenResponse = {
  userId: string;
  email: string;
  displayName: string;
  accessToken: string;
  accessTokenExpiresIn: number;
  refreshToken: string;
  refreshTokenExpiresIn: number;
};

export type CaptchaResponse = {
  captchaToken: string;
  imageSvg: string;
  expiresInSeconds: number;
};

export type StoredUser = {
  userId: string;
  email: string;
  displayName: string;
};

export type TaskCreatedResponse = {
  taskId: string;
  status: string;
  estimatedSeconds: number;
  creditCost: number;
};

export type TaskDetailResponse = {
  taskId: string;
  title: string;
  status: string;
  progressStage: string;
  progressPercent: number;
  creditCost: number;
  createdAt: string;
  updatedAt: string;
  assetId?: string;
  input: Record<string, unknown>;
  availableFormats: string[];
};

export type AssetSummaryResponse = {
  assetId: string;
  taskId: string;
  title: string;
  scene: string;
  genre: string;
  moods: string[];
  durationSeconds: number;
  loopable: boolean;
  licenseType: string;
  status: string;
  previewUrl?: string;
  waveformPeaks?: number[];
  formats: string[];
  createdAt: string;
};

export type AssetDetailResponse = {
  assetId: string;
  taskId: string;
  title: string;
  status: string;
  scene: string;
  genre: string;
  moods: string[];
  bpm?: number;
  durationSeconds: number;
  loopable: boolean;
  engineSupport: string;
  licenseType: string;
  previewUrl?: string;
  waveformPeaks?: number[];
  createdAt: string;
  promptParameters: Record<string, unknown>;
  downloads: Array<{
    format: string;
    downloadUrl: string;
    fileName: string;
    fileSizeBytes: number;
  }>;
};

export type CreditSummaryResponse = {
  planName: string;
  balance: number;
  monthlyLimit: number;
  usedThisMonth: number;
  transactions: Array<{
    transactionId: string;
    detail: string;
    amount: number;
    createdAt: string;
  }>;
};

export type UserProfileResponse = {
  userId: string;
  displayName: string;
  email: string;
  oauthConnections: Array<{ provider: string; status: string }>;
  sessionTtl: {
    accessTokenSeconds: number;
    refreshTokenSeconds: number;
  };
};

export type BillingSubscriptionResponse = {
  planName: string;
  status: string;
  provider: string;
  renewAt: string;
  plans: Array<{
    code: string;
    name: string;
    monthlyPriceUsd: number | null;
    annualPriceUsd: number | null;
    monthlyCredits: number | null;
    audience: string;
    features: string[];
  }>;
  creditPacks: Array<{
    code: string;
    credits: number;
    priceUsd: number;
  }>;
};

export type CheckoutResponse = {
  checkoutId: string;
  provider: string;
  mode: string;
  itemCode: string;
  billingCycle: string;
  amountCents: number;
  currency: string;
  status: string;
  checkoutUrl: string;
  message: string;
};

export type BillingOrderResponse = {
  orderId: string;
  provider: string;
  mode: string;
  itemCode: string;
  billingCycle: string;
  amountCents: number;
  currency: string;
  credits: number;
  status: string;
  checkoutUrl: string;
  paidAt: string;
  createdAt: string;
};

export type AdminTaskSummary = {
  taskId: string;
  userId: number;
  status: string;
  stage: string;
  progressPercent?: number;
  scene: string;
  genre: string;
  durationSeconds: number;
  creditCost: number;
  errorCode: string;
  errorMessage: string;
  createdAt: string;
  updatedAt: string;
};

export type AdminOverviewResponse = {
  metrics: {
    users: number;
    generationTasks: number;
    failedTasks: number;
    assets: number;
    orders: number;
    paidOrders: number;
  };
  recentTasks: AdminTaskSummary[];
  recentOrders: Array<{
    orderId: string;
    userId: number;
    provider: string;
    mode: string;
    itemCode: string;
    amountCents: number;
    currency: string;
    status: string;
    createdAt: string;
  }>;
  failedTasks: AdminTaskSummary[];
};

export type AdminPagedResponse<T> = {
  items: T[];
  page: number;
  pageSize: number;
};

export type AdminUserSummary = {
  userNo: string;
  userId: number;
  email: string;
  displayName: string;
  planType: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

export type AdminSupportTicket = {
  ticketId: string;
  requesterEmail: string;
  subject: string;
  category: string;
  priority: string;
  status: string;
  relatedType: string;
  relatedId: string;
  description: string;
  createdAt: string;
};

export type AdminAuditLog = {
  logId: string;
  adminEmail: string;
  action: string;
  targetType: string;
  targetId: string;
  reason: string;
  createdAt: string;
};

export type AdminRefundRequest = {
  refundId: string;
  orderId: string;
  userId: number;
  amountCents: number;
  currency: string;
  status: string;
  reason: string;
  decisionReason: string;
  createdAt: string;
};

export function saveAuthSession(session: AuthTokenResponse) {
  window.localStorage.setItem(ACCESS_TOKEN_KEY, session.accessToken);
  window.localStorage.setItem(REFRESH_TOKEN_KEY, session.refreshToken);
  window.localStorage.setItem(USER_KEY, JSON.stringify({
    userId: session.userId,
    email: session.email,
    displayName: session.displayName,
  }));
  notifyAuthSessionChanged();
}

export function getAccessToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function hasAuthSession() {
  return Boolean(getAccessToken());
}

export function getStoredUser(): StoredUser | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredUser;
  } catch {
    return null;
  }
}

export function clearAuthSession() {
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  window.localStorage.removeItem(REFRESH_TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
  notifyAuthSessionChanged();
}

function notifyAuthSessionChanged() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(AUTH_SESSION_CHANGED_EVENT));
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  const token = getAccessToken();
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const url = `${getApiBaseUrl()}${path}`;
  const response = await fetch(url, {
    ...options,
    headers,
  });
  const envelope = (await response.json()) as ApiEnvelope<T>;
  if (!response.ok || !envelope.success) {
    if (response.status === 401) clearAuthSession();
    logger.error("api request failed", {
      method: options.method ?? "GET",
      path,
      status: response.status,
      code: envelope.code,
      message: envelope.message,
    });
    throw new ApiError(localizeApiError(envelope.code, envelope.message), envelope.code, response.status);
  }
  logger.info("api request succeeded", {
    method: options.method ?? "GET",
    path,
    status: response.status,
  });
  return envelope.data;
}

export function notifyCreditBalanceChanged() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(CREDIT_BALANCE_CHANGED_EVENT));
}

function getApiBaseUrl() {
  if (typeof window !== "undefined" && isLocalDevelopmentHost(window.location.hostname)) {
    if (!configuredApiBaseUrl || configuredApiBaseUrl.startsWith("/")) {
      return `http://${window.location.hostname}:9528/api/v1`;
    }
  }
  if (configuredApiBaseUrl) return configuredApiBaseUrl;
  if (typeof window !== "undefined" && isLocalDevelopmentHost(window.location.hostname)) {
    return `http://${window.location.hostname}:9528/api/v1`;
  }
  return "/api/v1";
}

function isLocalDevelopmentHost(hostname: string) {
  if (["localhost", "127.0.0.1"].includes(hostname)) return true;
  return /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(hostname);
}

export const api = {
  login: (email: string, password: string) =>
    apiRequest<AuthTokenResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  register: (email: string, password: string, displayName: string) =>
    apiRequest<AuthTokenResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, displayName }),
    }),
  oauthAuthorize: (provider: "google" | "github") =>
    apiRequest<{ provider: string; authorizeUrl: string; redirectUri: string }>(`/auth/oauth/${provider}/authorize`),
  emailCodeLogin: (email: string, code: string) =>
    apiRequest<AuthTokenResponse>("/auth/email-code-login", {
      method: "POST",
      body: JSON.stringify({ email, code }),
    }),
  getCaptcha: () => apiRequest<CaptchaResponse>("/system/captcha"),
  requestPasswordReset: (email: string, captchaToken: string, captchaAnswer: string) =>
    apiRequest<Record<string, never>>("/auth/password-reset/request", {
      method: "POST",
      body: JSON.stringify({ email, captchaToken, captchaAnswer }),
    }),
  confirmPasswordReset: (token: string, newPassword: string) =>
    apiRequest<Record<string, never>>("/auth/password-reset/confirm", {
      method: "POST",
      body: JSON.stringify({ token, newPassword }),
    }),
  logout: () =>
    apiRequest<Record<string, never>>("/auth/logout", {
      method: "POST",
      body: JSON.stringify({ refreshToken: getRefreshToken() }),
    }),
  createTask: (payload: Record<string, unknown>, idempotencyKey?: string) =>
    apiRequest<TaskCreatedResponse>("/music/tasks", {
      method: "POST",
      headers: idempotencyKey ? { "Idempotency-Key": idempotencyKey } : undefined,
      body: JSON.stringify(payload),
    }),
  listTasks: () => apiRequest<TaskDetailResponse[]>("/music/tasks"),
  getTask: (taskId: string) => apiRequest<TaskDetailResponse>(`/music/tasks/${taskId}`),
  retryTask: (taskId: string) =>
    apiRequest<TaskCreatedResponse>(`/music/tasks/${taskId}/retry`, {
      method: "POST",
    }),
  listAssets: () => apiRequest<AssetSummaryResponse[]>("/music/assets"),
  getAsset: (assetId: string) => apiRequest<AssetDetailResponse>(`/music/assets/${assetId}`),
  getDownload: (assetId: string, format: string) =>
    apiRequest<{ assetId: string; format: string; downloadUrl: string; expiresInSeconds: number }>(
      `/music/assets/${assetId}/download?format=${encodeURIComponent(format.toLowerCase())}`,
    ),
  getCredits: () => apiRequest<CreditSummaryResponse>("/user/credits"),
  getProfile: () => apiRequest<UserProfileResponse>("/user/profile"),
  updateProfile: (payload: { displayName?: string; avatarUrl?: string }) =>
    apiRequest<UserProfileResponse>("/user/profile", {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  sendEmailCode: (email: string, purpose: string, captchaToken: string, captchaAnswer: string) =>
    apiRequest<{ email: string; purpose: string; expiresInSeconds: number; devCode?: string }>("/user/email/send-code", {
      method: "POST",
      body: JSON.stringify({ email, purpose, captchaToken, captchaAnswer }),
    }),
  bindEmail: (email: string, code: string) =>
    apiRequest<UserProfileResponse>("/user/email/bind", {
      method: "POST",
      body: JSON.stringify({ email, code }),
    }),
  setPassword: (newPassword: string) =>
    apiRequest<Record<string, never>>("/user/password/set", {
      method: "POST",
      body: JSON.stringify({ newPassword }),
    }),
  changePassword: (oldPassword: string, newPassword: string) =>
    apiRequest<Record<string, never>>("/user/password/change", {
      method: "POST",
      body: JSON.stringify({ oldPassword, newPassword }),
    }),
  oauthConnectionAuthorize: (provider: "google" | "github") =>
    apiRequest<{ provider: string; authorizeUrl: string; redirectUri: string }>(`/user/oauth-connections/${provider}/authorize`, {
      method: "POST",
    }),
  bindOauthConnectionCallback: (provider: "google" | "github", code: string) =>
    apiRequest<Record<string, never>>(`/user/oauth-connections/${provider}/callback`, {
      method: "POST",
      body: JSON.stringify({ code }),
    }),
  unbindOauthConnection: (provider: "google" | "github") =>
    apiRequest<Record<string, never>>(`/user/oauth-connections/${provider}`, {
      method: "DELETE",
    }),
  getOnboarding: () => apiRequest<{ completed: boolean }>("/user/onboarding"),
  completeOnboarding: () =>
    apiRequest<{ completed: boolean }>("/user/onboarding/complete", {
      method: "POST",
    }),
  resetOnboarding: () =>
    apiRequest<{ completed: boolean }>("/user/onboarding/reset", {
      method: "POST",
    }),
  getSubscription: () => apiRequest<BillingSubscriptionResponse>("/billing/subscription"),
  createCheckout: (itemCode: string, billingCycle = "monthly") =>
    apiRequest<CheckoutResponse>("/billing/checkout", {
      method: "POST",
      body: JSON.stringify({ itemCode, billingCycle }),
    }),
  listBillingOrders: () => apiRequest<BillingOrderResponse[]>("/billing/orders"),
  confirmLocalCheckout: (checkoutId: string) =>
    apiRequest<{ checkoutId: string; status: string; mode: string; itemCode: string; credits: number }>("/billing/webhooks/local", {
      method: "POST",
      body: JSON.stringify({ checkoutId, eventType: "checkout.paid" }),
    }),
  getAdminOverview: () => apiRequest<AdminOverviewResponse>("/admin/overview"),
  getAdminMe: () => apiRequest<{ email: string; role: string; permissions: string[] }>("/admin/me"),
  listAdminUsers: (keyword = "") =>
    apiRequest<AdminPagedResponse<AdminUserSummary>>(`/admin/users?keyword=${encodeURIComponent(keyword)}`),
  updateAdminUserStatus: (userNo: string, status: string, reason: string) =>
    apiRequest<AdminUserSummary>(`/admin/users/${userNo}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status, reason }),
    }),
  adjustAdminCredits: (userNo: string, amount: number, reason: string) =>
    apiRequest<{ userNo: string; amount: number; balance: number }>(`/admin/users/${userNo}/credit-adjustments`, {
      method: "POST",
      body: JSON.stringify({ amount, reason }),
    }),
  listAdminTasks: (status = "") =>
    apiRequest<AdminPagedResponse<AdminTaskSummary>>(`/admin/generation-tasks?status=${encodeURIComponent(status)}`),
  retryAdminTask: (taskId: string, reason: string) =>
    apiRequest<AdminTaskSummary>(`/admin/generation-tasks/${taskId}/retry`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    }),
  listAdminTickets: (status = "") =>
    apiRequest<AdminPagedResponse<AdminSupportTicket>>(`/admin/support/tickets?status=${encodeURIComponent(status)}`),
  createAdminTicket: (payload: {
    requesterEmail: string;
    subject: string;
    description: string;
    category?: string;
    priority?: string;
    relatedType?: string;
    relatedId?: string;
    userNo?: string;
  }) =>
    apiRequest<AdminSupportTicket>("/admin/support/tickets", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  syncAdminSupportInbox: () =>
    apiRequest<{ enabled: boolean; created: number; skipped: number; message?: string }>("/admin/support/mail/sync", {
      method: "POST",
    }),
  replyAdminTicket: (ticketId: string, replyBody: string) =>
    apiRequest<Record<string, unknown>>(`/admin/support/tickets/${ticketId}/reply`, {
      method: "POST",
      body: JSON.stringify({ replyBody }),
    }),
  listAdminAuditLogs: () => apiRequest<{ items: AdminAuditLog[] }>("/admin/audit-logs"),
  listAdminRefunds: () => apiRequest<AdminPagedResponse<AdminRefundRequest>>("/admin/refunds"),
  createAdminRefund: (payload: { orderNo: string; amountCents?: number; reason: string }) =>
    apiRequest<AdminRefundRequest>("/admin/refunds", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  reviewAdminRefund: (refundId: string, decision: "APPROVED" | "REJECTED" | "MANUALLY_REFUNDED", reason: string) =>
    apiRequest<AdminRefundRequest>(`/admin/refunds/${refundId}/review`, {
      method: "POST",
      body: JSON.stringify({ decision, reason }),
    }),
};

function localizeApiError(code: string, message: string) {
  if (typeof window === "undefined") return message || code || "Request failed";
  const language = window.localStorage.getItem("beatforge-language");
  if (language !== "zh-CN") return message || code || "Request failed";
  const zhMessages: Record<string, string> = {
    INVALID_PARAM: "请求参数不正确，请检查后重试。",
    INVALID_REQUEST: "请求内容格式不正确。",
    UNAUTHORIZED: "登录状态已失效，请重新登录。",
    FORBIDDEN: "当前账号没有权限执行此操作。",
    RESOURCE_NOT_FOUND: "资源不存在或无权访问。",
    EMAIL_ALREADY_EXISTS: "该邮箱已被注册。",
    EMAIL_CODE_INVALID: "验证码无效或已过期。",
    CAPTCHA_INVALID: "图形验证码无效或已过期，请刷新后重试。",
    EMAIL_ALREADY_BOUND: "该邮箱已绑定到其他账号。",
    ACCOUNT_DISABLED: "账号已被禁用。",
    LOGIN_FAILED: "邮箱或密码不正确。",
    PASSWORD_INVALID: "密码不正确或不符合要求。",
    OAUTH_ACCOUNT_CONFLICT: "该第三方账号已绑定到其他用户。",
    LOGIN_METHOD_REQUIRED: "至少需要保留一种可用登录方式。",
    REFRESH_TOKEN_INVALID: "登录状态已失效，请重新登录。",
    OAUTH_PROVIDER_UNSUPPORTED: "暂不支持该第三方登录方式。",
    ACCESS_NOT_ALLOWED: "当前账号不在访问白名单中。",
    CREDIT_NOT_ENOUGH: "额度不足，请升级套餐或购买额度包。",
    RATE_LIMITED: "请求过于频繁，请稍后再试。",
    TASK_STATE_INVALID: "当前任务状态不允许执行该操作。",
    INTERNAL_ERROR: "服务暂时异常，请稍后重试。",
  };
  return zhMessages[code] ?? message ?? code ?? "请求失败";
}

export function buildApiUrl(path: string) {
  return `${getApiBaseUrl()}${path}`;
}

export async function downloadAuthenticatedFile(path: string, fallbackFileName: string) {
  const headers = new Headers();
  const token = getAccessToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  const response = await fetch(buildApiUrl(path), { headers });
  if (!response.ok) {
    throw new Error(`Download failed: ${response.status}`);
  }
  const disposition = response.headers.get("Content-Disposition") ?? "";
  const match = disposition.match(/filename="?([^"]+)"?/i);
  const fileName = match?.[1] ?? fallbackFileName;
  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.URL.revokeObjectURL(url);
}
