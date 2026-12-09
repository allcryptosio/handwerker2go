import "server-only";
import type pg from "pg";
import { asSystem } from "@/lib/db";
import { sendMail } from "@/lib/mail";

const base = () => process.env.BETTER_AUTH_URL ?? "https://handwerker2go.com";

export type ChatRole = "customer" | "provider";

/** Link auf den Gesprächsverlauf, je nach Seite (Kunde: /nachrichten, Betrieb: Dashboard) */
export const threadPath = (id: string, role: ChatRole) => (role === "provider" ? `/dashboard/nachrichten/${id}` : `/nachrichten/${id}`);

/** Kundenname für den Betrieb: Vorname und erster Buchstabe des Nachnamens */
export function shortName(full: string | null | undefined) {
  const parts = (full ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "Kunde";
  return parts.length === 1 ? parts[0] : `${parts[0]} ${parts[parts.length - 1][0]}.`;
}

/** Ein Gesprächsverlauf je Kunde und Betrieb; Leistung und Ort werden auf die neueste Anfrage gesetzt */
export async function ensureConversation(
  db: pg.PoolClient,
  c: { customerId: string; providerId: string; templateId?: string | null; serviceName: string; postalCode?: string | null; city?: string | null },
): Promise<string> {
  const r = await db.query(
    `insert into conversations (customer_id, provider_id, template_id, service_name, postal_code, city)
     values ($1, $2, $3, $4, $5, $6)
     on conflict (customer_id, provider_id) do update set
       template_id = coalesce(excluded.template_id, conversations.template_id),
       service_name = excluded.service_name,
       postal_code = coalesce(excluded.postal_code, conversations.postal_code),
       city = coalesce(excluded.city, conversations.city)
     returning id`,
    [c.customerId, c.providerId, c.templateId ?? null, c.serviceName, c.postalCode ?? null, c.city ?? null],
  );
  return r.rows[0].id as string;
}

export async function insertMessage(
  db: pg.PoolClient,
  m: { conversationId: string; senderId: string | null; senderRole: ChatRole | "system"; body: string; masked?: boolean; offerId?: string | null; bookingId?: string | null },
): Promise<string> {
  const r = await db.query(
    `insert into messages (conversation_id, sender_id, sender_role, body, masked, offer_id, booking_id) values ($1, $2, $3, $4, $5, $6, $7) returning id`,
    [m.conversationId, m.senderId, m.senderRole, m.body, m.masked ?? false, m.offerId ?? null, m.bookingId ?? null],
  );
  const readCol = m.senderRole === "customer" ? ", customer_read_at = now()" : m.senderRole === "provider" ? ", provider_read_at = now()" : "";
  await db.query(`update conversations set last_message_at = now()${readCol} where id = $1`, [m.conversationId]);
  return r.rows[0].id as string;
}

/**
 * E-Mail an die Gegenseite, aber nicht bei jeder Nachricht: nur wenn seit der letzten Benachrichtigung gelesen wurde
 * oder sie älter als 12 Stunden ist. Die Mail enthält keine Kontaktdaten, nur einen Link in den Chat.
 */
export async function notifyMessage(conversationId: string, to: ChatRole, opts: { preview?: string; subject?: string; heading?: string; force?: boolean } = {}) {
  const c = await asSystem(async (db) => {
    const row = (await db.query(
      `select c.id, c.service_name, c.customer_read_at, c.provider_read_at, c.customer_notified_at, c.provider_notified_at,
              p.company_name, cu.name customer_name, cu.email customer_email, pu.email provider_email
         from conversations c join provider_profiles p on p.id = c.provider_id
         join "user" cu on cu.id = c.customer_id join "user" pu on pu.id = p.user_id where c.id = $1`,
      [conversationId],
    )).rows[0];
    if (!row) return null;
    const notified = row[`${to}_notified_at`] as Date | null;
    const read = row[`${to}_read_at`] as Date | null;
    const due = opts.force || !notified || (read && read > notified) || Date.now() - new Date(notified).getTime() > 12 * 3_600_000;
    if (!due) return null;
    await db.query(`update conversations set ${to}_notified_at = now() where id = $1`, [conversationId]);
    return row;
  });
  if (!c) return;
  const from = to === "customer" ? c.company_name : shortName(c.customer_name);
  const preview = opts.preview?.trim();
  await sendMail({
    to: to === "customer" ? c.customer_email : c.provider_email,
    template: `chat_message_${to}`,
    subject: opts.subject ?? `Neue Nachricht von ${from}: ${c.service_name}`,
    heading: opts.heading ?? "Du hast eine neue Nachricht",
    paragraphs: [
      `${from} hat dir auf handwerker2go geschrieben (${c.service_name}).`,
      ...(preview ? [`„${preview.length > 300 ? `${preview.slice(0, 300)} …` : preview}“`] : []),
      "Antworte bitte direkt im Chat. Kontaktdaten werden dort automatisch ausgeblendet, Angebot und Bezahlung laufen nur über handwerker2go.",
    ],
    button: { label: "Zum Chat", url: `${base()}${threadPath(c.id, to)}` },
  }).catch(console.error);
}

/** Systemhinweis zu einer Buchung im Chat von Kunde und Betrieb (legt den Chat bei Bedarf an) */
export async function postBookingEvent(bookingId: string, text: string) {
  try {
    await asSystem(async (db) => {
      const b = (await db.query(
        `select b.id, b.customer_id, b.provider_id, b.template_id, b.service_name, b.postal_code, b.city from bookings b where b.id = $1`,
        [bookingId],
      )).rows[0];
      if (!b?.customer_id) return;
      const conv = await ensureConversation(db, {
        customerId: b.customer_id, providerId: b.provider_id, templateId: b.template_id,
        serviceName: String(b.service_name).replace(/ \(Angebot ANG-[A-Z0-9]+\)$/, ""), postalCode: b.postal_code, city: b.city,
      });
      await insertMessage(db, { conversationId: conv, senderId: null, senderRole: "system", body: text, bookingId: b.id });
    });
  } catch (e) {
    console.error("postBookingEvent", e);
  }
}
