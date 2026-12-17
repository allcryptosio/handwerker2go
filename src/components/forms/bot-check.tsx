"use client";

import { memo, useEffect, useRef } from "react";
import { solveChallenge } from "altcha-lib";

type Challenge = { algorithm: string; challenge: string; maxnumber?: number; salt: string; signature: string };
type TurnstileApi = {
  render: (el: HTMLElement, o: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global { interface Window { turnstile?: TurnstileApi } }

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
let tsScript: Promise<TurnstileApi> | null = null;
function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  tsScript ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile")));
    s.onerror = () => { tsScript = null; reject(new Error("turnstile")); };
    document.head.appendChild(s);
  });
  return tsScript;
}

/**
 * Bot-Schutz in zwei Stufen:
 * 1. ALTCHA: Rechenaufgabe, die der Browser unsichtbar löst (eigener Server).
 * 2. Cloudflare Turnstile (wenn ein Site Key gesetzt ist): meist unsichtbar, nur bei Verdacht eine Checkbox.
 * Wird das Formular abgeschickt, bevor beides fertig ist, wartet es und sendet dann selbst.
 * Nach jedem Absenden werden beide erneuert (jede Lösung gilt nur einmal). Dazu ein Honigtopf-Feld.
 */
export const BotCheck = memo(function BotCheck() {
  const ref = useRef<HTMLInputElement>(null);
  const tsBox = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let tsId: string | null = null;
    let tsToken = !SITE_KEY; // ohne Site Key gilt Turnstile als erledigt
    let tsFailed = false;
    let waiting: (() => void) | null = null;
    const ready = () => Boolean(ref.current?.value) && (tsToken || tsFailed);
    const check = () => { if (waiting && ready()) { const w = waiting; waiting = null; w(); } };

    const solve = async () => {
      if (ref.current) ref.current.value = "";
      for (let i = 0; i < 5 && alive; i++) {
        try {
          const c: Challenge = await (await fetch("/api/botcheck", { cache: "no-store" })).json();
          const t0 = performance.now();
          const s = await solveChallenge(c.challenge, c.salt, c.algorithm, c.maxnumber).promise;
          if (!alive || !s || !ref.current) return;
          ref.current.value = btoa(JSON.stringify({ algorithm: c.algorithm, challenge: c.challenge, number: s.number, salt: c.salt, signature: c.signature, took: Math.round(performance.now() - t0) }));
          check();
          return;
        } catch {
          await new Promise((r) => setTimeout(r, 2000));
        }
      }
    };
    const renew = () => {
      solve();
      if (tsId && window.turnstile) { tsToken = false; window.turnstile.reset(tsId); }
    };

    solve();
    if (SITE_KEY && tsBox.current) {
      loadTurnstile().then((t) => {
        if (!alive || !tsBox.current) return;
        tsId = t.render(tsBox.current, {
          sitekey: SITE_KEY,
          appearance: "interaction-only",
          size: "flexible",
          language: "de",
          "response-field-name": "cf-turnstile-response",
          callback: () => { tsToken = true; check(); },
          "expired-callback": () => { tsToken = false; if (tsId) window.turnstile?.reset(tsId); },
          "error-callback": () => { tsFailed = true; check(); return true; },
        });
      }).catch(() => { tsFailed = true; check(); });
    }

    const form = ref.current?.form;
    const onSubmit = (e: SubmitEvent) => {
      if (!ready()) {
        // Prüfung noch nicht fertig: Absenden anhalten, warten, dann selbst erneut absenden
        e.preventDefault();
        e.stopImmediatePropagation();
        const submitter = e.submitter as HTMLButtonElement | null;
        waiting = () => { if (alive) form?.requestSubmit(submitter ?? undefined); };
        return;
      }
      clearTimeout(timer);
      timer = setTimeout(renew, 300);
    };
    // React setzt das Formular nach der Server-Aktion zurück (leert die Felder): dann erneuern
    const onReset = () => { clearTimeout(timer); timer = setTimeout(renew, 50); };
    form?.addEventListener("submit", onSubmit);
    form?.addEventListener("reset", onReset);
    return () => {
      alive = false;
      clearTimeout(timer);
      form?.removeEventListener("submit", onSubmit);
      form?.removeEventListener("reset", onReset);
      if (tsId) window.turnstile?.remove(tsId);
    };
  }, []);
  return (
    <>
      {/* Ohne defaultValue: React würde das versteckte Feld bei jedem Neu-Rendern wieder leeren */}
      <input ref={ref} type="hidden" name="altcha" />
      {SITE_KEY && <div ref={tsBox} className="empty:hidden" />}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>
    </>
  );
});
