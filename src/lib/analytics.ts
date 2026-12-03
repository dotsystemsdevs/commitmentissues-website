// Cookieless analytics: page views and a few click events go straight to PostHog's capture API.
// No SDK, no cookies, no person profiles. The visitor id is random and lives only in this tab
// (sessionStorage), so a visit can be counted once without identifying anyone.
// The project token is the public, write-only ingestion token shared by the apps; events from
// this site are marked app = "stackpine-web" (always filter on properties.app in PostHog).
const HOST = "https://eu.i.posthog.com";
const TOKEN = "phc_n8tRiSE3F9sGomFBv7HFdXXQE2ZmNswviZsMZrDEFmtG";
const APP = "commitmentissues-web";

function visitId(): string {
  try {
    const k = "ci_visit";
    let id = window.sessionStorage.getItem(k);
    if (!id) {
      id = crypto.randomUUID();
      window.sessionStorage.setItem(k, id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

export function track(event: string, props: Record<string, string | number | boolean | null | undefined> = {}): void {
  if (typeof window === "undefined" || process.env.NODE_ENV !== "production") return;
  if (/localhost|127.0.0.1|workers.dev|vercel.app/.test(window.location.hostname)) return;
  const body = JSON.stringify({
    api_key: TOKEN,
    event,
    distinct_id: visitId(),
    properties: {
      $process_person_profile: false,
      app: APP,
      $current_url: window.location.href,
      $host: window.location.hostname,
      $pathname: window.location.pathname,
      $referrer: document.referrer || "$direct",
      ...props,
    },
  });
  try {
    void fetch(`${HOST}/i/v0/e/`, { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
  } catch {
    // Analytics must never break the page.
  }
}

export function pageview(): void {
  track("$pageview");
}
