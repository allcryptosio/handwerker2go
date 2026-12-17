"use server";

import { BOT_MESSAGE, isHuman } from "@/lib/botcheck";

import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { auth, currentUser } from "@/lib/auth";
import { asSystem, audit, withDb } from "@/lib/db";
import { mailReady, sendMail } from "@/lib/mail";
import { detectDocumentType, storage } from "@/lib/storage";
import { MASTER_REQUIRED_CATEGORIES, findContactData, normalizePhone, normalizeVatId } from "@/lib/partner/guard";
import { legal } from "@/config/legal";
import { UNTERNEHMER_DECLARATION_TEXT, UNTERNEHMER_DECLARATION_VERSION, isSteuernummer } from "@/lib/legal/unternehmer";
import { checkVatId, type ViesResult } from "@/lib/tax/vies";
import { normalizePartnerCode, partnerTerms } from "@/lib/pricing";
import { normalizeAffiliateCode } from "@/lib/affiliate";
import { findInvite } from "@/lib/partner/invite";

export type FormState = { ok?: boolean; error?: string; fieldErrors?: Record<string, string>; message?: string };

const password = z.string().min(10, "Mindestens 10 Zeichen").max(128, "Höchstens 128 Zeichen");
const email = z.string().trim().toLowerCase().email("Bitte eine gültige E-Mail-Adresse eingeben").max(254);
const terms = z.literal("on", { error: "Bitte stimme den AGB und der Datenschutzerklärung zu" });

function fieldErrors(e: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of e.issues) out[String(i.path[0])] ??= i.message;
  return out;
}

function authMessage(e: unknown): string {
  if (e instanceof APIError) {
    const code = (e.body as { code?: string } | undefined)?.code ?? "";
    if (code.includes("USER_ALREADY_EXISTS")) return "Mit dieser E-Mail-Adresse gibt es schon ein Konto. Melde dich an.";
    if (code.includes("EMAIL_NOT_VERIFIED")) return "Bitte bestätige zuerst deine E-Mail-Adresse. Wir haben dir den Link noch einmal geschickt.";
    if (code.includes("INVALID_EMAIL_OR_PASSWORD")) return "E-Mail-Adresse oder Passwort sind nicht korrekt.";
    if (code.includes("PASSWORD")) return "Das Passwort erfüllt die Anforderungen nicht.";
  }
  console.error(e);
  return "Das hat leider nicht geklappt. Bitte versuche es später noch einmal.";
}


/**
 * Better Auth meldet bei bereits registrierter E-Mail absichtlich Erfolg mit einer Schein-ID
 * (Schutz vor Konto-Ausspähen). Wir prüfen deshalb, ob das Konto wirklich neu angelegt wurde,
 * und informieren sonst die bestehende Adresse per E-Mail, ohne das auf der Seite zu verraten.
 */
async function isNewUser(id: string) {
  return asSystem(async (db) => (await db.query(`select 1 from "user" where id = $1`, [id])).rowCount === 1);
}
async function notifyExistingAccount(to: string) {
  await sendMail({
    to, template: "account-exists", subject: "Du hast bereits ein Konto bei handwerker2go",
    heading: "Hallo,",
    paragraphs: [
      "jemand hat gerade versucht, mit dieser E-Mail-Adresse ein neues Konto anzulegen. Es gibt aber schon ein Konto mit dieser Adresse.",
      "Warst du das? Dann melde dich einfach an. Wenn nicht, kannst du diese E-Mail ignorieren.",
    ],
    button: { label: "Zur Anmeldung", url: `${process.env.BETTER_AUTH_URL}/anmelden` },
  }).catch(console.error);
}

// ---------------------------------------------------------------- Kunde
const customerSchema = z.object({
  name: z.string().trim().min(2, "Bitte gib deinen Namen ein").max(120),
  email,
  password,
  phone: z.string().trim().max(40).optional(),
  terms,
});

