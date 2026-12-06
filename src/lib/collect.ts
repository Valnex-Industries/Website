"use client";

const ENDPOINT = "/api/collect";

/**
 * Tab-scoped session identifier shared across first-party analytics beacons
 * (pageviews, Core Web Vitals, and page-to-page route transition timing).
 * Not persisted in cookies or localStorage, so closing the tab ends the session.
 */
function createSessionId(): string {
  if (typeof crypto === "undefined") {
    return "no-crypto";
  }
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export const SESSION_ID = createSessionId();

/**
 * Dispatches a non-blocking telemetry payload to `/api/collect`.
 * Uses `navigator.sendBeacon` when tearing down the page, otherwise `fetch`
 * with `keepalive: true`, silently swallowing transport failures so UX is never affected.
 */
export function sendCollect(
  payload: Record<string, unknown>,
  useBeacon = false,
): void {
  const body = JSON.stringify({ ...payload, sessionId: SESSION_ID });

  if (useBeacon && typeof navigator !== "undefined" && navigator.sendBeacon) {
    navigator.sendBeacon(
      ENDPOINT,
      new Blob([body], { type: "application/json" }),
    );
    return;
  }

  void fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {
    /* Analytics failing must be invisible to the visitor. */
  });
}
