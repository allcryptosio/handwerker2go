"use server";

import { BOT_MESSAGE, isHuman } from "@/lib/botcheck";

import { APIError } from "better-auth/api";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { auth, currentUser } from "@/lib/auth";
import { asSystem, audit, withDb } from "@/lib/db";
import { mailReady, sendMail } from "@/lib/mail";
import { affiliateStatement, affiliateTerms, formatIban, isValidIban, newAffiliateCode } from "@/lib/affiliate";
import { normalizeVatId } from "@/lib/partner/guard";
import type { FormState } from "@/lib/actions/auth-actions";

const email = z.string().trim().toLowerCase().email("Bitte eine gültige E-Mail-Adresse eingeben").max(254);

function fieldErrors(e: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of e.issues) out[String(i.path[0])] ??= i.message;
  return out;
}

// ---------------------------------------------------------------- Registrierung
const registerSchema = z.object({
  name: z.string().trim().min(2, "Bitte gib deinen Namen ein").max(120),
  company: z.string().trim().max(160).optional(),
  email,
  phone: z.string().trim().max(40).optional(),
  password: z.string().min(10, "Mindestens 10 Zeichen").max(128, "Höchstens 128 Zeichen"),
  terms: z.literal("on", { error: "Bitte stimme den Bedingungen und der Datenschutzerklärung zu" }),
});

export async function registerAffiliate(_: FormState, form: FormData): Promise<FormState> {
  if (!(await isHuman(form))) return { error: BOT_MESSAGE };
  if (!mailReady()) return { error: "Die Registrierung startet in Kürze." };
  const parsed = registerSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  const d = parsed.data;
  const message = `Fast geschafft! Wir haben eine E-Mail an ${d.email} geschickt. Bitte bestätige deine Adresse, danach findest du deinen Empfehlungslink im Partnerbereich.`;
  let userId: string;
  try {
    const res = await auth.api.signUpEmail({ body: { name: d.name, email: d.email, password: d.password, callbackURL: "/empfehlen/dashboard?bestaetigt=1" } });
    userId = res.user.id;
  } catch (e) {
    if (e instanceof APIError && String((e.body as { code?: string } | undefined)?.code ?? "").includes("USER_ALREADY_EXISTS")) {
      return { error: "Mit dieser E-Mail-Adresse gibt es schon ein Konto. Bitte nutze eine andere Adresse oder schreib uns." };
    }
    console.error(e);
    return { error: "Das hat leider nicht geklappt. Bitte versuche es später noch einmal." };
  }
  // Better Auth meldet bei vorhandener Adresse Erfolg mit Schein-ID: nichts anlegen, nichts verraten
  const isNew = await asSystem(async (db) => (await db.query(`select 1 from "user" where id = $1`, [userId])).rowCount === 1);
  if (!isNew) return { ok: true, message };
  try {
    await asSystem(async (db) => {
      await db.query(`update "user" set role = 'affiliate' where id = $1`, [userId]);
      const code = await newAffiliateCode(db);
      const r = await db.query(
        `insert into affiliates (user_id, code, name, company, phone, accepted_terms_at, terms_version) values ($1,$2,$3,$4,$5, now(), $6) returning id`,
        [userId, code, d.name, d.company || null, d.phone || null, affiliateTerms.version],
      );
      await audit(db, { actorId: userId, actorRole: "affiliate", action: "register", entity: "affiliates", entityId: r.rows[0].id, after: { code } });
    });
  } catch (e) {
    console.error(e);
    await asSystem((db) => db.query(`delete from "user" where id = $1`, [userId])).catch(() => {});
    return { error: "Die Registrierung konnte nicht gespeichert werden. Bitte versuche es noch einmal." };
  }
  if (process.env.ADMIN_EMAIL) {
    await sendMail({
      to: process.env.ADMIN_EMAIL, template: "admin-new-affiliate", subject: `Neuer Empfehlungspartner: ${d.name}`,
      heading: "Neuer Empfehlungspartner",
      paragraphs: [`${d.name}${d.company ? ` (${d.company})` : ""} hat sich für das Empfehlungsprogramm registriert.`],
      button: { label: "Zum Admin-Bereich", url: `${process.env.BETTER_AUTH_URL}/admin` },
    }).catch(console.error);
  }
  return { ok: true, message };
}

