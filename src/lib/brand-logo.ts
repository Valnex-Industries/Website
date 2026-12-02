export const BRAND_LOGO_SRC = "/assets/valnex-logo.webp";

let decoded = false;
let inflight: Promise<void> | null = null;

/**
 * Returns true once `/assets/valnex-logo.webp` has finished downloading and
 * decoding in browser memory so loader and transition animations can start on frame 1.
 */
export function isBrandLogoReady(): boolean {
  return decoded;
}

/**
 * Fetches and decodes `/assets/valnex-logo.webp` ahead of time, caching the
 * result across the tab session. Never rejects and caps waiting at 1.5s so an
 * offline hiccup cannot freeze navigation.
 */
export function preloadBrandLogo(): Promise<void> {
  if (typeof window === "undefined" || decoded) {
    return Promise.resolve();
  }
  if (inflight) return inflight;

  inflight = new Promise<void>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      decoded = true;
      resolve();
    };

    const timeoutId = window.setTimeout(finish, 1500);
    const img = new window.Image();
    img.decoding = "async";

    const finalize = () => {
      if (typeof img.decode === "function") {
        img
          .decode()
          .catch(() => undefined)
          .finally(() => {
            window.clearTimeout(timeoutId);
            finish();
          });
      } else {
        window.clearTimeout(timeoutId);
        finish();
      }
    };

    img.onload = finalize;
    img.onerror = () => {
      window.clearTimeout(timeoutId);
      finish();
    };
    img.src = BRAND_LOGO_SRC;

    if (img.complete && img.naturalWidth > 0) {
      finalize();
    }
  });

  return inflight;
}