export async function registerCustomer(_: FormState, form: FormData): Promise<FormState> {
  if (!(await isHuman(form))) return { error: BOT_MESSAGE };
  if (!mailReady()) return { error: "Die Registrierung startet in Kürze." };
  const parsed = customerSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  const d = parsed.data;
  try {
    const res = await auth.api.signUpEmail({ body: { name: d.name, email: d.email, password: d.password, callbackURL: "/konto?bestaetigt=1" } });
    if (!(await isNewUser(res.user.id))) {
      await notifyExistingAccount(d.email);
    } else await asSystem(async (db) => {
      await db.query("insert into customer_profiles (user_id, phone, accepted_terms_at) values ($1, $2, now())", [res.user.id, d.phone || null]);
      await audit(db, { actorId: res.user.id, actorRole: "customer", action: "register", entity: "user", entityId: res.user.id });
    });
  } catch (e) {
    return { error: authMessage(e) };
  }
  return { ok: true, message: `Fast geschafft! Wir haben eine E-Mail an ${d.email} geschickt. Bitte bestätige deine Adresse über den Link darin.` };
}

// ---------------------------------------------------------------- Betrieb
const providerSchema = z.object({
  company_name: z.string().trim().min(2, "Bitte gib den Firmennamen ein").max(160),
  legal_form: z.string().trim().max(60).optional(),
  contact_name: z.string().trim().min(2, "Bitte gib eine Ansprechperson an").max(120),
  email,
  phone: z.string().trim().min(5, "Bitte gib eine Telefonnummer an").max(40),
  password,
  street: z.string().trim().min(3, "Bitte gib Straße und Hausnummer an").max(160),
  postal_code: z.string().trim().regex(/^\d{5}$/, "Bitte eine fünfstellige PLZ eingeben"),
  city: z.string().trim().min(2, "Bitte gib den Ort an").max(80),
  vat_id: z.string().trim().max(20).optional(),
  description: z.string().trim().min(40, "Bitte beschreibe deinen Betrieb in mindestens 40 Zeichen").max(2000),
  area_label: z.string().trim().min(2, "Bitte gib den Mittelpunkt deines Einsatzgebiets an").max(120),
  radius_km: z.coerce.number().min(1, "Mindestens 1 km").max(200, "Höchstens 200 km"),
  tax_status: z.enum(["regelbesteuert", "kleinunternehmer_19"], { message: "Bitte gib deinen Steuerstatus an" }),
  proof_way: z.enum(["ust_idnr", "gewerbe_nachweis"], { message: "Bitte wähle, wie du dich als Unternehmer ausweist" }),
  steuernummer: z.string().trim().max(30).optional(),
  partner_code: z.string().trim().max(30).optional(),
  anfahrtskosten: z.string().trim().regex(/^\d{1,3}([.,]\d{1,2})?$/, "Bitte deine Anfahrtskosten in Euro angeben, z. B. 25 oder 25,50"),
  terms,
});

/** Nachweise je Betrieb; Handwerksrolle nur für zulassungspflichtige Gewerke, Haftpflicht kann im Dashboard nachgereicht werden */
const DOCS = [
  { field: "doc_gewerbe", kind: "gewerbeanmeldung", label: "die Gewerbeanmeldung" },
  { field: "doc_versicherung", kind: "versicherung", label: "den Nachweis der Betriebshaftpflicht" },
  { field: "doc_handwerksrolle", kind: "handwerksrolle", label: "die Eintragung in die Handwerksrolle" },
] as const;
const MAX_DOC_BYTES = 5 * 1024 * 1024;

