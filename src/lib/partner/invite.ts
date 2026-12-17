import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { asSystem } from "@/lib/db";

export type Invite = { id: string; email: string; company_name: string; contact_name: string | null; phone: string | null; categories: string[] };

export const INVITE_DAYS = 14;
const hash = (token: string) => createHash("sha256").update(token).digest("hex");

/** Neue Einladung anlegen; gibt den Klartext-Token zurück (wird nur im Link verschickt, gespeichert ist nur der Hash) */
export async function createInvite(d: { email: string; company_name: string; contact_name?: string; phone?: string; categories?: string[] }) {
  const token = randomBytes(24).toString("base64url");
  await asSystem((db) => db.query(
    `insert into provider_invites (token_hash, email, company_name, contact_name, phone, categories, expires_at)
     values ($1, $2, $3, $4, $5, $6, now() + make_interval(days => $7))`,
    [hash(token), d.email.trim().toLowerCase(), d.company_name.trim(), d.contact_name?.trim() || null, d.phone?.trim() || null, d.categories ?? [], INVITE_DAYS],
  ));
  return token;
}

/** Gültige, unbenutzte Einladung zum Token */
export async function findInvite(token: string | null | undefined): Promise<Invite | null> {
  if (!token || token.length < 20 || token.length > 64) return null;
  return asSystem(async (db) => (await db.query(
    "select id, email, company_name, contact_name, phone, categories from provider_invites where token_hash = $1 and used_at is null and expires_at > now()",
    [hash(token)],
  )).rows[0] ?? null);
}

/** Offene Einladung für diese E-Mail? (dann keine Bestätigungsmail, die Einladung hat die Adresse schon bestätigt) */
export async function hasOpenInvite(email: string) {
  return asSystem(async (db) => ((await db.query(
    "select 1 from provider_invites where lower(email) = lower($1) and used_at is null and expires_at > now() limit 1", [email],
  )).rowCount ?? 0) > 0);
}
