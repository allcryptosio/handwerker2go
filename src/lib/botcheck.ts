import "server-only";
import { createHash } from "node:crypto";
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