export async function registerProvider(_: FormState, form: FormData): Promise<FormState> {
  if (!(await isHuman(form))) return { error: BOT_MESSAGE };
  if (!mailReady()) return { error: "Die Registrierung startet in Kürze." };
  // Einladung: E-Mail-Adresse kommt aus der Einladung und gilt damit als bestätigt
  const inviteCode = String(form.get("invite") ?? "");
  const invite = inviteCode ? await findInvite(inviteCode) : null;
  if (inviteCode && !invite) return { error: "Dieser Einladungslink ist abgelaufen oder wurde schon benutzt. Bitte melde dich an oder schreib uns." };
  if (invite) form.set("email", invite.email);
  const parsed = providerSchema.safeParse(Object.fromEntries(form));
  const categories = form.getAll("categories").map(String);
  const errors: Record<string, string> = parsed.success ? {} : fieldErrors(parsed.error);
  if (categories.length === 0) errors.categories = "Bitte wähle mindestens eine Leistung";

  // Keine Kontaktdaten in öffentlichen Texten (Schutz vor Umgehung der Plattform)
  for (const f of ["company_name", "description"] as const) {
    const v = String(form.get(f) ?? "");
    const found = findContactData(v);
    if (found && !errors[f]) errors[f] = `Bitte keine ${found} angeben. Kunden erhalten deine Kontaktdaten nach der Buchung automatisch.`;
  }

  // Nachweise: Gewerbeanmeldung immer, Handwerksrolle für zulassungspflichtige Gewerke, Haftpflicht optional (nachreichen)
  const needsMaster = categories.some((c) => (MASTER_REQUIRED_CATEGORIES as readonly string[]).includes(c));
  const docs: { kind: string; buf: Buffer; type: { ext: string; mime: string }; name: string }[] = [];
  for (const dd of DOCS) {
    const file = form.get(dd.field);
    const required = dd.kind === "gewerbeanmeldung" || (dd.kind === "handwerksrolle" && needsMaster);
    if (!(file instanceof File) || file.size === 0) {
      if (required) errors[dd.field] = `Bitte lade ${dd.label} hoch`;
      continue;
    }
    if (file.size > MAX_DOC_BYTES) { errors[dd.field] = "Die Datei ist größer als 5 MB"; continue; }
    const buf = Buffer.from(await file.arrayBuffer());
    const type = detectDocumentType(buf);
    if (!type) { errors[dd.field] = "Bitte als PDF, JPG oder PNG hochladen"; continue; }
    docs.push({ kind: dd.kind, buf, type, name: file.name.slice(0, 200) });
  }

  // Unternehmer-Nachweis (AGB für Betriebe § 6 Abs. 2): Weg A USt-IdNr. (VIES) oder Weg B Gewerbenachweis + Steuernummer + Erklärung
  // Code-Feld: Partnercode (Sonderkonditionen) oder Empfehlungscode eines Empfehlungspartners
  let affiliateId: string | null = null;
  if (parsed.success && parsed.data.partner_code && !partnerTerms(parsed.data.partner_code)) {
    const code = normalizeAffiliateCode(parsed.data.partner_code);
    affiliateId = code
      ? await asSystem(async (db) => (await db.query("select id from affiliates where code = $1 and status = 'active'", [code])).rows[0]?.id ?? null)
      : null;
    if (!affiliateId) errors.partner_code = "Dieser Code ist nicht gültig. Lass das Feld leer, wenn du keinen Code hast.";
  }
  if (parsed.success && parsed.data.proof_way === "ust_idnr" && !parsed.data.vat_id) errors.vat_id = "Bitte gib deine USt-IdNr. an oder wähle den Weg ohne USt-IdNr.";
  if (parsed.success && parsed.data.proof_way === "gewerbe_nachweis") {
    if (!parsed.data.steuernummer || !isSteuernummer(parsed.data.steuernummer)) errors.steuernummer = "Bitte gib deine Steuernummer an (10 bis 13 Ziffern)";
    if (form.get("unternehmer_declaration") !== "on") errors.unternehmer_declaration = "Bitte bestätige die Unternehmer-Erklärung";
  }

  // Doppelte Registrierung verhindern (gleiche USt-IdNr. oder Telefonnummer)
  if (parsed.success) {
    const vat = parsed.data.vat_id ? normalizeVatId(parsed.data.vat_id) : "";
    if (vat && !/^DE\d{9}$/.test(vat)) errors.vat_id = "Bitte eine deutsche USt-IdNr. im Format DE123456789 angeben";
    const phone = normalizePhone(parsed.data.phone);
    const dup = await asSystem(async (db) =>
      (await db.query(
        `select 1 from provider_profiles where ($1 <> '' and upper(regexp_replace(coalesce(vat_id, ''), '[^A-Za-z0-9]', '', 'g')) = $1)
            or regexp_replace(regexp_replace(regexp_replace(phone, '[^0-9]', '', 'g'), '^00', ''), '^0', '49') = $2 limit 1`,
        [vat, phone],
      )).rowCount,
    );
    if (dup) errors.vat_id = errors.vat_id ?? "Zu dieser USt-IdNr. oder Telefonnummer gibt es schon einen Betrieb. Bitte melde dich an oder schreib uns.";
  }
  if (!parsed.success || Object.keys(errors).length) return { fieldErrors: errors };
  const d = parsed.data;

  // Weg A: sofortige VIES-Prüfung. Ungültig oder Ausfall: kein Abschluss über Weg A, Weg B anbieten.
  let vies: ViesResult | null = null;
  if (d.proof_way === "ust_idnr" && d.vat_id) {
    vies = await checkVatId(d.vat_id);
    await asSystem((db) => db.query(
      "insert into vies_checks (vat_id, valid, request_identifier, name, address, error, checked_at, purpose) values ($1,$2,$3,$4,$5,$6,$7,'onboarding')",
      [normalizeVatId(d.vat_id!), vies!.ok ? vies!.valid : null, vies!.ok ? vies!.requestIdentifier : null, vies!.ok ? vies!.name : null, vies!.ok ? vies!.address : null, vies!.ok ? null : vies!.error, vies!.checkedAt],
    )).catch(console.error);
    if (!vies.ok) return { fieldErrors: { vat_id: "Die Prüfung der USt-IdNr. bei der EU (VIES) ist gerade nicht erreichbar. Bitte versuche es später erneut oder wähle den Weg ohne USt-IdNr. (Gewerbenachweis)." } };
    if (!vies.valid) return { fieldErrors: { vat_id: "Diese USt-IdNr. ist laut EU-Prüfung (VIES) nicht gültig. Bitte prüfe sie oder wähle den Weg ohne USt-IdNr. (Gewerbenachweis)." } };
  }

  let userId: string;
  try {
    const res = await auth.api.signUpEmail({ body: { name: d.contact_name, email: d.email, password: d.password, callbackURL: "/dashboard?bestaetigt=1" } });
    userId = res.user.id;
  } catch (e) {
    return { error: authMessage(e) };
  }
  const successMessage = `Danke! Bitte bestätige zuerst deine E-Mail-Adresse über den Link, den wir an ${d.email} geschickt haben. Danach prüfen wir deine Angaben und melden uns.`;
  if (!(await isNewUser(userId))) {
    await notifyExistingAccount(d.email);
    return { ok: true, message: successMessage };
  }

  try {
    const keys = await Promise.all(docs.map(async (x) => ({ ...x, key: await storage.put("nachweise", x.buf, x.type.ext) })));
    await asSystem((db) => db.query(`update "user" set role = 'provider' where id = $1`, [userId]));
    await withDb({ userId, role: "provider" }, async (db) => {
      const p = await db.query(
        `insert into provider_profiles (user_id, company_name, legal_form, contact_name, phone, street, postal_code, city, vat_id, description, accepted_terms_at, anfahrtskosten_cents,
           tax_status, business_proof_type, steuernummer, vat_id_valid, vat_id_checked_at, vies_request_id, vies_name, vies_address, unternehmer_declaration_at, unternehmer_declaration_text_version)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10, now(), $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21) returning id`,
        [userId, d.company_name, d.legal_form || null, d.contact_name, d.phone, d.street, d.postal_code, d.city, d.vat_id ? normalizeVatId(d.vat_id) : null, d.description,
          Math.round(Number(d.anfahrtskosten.replace(",", ".")) * 100),
          d.tax_status, d.proof_way, d.proof_way === "gewerbe_nachweis" ? d.steuernummer : (d.steuernummer || null),
          vies?.ok ? vies.valid : null, vies?.checkedAt ?? null, vies?.ok ? vies.requestIdentifier : null, vies?.ok ? vies.name : null, vies?.ok ? vies.address : null,
          d.proof_way === "gewerbe_nachweis" ? new Date() : null, d.proof_way === "gewerbe_nachweis" ? UNTERNEHMER_DECLARATION_VERSION : null],
      );
      const pid: string = p.rows[0].id;
      await db.query(
        "insert into provider_categories (provider_id, category_id) select $1, id from service_categories where slug = any($2::text[]) and active",
        [pid, categories],
      );
      const city = await db.query("select id from cities where active order by sort limit 1");
      // Mittelpunkt des Einsatzgebiets = Postleitzahl des Betriebs (für Entfernung und Anfahrtszeit)
      await db.query(
        `insert into service_areas (provider_id, city_id, label, radius_km, center)
         values ($1, $2, $3, $4, (select location from postal_codes where postal_code = $5 order by (lower(place) = lower($6)) desc, length(place) limit 1))`,
        [pid, city.rows[0]?.id ?? null, d.area_label, d.radius_km, d.postal_code, d.city],
      );
      // Standard-Arbeitszeiten Mo–Fr 8–17 Uhr, im Dashboard änderbar
      await db.query(
        "insert into provider_working_hours (provider_id, weekday, starts, ends) select $1, wd, '08:00', '17:00' from generate_series(1, 5) wd",
        [pid],
      );
      const proofIds: string[] = [];
      for (const x of keys) {
        const r = await db.query(
          "insert into provider_documents (provider_id, kind, storage_key, original_name, mime_type, size_bytes) values ($1,$2,$3,$4,$5,$6) returning id",
          [pid, x.kind, x.key, x.name, x.type.mime, x.buf.length],
        );
        if (x.kind === "gewerbeanmeldung" || x.kind === "handwerksrolle") proofIds.push(r.rows[0].id);
      }
      await db.query("update provider_profiles set business_proof_file_ids = $2 where id = $1", [pid, proofIds]);
      // Ab hier Systemrechte in derselben Transaktion: Erklärung, VIES-Zuordnung, Partner- und Empfehlungscode
      // darf nur das System schreiben (RLS bzw. Trigger), und eine zweite Verbindung sähe den neuen Betrieb noch nicht.
      await db.query("select set_config('app.role', 'system', true)");
      if (d.proof_way === "gewerbe_nachweis") {
        await db.query(
          "insert into legal_declarations (user_id, provider_id, kind, text_version, text_snapshot, legal_version) values ($1, $2, 'unternehmer_declaration', $3, $4, $5)",
          [userId, pid, UNTERNEHMER_DECLARATION_VERSION, UNTERNEHMER_DECLARATION_TEXT, legal.termsVersion],
        );
      }
      if (vies) await db.query("update vies_checks set provider_id = $1 where provider_id is null and vat_id = $2", [pid, normalizeVatId(d.vat_id!)]);
      await audit(db, { actorId: userId, actorRole: "provider", action: "register", entity: "provider_profiles", entityId: pid, after: { company: d.company_name, categories, partnerCode: partnerTerms(d.partner_code)?.code ?? null, affiliateId } });
      // Partnercode darf nur das System setzen (Trigger provider_profiles_partner_code_guard)
      const partner = partnerTerms(d.partner_code);
      if (partner) await db.query("update provider_profiles set partner_code = $2, partner_code_at = now() where id = $1", [pid, partner.code]);
      // Empfehlung ebenso nur durch das System (Trigger provider_profiles_affiliate_guard)
      if (affiliateId) await db.query("update provider_profiles set affiliate_id = $2, affiliate_at = now() where id = $1", [pid, affiliateId]);
    });
  } catch (e) {
    console.error(e);
    // Konto zurücknehmen, damit die Registrierung erneut möglich ist
    await asSystem((db) => db.query(`delete from "user" where id = $1`, [userId])).catch(() => {});
    return { error: "Die Registrierung konnte nicht gespeichert werden. Bitte versuche es noch einmal." };
  }

  if (invite) {
    await asSystem(async (db) => {
      await db.query(`update "user" set "emailVerified" = true where id = $1`, [userId]);
      await db.query("update provider_invites set used_at = now(), provider_id = (select id from provider_profiles where user_id = $2) where id = $1", [invite.id, userId]);
    });
  }
  if (process.env.ADMIN_EMAIL) {
    await sendMail({
      to: process.env.ADMIN_EMAIL,
      template: "admin-new-provider",
      subject: `Neuer Betrieb wartet auf Prüfung: ${d.company_name}`,
      heading: "Neuer Betrieb registriert",
      paragraphs: [`${d.company_name} (${d.postal_code} ${d.city}) hat sich registriert und wartet auf die Prüfung.`],
      button: { label: "Zur Prüfung", url: `${process.env.BETTER_AUTH_URL}/admin` },
    }).catch(console.error);
  }
  if (invite) {
    // Direkt anmelden und ins Dashboard
    try {
      await auth.api.signInEmail({ body: { email: d.email, password: d.password }, headers: await headers() });
    } catch (e) {
      console.error(e);
      return { ok: true, message: "Fertig! Dein Zugang ist eingerichtet. Du kannst dich jetzt mit deiner E-Mail-Adresse und deinem Passwort anmelden." };
    }
    redirect("/dashboard?willkommen=1");
  }
  return { ok: true, message: successMessage };
}

