"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Einwilligung für Google Tag Manager / Google Analytics.
 * Vor dem Klick auf „Akzeptieren“ lädt nichts von Google. Consent Mode steht standardmäßig auf „denied“,
 * mit Einwilligung wird nur analytics_storage erlaubt, Werbung bleibt aus. Die Wahl gilt 12 Monate.
 * Der Link „Cookie-Einstellungen“ (Footer) öffnet das Banner erneut.
 */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";
const KEY = "h2g.consent";
const YEAR = 365 * 864e5;

type W = Window & { dataLayer?: unknown[] };
function gtag(..._args: unknown[]) {
  const w = window as W;
  w.dataLayer = w.dataLayer ?? [];
  // gtag erwartet das arguments-Objekt, kein Array
  // eslint-disable-next-line prefer-rest-params
  w.dataLayer.push(arguments);
}
function read(): "yes" | "no" | "" {
  try {
    const [v, t] = (localStorage.getItem(KEY) ?? "").split("|");
    return (v === "yes" || v === "no") && Date.now() - Number(t) < YEAR ? v : "";
  } catch { return ""; }
}
function save(v: "yes" | "no") { try { localStorage.setItem(KEY, `${v}|${Date.now()}`); } catch {} }
let loaded = false;
function loadGtm() {
  if (loaded || !/^GTM-[A-Z0-9]+$/.test(GTM_ID)) return;
  loaded = true;
  gtag("consent", "update", { analytics_storage: "granted" });
  (window as W).dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
  document.head.appendChild(s);
}
function clearGa() {
  const host = location.hostname.replace(/^www\./, "");
  for (const c of document.cookie.split(";")) {
    const n = c.split("=")[0].trim();
    if (/^_ga|^_gid|^_gat/.test(n)) for (const d of ["", `; domain=${location.hostname}`, `; domain=.${host}`]) document.cookie = `${n}=; Max-Age=0; path=/${d}`;
  }
}

/** Ereignis für Analytics (landet nur bei Google, wenn eingewilligt und GTM geladen ist) */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as W;
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...params });
}

export function ConsentBanner() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!GTM_ID) return;
    gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", functionality_storage: "granted", security_storage: "granted", wait_for_update: 500 });
    const v = read();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Entscheidung liegt nur im Browser (localStorage)
    if (v === "yes") loadGtm(); else if (!v) setOpen(true);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest("a[href='/cookie-einstellungen'], [data-consent]");
      if (!a) return;
      e.preventDefault();
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!open || !GTM_ID) return null;
  const choose = (v: "yes" | "no") => {
    const was = read();
    save(v);
    setOpen(false);
    if (v === "yes") loadGtm();
    else if (was === "yes" || loaded) { gtag("consent", "update", { analytics_storage: "denied" }); clearGa(); location.reload(); }
  };
  return (
    <div role="dialog" aria-label="Cookie-Einstellungen" aria-live="polite"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-[460px] flex-col gap-2.5 rounded-2xl card-chunky-sm bg-white p-3 sm:bottom-4 sm:flex-row sm:items-center sm:gap-3 sm:max-w-[640px] sm:p-3 sm:pl-4">
      <p className="text-[13.5px] leading-snug text-ink sm:flex-1">
        Dürfen wir Statistik-Cookies setzen? Damit verbessern wir die Seite.{" "}
        <Link href="/datenschutz" className="font-semibold text-brand underline">Details</Link>
      </p>
      <div className="grid shrink-0 grid-cols-2 gap-2">
        <button type="button" onClick={() => choose("no")} className="min-h-10 rounded-full border-2 border-brand-dark bg-white px-4 text-[14px] font-bold text-brand-dark shadow-[0_2px_0_var(--color-brand-dark)]">
          Ablehnen
        </button>
        <button type="button" onClick={() => choose("yes")} className="min-h-10 rounded-full border-2 border-brand-dark bg-white px-4 text-[14px] font-bold text-brand-dark shadow-[0_2px_0_var(--color-brand-dark)]">
          Akzeptieren
        </button>
      </div>
    </div>
  );
}

/** Sendet ein Analytics-Ereignis einmal beim Anzeigen (z. B. Erfolgsmeldung nach Registrierung) */
export function TrackOnce({ event, params }: { event: string; params?: Record<string, unknown> }) {
  useEffect(() => { track(event, params); }, [event, params]);
  return null;
}
