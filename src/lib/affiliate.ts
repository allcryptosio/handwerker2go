import "server-only";
import type pg from "pg";
import { affiliateTerms, affiliateRateBps } from "@/lib/affiliate-terms";

export { affiliateTerms, affiliateRateBps };

/** Monat (Europe/Berlin) als "2027-03" */
const monthKey = (d: Date) => new Intl.DateTimeFormat("sv-SE", { year: "numeric", month: "2-digit", timeZone: "Europe/Berlin" }).format(d);

export type AffiliateMonth = { month: string; volumeCents: number; feeCents: number; bookings: number; rateBps: number; earningCents: number; closed: boolean };

/**
 * Abrechnung eines Empfehlungspartners, live aus den Buchungen berechnet:
 * berechtigt sind erledigte Buchungen vermittelter Betriebe innerhalb von 12 Monaten ab deren erstem bezahlten Auftrag,
 * abzüglich Erstattungen. Die Staffel richtet sich nach dem Monatsvolumen aller vermittelten Betriebe zusammen und gilt
 * für das gesamte Monatsvolumen. Vergütung = Staffelsatz × tatsächlich einbehaltene Provision.
 */
export async function affiliateStatement(db: pg.PoolClient, affiliateId: string, now = new Date()) {
  const rows = (await db.query(
    `with prov as (
       select p.id,
              (select min(coalesce(b.confirmed_at, b.created_at)) from bookings b
                where b.provider_id = p.id and b.status in ('confirmed', 'completed')) first_paid
         from provider_profiles p where p.affiliate_id = $1
     )
     select to_char(date_trunc('month', b.ends_at at time zone 'Europe/Berlin'), 'YYYY-MM') m,
            count(*)::int n,
            sum(greatest(coalesce(b.price_cents, 0) - b.refunded_cents, 0))::bigint vol,
            sum(case when coalesce(b.price_cents, 0) > 0
                     then round(coalesce(b.application_fee_cents, 0) * greatest(b.price_cents - b.refunded_cents, 0)::numeric / b.price_cents)
                     else 0 end)::bigint fee
       from bookings b join prov on prov.id = b.provider_id
      where b.status = 'completed' and prov.first_paid is not null
        and b.ends_at >= prov.first_paid and b.ends_at < prov.first_paid + interval '${affiliateTerms.months} months'
      group by 1 order by 1 desc`,
    [affiliateId],
  )).rows as { m: string; n: number; vol: string; fee: string }[];
  const current = monthKey(now);
  const months: AffiliateMonth[] = rows.map((r) => {
    const volumeCents = Number(r.vol);
    const feeCents = Number(r.fee);
    const rateBps = affiliateRateBps(volumeCents);
    return { month: r.m, volumeCents, feeCents, bookings: r.n, rateBps, earningCents: Math.round((feeCents * rateBps) / 10000), closed: r.m < current };
  });
  const paidCents = Number((await db.query("select coalesce(sum(amount_cents), 0) s from affiliate_payouts where affiliate_id = $1", [affiliateId])).rows[0].s);
  const earnedClosedCents = months.filter((m) => m.closed).reduce((s, m) => s + m.earningCents, 0);
  const openCents = months.filter((m) => !m.closed).reduce((s, m) => s + m.earningCents, 0);
  const balanceCents = earnedClosedCents - paidCents;
  return { months, paidCents, earnedClosedCents, openCents, balanceCents, payable: balanceCents >= affiliateTerms.minPayoutCents };
}

/** Neuer, eindeutiger Empfehlungscode (ohne verwechselbare Zeichen) */
export async function newAffiliateCode(db: pg.PoolClient) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  for (let i = 0; i < 20; i++) {
    const bytes = crypto.getRandomValues(new Uint8Array(6));
    const code = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
    if ((await db.query("select 1 from affiliates where code = $1", [code])).rowCount === 0) return code;
  }
  throw new Error("Kein freier Empfehlungscode");
}

export const normalizeAffiliateCode = (raw: string | null | undefined) => (raw ?? "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 16);

/** IBAN-Prüfung (Modulo 97) */
export function isValidIban(raw: string) {
  const iban = raw.replace(/\s+/g, "").toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(iban)) return false;
  const re = (iban.slice(4) + iban.slice(0, 4)).replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));
  let rest = 0;
  for (const ch of re) rest = (rest * 10 + Number(ch)) % 97;
  return rest === 1;
}
export const formatIban = (raw: string) => raw.replace(/\s+/g, "").toUpperCase().replace(/(.{4})/g, "$1 ").trim();