// ---------------------------------------------------------------- Passwort vergessen
const forgotSchema = z.object({ email });

/** Schickt einen Link zum Zurücksetzen. Antwortet immer gleich, damit niemand ausspähen kann, ob es ein Konto gibt. */
export async function requestPasswordReset(_: FormState, form: FormData): Promise<FormState> {
  if (!(await isHuman(form))) return { error: BOT_MESSAGE };
  const parsed = forgotSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  try {
    await auth.api.requestPasswordReset({ body: { email: parsed.data.email, redirectTo: "/passwort-neu" }, headers: await headers() });
  } catch (e) {
    console.error(e);
  }
  return { ok: true, message: "Wenn es ein Konto mit dieser E-Mail-Adresse gibt, haben wir dir einen Link geschickt. Schau auch im Spam-Ordner nach. Der Link ist 1 Stunde gültig." };
}

const resetSchema = z
  .object({
    token: z.string().min(10, "Der Link ist ungültig. Bitte fordere einen neuen an."),
    password: z.string().min(10, "Mindestens 10 Zeichen").max(128),
    password2: z.string(),
  })
  .refine((d) => d.password === d.password2, { path: ["password2"], message: "Die Passwörter stimmen nicht überein" });

export async function resetPassword(_: FormState, form: FormData): Promise<FormState> {
  const parsed = resetSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const fe = fieldErrors(parsed.error);
    return fe.token ? { error: fe.token } : { fieldErrors: fe };
  }
  try {
    await auth.api.resetPassword({ body: { token: parsed.data.token, newPassword: parsed.data.password }, headers: await headers() });
  } catch (e) {
    if (e instanceof APIError && String((e.body as { code?: string } | undefined)?.code ?? "").includes("INVALID_TOKEN")) {
      return { error: "Der Link ist abgelaufen oder wurde schon benutzt. Bitte fordere einen neuen an." };
    }
    return { error: authMessage(e) };
  }
  redirect("/anmelden?passwort=neu");
}