// ---------------------------------------------------------------- Auszahlungsdaten
const payoutSchema = z.object({
  payout_name: z.string().trim().min(2, "Bitte gib den Kontoinhaber an").max(120),
  iban: z.string().trim().max(42).refine(isValidIban, "Bitte prüfe die IBAN"),
  street: z.string().trim().min(3, "Bitte gib Straße und Hausnummer an").max(160),
  postal_code: z.string().trim().min(4, "Bitte gib die PLZ an").max(10),
  city: z.string().trim().min(2, "Bitte gib den Ort an").max(80),
  tax_status: z.enum(["privat", "kleinunternehmer", "regelbesteuert"], { message: "Bitte wähle deinen Steuerstatus" }),
  vat_id: z.string().trim().max(20).optional(),
});

export async function saveAffiliatePayout(_: FormState, form: FormData): Promise<FormState> {
  const u = await currentUser();
  if (!u || u.role !== "affiliate") return { error: "Bitte melde dich an." };
  const parsed = payoutSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  const d = parsed.data;
  if (d.tax_status === "regelbesteuert" && !d.vat_id) return { fieldErrors: { vat_id: "Bitte gib deine USt-IdNr. an" } };
  await withDb({ userId: u.id, role: "affiliate" }, async (db) => {
    await db.query(
      `update affiliates set payout_name = $2, iban = $3, street = $4, postal_code = $5, city = $6, tax_status = $7, vat_id = $8 where user_id = $1`,
      [u.id, d.payout_name, formatIban(d.iban), d.street, d.postal_code, d.city, d.tax_status, d.vat_id ? normalizeVatId(d.vat_id) : null],
    );
  });
  await asSystem((db) => audit(db, { actorId: u.id, actorRole: "affiliate", action: "update_payout", entity: "affiliates", after: { tax_status: d.tax_status } }));
  revalidatePath("/empfehlen/dashboard");
  return { ok: true, message: "Gespeichert." };
}

// ---------------------------------------------------------------- Admin
async function requireAdmin() {
  const a = await currentUser();
  if (!a || a.role !== "admin") throw new Error("Nicht berechtigt");
  return a;
}

/** Auszahlung erfassen (Überweisung manuell). Nur bis zum aktuell auszahlbaren Guthaben. */
export async function recordAffiliatePayout(form: FormData) {
  const admin = await requireAdmin();
  const id = String(form.get("affiliate_id") ?? "");
  const amount = Math.round(Number(String(form.get("amount") ?? "").replace(",", ".")) * 100);
  const reference = String(form.get("reference") ?? "").trim().slice(0, 140) || null;
  let fehler: string | null = null;
  await withDb({ userId: admin.id, role: "admin" }, async (db) => {
    const s = await affiliateStatement(db, id);
    if (!Number.isFinite(amount) || amount <= 0 || amount > s.balanceCents) { fehler = "auszahlung"; return; }
    const r = await db.query("insert into affiliate_payouts (affiliate_id, amount_cents, reference, created_by) values ($1,$2,$3,$4) returning id", [id, amount, reference, admin.id]);
    await audit(db, { actorId: admin.id, actorRole: "admin", action: "affiliate_payout", entity: "affiliate_payouts", entityId: r.rows[0].id, after: { affiliateId: id, amount } });
  });
  if (fehler) redirect(`/admin?fehler=${fehler}`);
  revalidatePath("/admin");
}

export async function setAffiliateStatus(form: FormData) {
  const admin = await requireAdmin();
  const id = String(form.get("affiliate_id") ?? "");
  const status = form.get("status") === "blocked" ? "blocked" : "active";
  await withDb({ userId: admin.id, role: "admin" }, async (db) => {
    await db.query("update affiliates set status = $2 where id = $1", [id, status]);
    await audit(db, { actorId: admin.id, actorRole: "admin", action: "affiliate_status", entity: "affiliates", entityId: id, after: { status } });
  });
  revalidatePath("/admin");
}

/** Betrieb nachträglich einem Empfehlungspartner zuordnen (oder Zuordnung lösen mit leerem Code) */
export async function assignAffiliate(form: FormData) {
  const admin = await requireAdmin();
  const providerId = String(form.get("provider_id") ?? "");
  const code = String(form.get("code") ?? "").trim().toUpperCase();
  let fehler: string | null = null;
  await withDb({ userId: admin.id, role: "admin" }, async (db) => {
    const aff = code ? (await db.query("select id from affiliates where code = $1", [code])).rows[0]?.id ?? null : null;
    if (code && !aff) { fehler = "empfehlung"; return; }
    await db.query("update provider_profiles set affiliate_id = $2, affiliate_at = case when $2::uuid is null then null else now() end where id = $1", [providerId, aff]);
    await audit(db, { actorId: admin.id, actorRole: "admin", action: "assign_affiliate", entity: "provider_profiles", entityId: providerId, after: { code: code || null } });
  });
  if (fehler) redirect(`/admin?fehler=${fehler}`);
  revalidatePath("/admin");
}
