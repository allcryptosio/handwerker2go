"use client";

import { useEffect, useRef } from "react";
import { solveChallenge } from "altcha-lib";

type Challenge = { algorithm: string; challenge: string; maxnumber?: number; salt: string; signature: string };

/**
 * Unsichtbarer Bot-Schutz: holt eine Rechenaufgabe vom Server, löst sie im Hintergrund und legt die
 * Lösung in ein verstecktes Feld. Wird das Formular abgeschickt, bevor die Lösung fertig ist, wartet es
 * kurz und sendet dann selbst. Nach jedem Absenden wird neu gelöst (jede Lösung gilt nur einmal).
 * Dazu ein Honigtopf-Feld, das nur Bots ausfüllen.
 */
export function BotCheck() {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let running: Promise<void> | null = null;
    const solve = () => {
      if (ref.current) ref.current.value = "";
      running = (async () => {
        for (let i = 0; i < 5 && alive; i++) {
          try {
            const c: Challenge = await (await fetch("/api/botcheck", { cache: "no-store" })).json();
            const t0 = performance.now();
            const s = await solveChallenge(c.challenge, c.salt, c.algorithm, c.maxnumber).promise;
            if (!alive || !s || !ref.current) return;
            ref.current.value = btoa(JSON.stringify({ algorithm: c.algorithm, challenge: c.challenge, number: s.number, salt: c.salt, signature: c.signature, took: Math.round(performance.now() - t0) }));
            return;
          } catch {
            await new Promise((r) => setTimeout(r, 2000));
          }
        }
      })();
    };
    solve();
    const form = ref.current?.form;
    const onSubmit = (e: SubmitEvent) => {
      // Lösung noch nicht fertig: Absenden anhalten, auf die Lösung warten, dann erneut absenden
      if (ref.current && !ref.current.value && running) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const submitter = e.submitter as HTMLElement | null;
        running.then(() => { if (alive && ref.current?.value) form?.requestSubmit(submitter as HTMLButtonElement | null ?? undefined); });
        return;
      }
      clearTimeout(timer);
      timer = setTimeout(solve, 300);
    };
    // React setzt das Formular nach der Server-Aktion zurück (leert das Feld): dann neu lösen
    const onReset = () => { clearTimeout(timer); timer = setTimeout(solve, 50); };
    form?.addEventListener("submit", onSubmit);
    form?.addEventListener("reset", onReset);
    return () => { alive = false; clearTimeout(timer); form?.removeEventListener("submit", onSubmit); form?.removeEventListener("reset", onReset); };
  }, []);
  return (
    <>
      <input ref={ref} type="hidden" name="altcha" defaultValue="" />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>
    </>
  );
}