// ---------------------------------------------------------------- Anmelden / Abmelden
const loginSchema = z.object({ email, password: z.string().min(1, "Bitte gib dein Passwort ein") });

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  if (!(await isHuman(form))) return { error: BOT_MESSAGE };
  const parsed = loginSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { fieldErrors: fieldErrors(parsed.error) };
  let role = "customer";
  try {
    const res = await auth.api.signInEmail({ body: { email: parsed.data.email, password: parsed.data.password, callbackURL: "/konto" }, headers: await headers() });
    role = (res.user as { role?: string }).role ?? "customer";
  } catch (e) {
    return { error: authMessage(e) };
  }
  // Rücksprung nur auf eigene Pfade (kein offener Redirect)
  const next = String(form.get("weiter") ?? "");
  if (role === "customer" && /^\/(buchen|buchung|termin)\b[^\s\\]*$/.test(next) && !next.startsWith("//")) redirect(next);
  redirect(role === "admin" ? "/admin" : role === "provider" ? "/dashboard" : role === "affiliate" ? "/empfehlen/dashboard" : "/konto");
}

export async function signOut() {
  await auth.api.signOut({ headers: await headers() });
  redirect("/");
}

// ---------------------------------------------------------------- Admin: Freigabe
const decisionSchema = z.object({
  providerId: z.string().uuid(),
  decision: z.enum(["approve", "reject", "suspend"]),
  reason: z.string().trim().max(500).optional(),
}).refine((d) => d.decision === "approve" || (d.reason?.length ?? 0) >= 5, {
  message: "Bitte einen Grund angeben (geht per E-Mail an den Betrieb)",
  path: ["reason"],
});

