"use client";

export type AnalyticsEventName =
  | "landing_view"
  | "persona_selected"
  | "sim_started"
  | "sim_step_completed"
  | "sim_completed"
  | "result_shown"
  | "gap_control_changed"
  | "resim_completed"
  | "cta_survey_click"
  | "lead_submitted"
  | "newsletter_subscribed"
  | "edu_article_view";

export type AnalyticsPayload = Record<string, string | number | boolean>;

const FORBIDDEN_PII_KEYS = ["wa", "whatsapp", "phone", "email", "salary", "gaji", "name"];

export function trackEvent(
  eventName: AnalyticsEventName,
  payload: AnalyticsPayload = {}
): void {
  if (typeof window === "undefined") return;

  // Hard guard: pastikan tidak pernah mengirim PII atau gaji eksak ke analytics
  const sanitized: AnalyticsPayload = {};
  for (const [k, v] of Object.entries(payload)) {
    const lower = k.toLowerCase();
    if (FORBIDDEN_PII_KEYS.some((bad) => lower === bad || lower.includes("phone"))) {
      continue;
    }
    sanitized[k] = v;
  }

  const w = window as unknown as {
    gtag?: (cmd: string, name: string, params?: AnalyticsPayload) => void;
    plausible?: (name: string, options?: { props?: AnalyticsPayload }) => void;
  };

  if (typeof w.gtag === "function") {
    w.gtag("event", eventName, sanitized);
  }
  if (typeof w.plausible === "function") {
    w.plausible(eventName, { props: sanitized });
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[Analytics]", eventName, sanitized);
  }
}
