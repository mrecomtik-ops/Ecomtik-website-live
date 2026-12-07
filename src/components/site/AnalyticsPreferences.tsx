import { useEffect, useState } from "react";

const STORAGE_KEY = "ecomtik-analytics-choice";
const GA_ID = "G-C33SDCHS6X";
type Choice = "allow" | "deny";

function enableAnalytics() {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function (...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(script);
}

export function AnalyticsPreferences() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch { /* no storage */ }
    if (stored === "allow" || stored === "deny") setChoice(stored);
    if (stored === "allow") enableAnalytics();
    setReady(true);
  }, []);

  function save(value: Choice) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch { /* session-only choice */ }
    if (value === "allow") enableAnalytics();
    if (value === "deny" && window.gtag) {
      window.gtag("consent", "update", { analytics_storage: "denied" });
      delete window.gtag;
      for (const cookie of document.cookie.split(";")) {
        const name = cookie.trim().split("=")[0] ?? "";
        if (name === "_ga" || name.startsWith("_ga_")) {
          document.cookie = name + "=; Max-Age=0; path=/";
          document.cookie = name + "=; Max-Age=0; path=/; domain=.ecomtik.com";
        }
      }
      window.location.reload();
    }
    setChoice(value);
    setEditing(false);
  }

  if (!ready) return null;
  if (choice && !editing) return (
    <button type="button" onClick={() => setEditing(true)} className="bg-white px-4 py-2 text-xs text-graphite underline">
      Analytics preferences
    </button>
  );
  return (
    <section aria-label="Analytics preferences" className="border-t border-ink/10 bg-white px-6 py-5 text-sm text-graphite">
      <div className="mx-auto max-w-[1280px]">
        <p>Optional analytics help Ecomtik understand website usage. They are off unless you allow them. <a className="underline" href="/privacy">Privacy notice</a>.</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <button type="button" onClick={() => save("deny")} className="rounded-full border border-ink/20 px-5 py-2">Decline analytics</button>
          <button type="button" onClick={() => save("allow")} className="rounded-full bg-brand px-5 py-2 text-ink">Allow analytics</button>
        </div>
      </div>
    </section>
  );
}