function slugify(s: string) {
  return s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "betrieb";
}

export async function decideProvider(form: FormData) {
  const admin = await currentUser();
  if (!admin || admin.role !== "admin") throw new Error("Nicht berechtigt");
  const parsed = decisionSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) redirect("/admin?fehler=begruendung");
  const d = parsed.data;
  const status = d.decision === "approve" ? "approved" : d.decision === "reject" ? "rejected" : "suspended";
  const result = await withDb({ userId: admin.id, role: "admin" }, async (db) => {
    const before = (await db.query("select p.*, u.email from provider_profiles p join \"user\" u on u.id = p.user_id where p.id = $1 for update", [d.providerId])).rows[0];
    if (!before) throw new Error("Betrieb nicht gefunden");
    if (status === "approved" && before.anfahrtskosten_cents === null) return { blocked: "anfahrtskosten" as const };
    let slug = before.slug;
    if (status === "approved" && !slug) {
      const base = slugify(before.company_name);
      const taken = await db.query("select slug from provider_profiles where slug like $1", [`${base}%`]);
      const set = new Set(taken.rows.map((r) => r.slug));
      slug = base; for (let i = 2; set.has(slug); i++) slug = `${base}-${i}`;
    }
    await db.query(
      `update provider_profiles set status = $2, status_reason = $3, slug = $4,
         approved_at = case when $2 = 'approved' then coalesce(approved_at, now()) else approved_at end,
         approved_by = case when $2 = 'approved' then $5 else approved_by end
       where id = $1`,
      [d.providerId, status, d.reason || null, slug, admin.id],
    );
    if (status === "approved") await db.query("update provider_documents set review_status = 'accepted' where provider_id = $1 and review_status = 'pending'", [d.providerId]);
    await audit(db, { actorId: admin.id, actorRole: "admin", action: `provider.${d.decision}`, entity: "provider_profiles", entityId: d.providerId,
      before: { status: before.status }, after: { status, reason: d.reason || null } });
    return { email: before.email as string, company: before.company_name as string, contact: before.contact_name as string };
  });
  if ("blocked" in result) redirect("/admin?fehler=anfahrtskosten");
  const texts = {
    approved: { subject: "Dein Betrieb ist freigeschaltet", p: ["Gute Nachrichten: Wir haben deine Angaben geprüft und deinen Betrieb freigeschaltet. Ab heute läuft deine Einführungsphase. Startaktion: Bis 31.12.2027 zahlst du keinen Monatsbeitrag, nur Provision auf abgeschlossene Buchungen.", "Im Dashboard kannst du jetzt dein Profil vervollständigen."] },
    rejected: { subject: "Deine Registrierung bei handwerker2go", p: ["Leider können wir deinen Betrieb derzeit nicht freischalten.", d.reason ? `Grund: ${d.reason}` : "Bei Fragen antworte einfach auf diese E-Mail."] },
    suspended: { subject: "Dein Betrieb wurde vorübergehend gesperrt", p: ["Dein Profil ist vorübergehend nicht öffentlich sichtbar.", d.reason ? `Grund: ${d.reason}` : "Bei Fragen antworte einfach auf diese E-Mail."] },
  }[status];
  await sendMail({
    to: result.email, template: `provider-${status}`, subject: texts.subject, heading: `Hallo ${result.contact},`, paragraphs: texts.p,
    button: status === "approved" ? { label: "Zum Dashboard", url: `${process.env.BETTER_AUTH_URL}/dashboard` } : undefined,
  }).catch(console.error);
  redirect("/admin");
}

