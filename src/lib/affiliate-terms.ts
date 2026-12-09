/**
 * Konditionen des Empfehlungsprogramms (auch auf statischen Seiten nutzbar).
 * Anteil an der von handwerker2go tatsächlich einbehaltenen Provision, gestaffelt nach Monatsvolumen.
 */
export const affiliateTerms = {
  months: 12, // Vergütungsdauer je Betrieb ab dessen erstem bezahlten Auftrag
  minPayoutCents: 5000, // Auszahlung ab 50 €, kleinere Beträge werden vorgetragen
  cookieDays: 90, // so lange zählt ein Klick auf den Empfehlungslink
  tiers: [
    { fromCents: 0, rateBps: 2000 }, // unter 10.000 €: 20 %
    { fromCents: 1_000_000, rateBps: 2500 }, // 10.000 bis unter 25.000 €: 25 %
    { fromCents: 2_500_000, rateBps: 3000 }, // ab 25.000 €: 30 %
  ],
  version: "2026-12-09",
} as const;

export const affiliateRateBps = (volumeCents: number) =>
  [...affiliateTerms.tiers].reverse().find((t) => volumeCents >= t.fromCents)!.rateBps;

export const AFFILIATE_COOKIE = "h2g_ref";
