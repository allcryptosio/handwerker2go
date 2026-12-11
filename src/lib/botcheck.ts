import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { createChallenge, verifySolution, extractParams } from "altcha-lib";

/**
 * Bot-Schutz ohne Drittanbieter (ALTCHA, Proof of Work): Der Browser löst unsichtbar eine kleine
 * Rechenaufgabe, der Server prüft die Lösung. Keine Cookies, keine externen Skripte.
 * Zusätzlich ein verstecktes Honigtopf-Feld ("website"), das Menschen nicht sehen.
 */
const KEY = createHash("sha256").update(`altcha:${process.env.BETTER_AUTH_SECRET ?? "dev"}`).digest("hex");
const MAX_NUMBER = 100_000;
const TTL_MS = 30 * 60 * 1000;

/** Bereits verwendete Lösungen (gegen Wiederverwendung), läuft nach Ablauf der Aufgabe aus */
const used = new Map<string, number>();
function sweep(now: number) {
  if (used.size < 500) return;
  for (const [k, exp] of used) if (exp < now) used.delete(k);
}

export async function newChallenge() {
  return createChallenge({ hmacKey: KEY, maxnumber: MAX_NUMBER, expires: new Date(Date.now() + TTL_MS) });
}

export const BOT_MESSAGE = "Die Sicherheitsprüfung ist noch nicht fertig oder abgelaufen. Bitte warte kurz und sende das Formular noch einmal ab.";

/** true, wenn die Anfrage von einem Menschen mit echtem Browser stammt */
export async function isHuman(form: FormData): Promise<boolean> {
  if (String(form.get("website") ?? "").trim() !== "") return false;
  const h = await headers();
  if (!(await turnstileOk(form, h.get("cf-connecting-ip") ?? h.get("x-real-ip")))) return false;
  const payload = String(form.get("altcha") ?? "");
  if (!payload || payload.length > 2000) return false;
  try {
    if (!(await verifySolution(payload, KEY, true))) return false;
    const sig = JSON.parse(Buffer.from(payload, "base64").toString("utf8")).signature as string;
    const now = Date.now();
    sweep(now);
    if (used.has(sig)) return false;
    const exp = Number(extractParams(payload).expires ?? 0) * 1000;
    used.set(sig, exp || now + TTL_MS);
    return true;
  } catch {
    return false;
  }
}

/**
 * Cloudflare Turnstile (zusätzlich zu ALTCHA, nur aktiv mit TURNSTILE_SECRET_KEY).
 * Ist Cloudflare selbst nicht erreichbar, lassen wir die Anfrage durch (ALTCHA schützt weiter),
 * damit ein Ausfall bei Cloudflare niemanden aussperrt.
 */
export async function turnstileOk(form: FormData, ip: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  const token = String(form.get("cf-turnstile-response") ?? "");
  if (!token || token.length > 2048) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body, signal: AbortSignal.timeout(5000) });
    if (!r.ok) return true;
    const d = (await r.json()) as { success?: boolean; hostname?: string; metadata?: { result_with_testing_key?: boolean } };
    if (!d.success) return false;
    if (d.metadata?.result_with_testing_key) return true; // Cloudflare-Testschlüssel (nur lokal) melden immer example.com
    const host = new URL(process.env.BETTER_AUTH_URL ?? "https://handwerker2go.com").hostname;
    return !d.hostname || d.hostname === host || host === "localhost" || host === "127.0.0.1";
  } catch {
    return true;
  }
}