// ---------------------------------------------------------------- Betrieb: Stripe-Onboarding
export async function startStripeOnboarding() {
  const { ensureConnectAccount, createOnboardingLink } = await import("@/lib/stripe/connect");
  const u = await currentUser();
  if (!u || u.role !== "provider") throw new Error("Nicht berechtigt");
  const p = await withDb({ userId: u.id, role: "provider" }, async (db) =>
    (await db.query("select id, status from provider_profiles where user_id = $1", [u.id])).rows[0],
  );
  if (!p || p.status !== "approved") throw new Error("Erst nach der Freischaltung möglich");
  const accountId = await ensureConnectAccount(p.id);
  redirect(await createOnboardingLink(accountId));
}

async function approvedProvider() {
  const u = await currentUser();
  if (!u || u.role !== "provider") throw new Error("Nicht berechtigt");
  const p = await withDb({ userId: u.id, role: "provider" }, async (db) =>
    (await db.query(
      `select p.id, p.status, p.approved_at, p.stripe_account_id, ps.intro_months
         from provider_profiles p, lateral (select intro_months from pricing_settings where valid_from <= now() order by valid_from desc limit 1) ps
        where p.user_id = $1`,
      [u.id],
    )).rows[0],
  );
  if (!p || p.status !== "approved") throw new Error("Erst nach der Freischaltung möglich");
  return p;
}

/** Mitgliedschaft abschließen (monatlich oder jährlich) über Stripe Checkout */
export async function startMembership(formData: FormData) {
  const plan = formData.get("plan");
  if (plan !== "monthly" && plan !== "yearly") throw new Error("Ungültiger Tarif");
  const p = await approvedProvider();
  const { createMembershipCheckout } = await import("@/lib/stripe/billing");
  const introEnd = p.approved_at ? new Date(new Date(p.approved_at).setMonth(new Date(p.approved_at).getMonth() + p.intro_months)) : null;
  redirect(await createMembershipCheckout(p.id, plan, introEnd));
}

/** Stripe-Kundenportal öffnen (Zahlungsmethode, Rechnungen, Tarifwechsel, Kündigung) */
export async function openBillingPortal() {
  const p = await approvedProvider();
  if (!p.stripe_account_id) throw new Error("Noch keine Mitgliedschaft");
  const { createPortalSession } = await import("@/lib/stripe/billing");
  redirect(await createPortalSession(p.stripe_account_id));
}

/** Admin: Partnercode eines Betriebs setzen oder entfernen (leeres Feld = entfernen) */
export async function setPartnerCode(form: FormData) {
  const admin = await currentUser();
  if (!admin || admin.role !== "admin") throw new Error("Nicht berechtigt");
  const providerId = z.string().uuid().parse(form.get("providerId"));
  const raw = normalizePartnerCode(String(form.get("partner_code") ?? ""));
  const partner = raw ? partnerTerms(raw) : null;
  if (raw && !partner) redirect("/admin?fehler=partnercode");
  await withDb({ userId: admin.id, role: "admin" }, async (db) => {
    const before = (await db.query("select partner_code from provider_profiles where id = $1", [providerId])).rows[0];
    if (!before) throw new Error("Betrieb nicht gefunden");
    await db.query("update provider_profiles set partner_code = $2, partner_code_at = case when $2::text is null then null else now() end where id = $1", [providerId, partner?.code ?? null]);
    await audit(db, { actorId: admin.id, actorRole: "admin", action: "provider.partner_code", entity: "provider_profiles", entityId: providerId,
      before: { partnerCode: before.partner_code }, after: { partnerCode: partner?.code ?? null } });
  });
  redirect("/admin");
}

// ---------------------------------------------------------------- Mit Google anmelden
/** Startet die Anmeldung bei Google und leitet dorthin weiter. Rücksprung nur auf eigene Buchungspfade. */
export async function signInWithGoogle(form: FormData) {
  const next = String(form.get("weiter") ?? "");
  const callbackURL = /^\/(buchen|buchung|termin|anfrage)\b[^\s\\]*$/.test(next) && !next.startsWith("//") ? next : "/konto";
  const res = await auth.api.signInSocial({
    body: { provider: "google", callbackURL, newUserCallbackURL: callbackURL === "/konto" ? "/konto?willkommen=1" : callbackURL, errorCallbackURL: "/anmelden?fehler=google" },
    headers: await headers(),
  });
  if (!res?.url) redirect("/anmelden?fehler=google");
  redirect(res.url);
}
