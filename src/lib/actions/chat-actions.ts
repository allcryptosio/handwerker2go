"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { currentUser } from "@/lib/auth";
import { resolvePlace, templateBySlug } from "@/lib/booking/search";
import { maskContactData } from "@/lib/chat/mask";
import { ensureConversation, insertMessage, notifyMessage, threadPath, type ChatRole } from "@/lib/chat/server";
import { asSystem, audit } from "@/lib/db";
import { detectImageType, storage } from "@/lib/storage";

export type ChatState = { ok?: boolean; error?: string; fieldErrors?: Record<string, string>; masked?: boolean; sent?: number };

const MAX_PHOTOS = 5;
const MAX_PHOTO_BYTES = 6 * 1024 * 1024;

async function readPhotos(form: FormData): Promise<{ photos: { buf: Buffer; ext: string; mime: string }[] } | { error: string }> {
  const files = form.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_PHOTOS) return { error: `Höchstens ${MAX_PHOTOS} Fotos auf einmal.` };
  const photos: { buf: Buffer; ext: string; mime: string }[] = [];
  for (const f of files) {
    if (f.size > MAX_PHOTO_BYTES) return { error: "Ein Foto ist größer als 6 MB." };
    const buf = Buffer.from(await f.arrayBuffer());
    const t = detectImageType(buf);
    if (!t) return { error: "Bitte nur Fotos als JPG, PNG oder WebP schicken." };
    photos.push({ buf, ...t });
  }
  return { photos };
}

async function storePhotos(messageId: string, conversationId: string, photos: { buf: Buffer; ext: string; mime: string }[]) {
  for (const ph of photos) {
    const key = await storage.put("chatfotos", ph.buf, ph.ext);
    await asSystem((db) => db.query("insert into message_attachments (message_id, conversation_id, storage_key, mime_type) values ($1, $2, $3, $4)", [messageId, conversationId, key, ph.mime]));
  }
}

const requestSchema = z.object({
  providerId: z.string().uuid(),
  leistung: z.string().regex(/^[a-z0-9-]{2,60}$/).optional().or(z.literal("")),
  postal_code: z.string().trim().regex(/^\d{5}$/, "Bitte eine fünfstellige PLZ eingeben"),
  beschreibung: z.string().trim().min(20, "Bitte beschreibe den Auftrag in ein paar Sätzen (mindestens 20 Zeichen).").max(4000, "Höchstens 4.000 Zeichen"),
  wunsch: z.string().trim().max(200).optional().or(z.literal("")),
});

/** Kunde stellt eine Anfrage an einen Betrieb: Chat anlegen, Beschreibung und Fotos als erste Nachricht */
export async function startRequest(_: ChatState, form: FormData): Promise<ChatState> {
  const u = await currentUser();
  if (!u) return { error: "Bitte melde dich an." };
  if (u.role !== "customer") return { error: "Anfragen können nur Kundenkonten stellen." };
  const p = requestSchema.safeParse(Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")));
  if (!p.success) {
    const fe: Record<string, string> = {};
    for (const i of p.error.issues) fe[String(i.path[0])] ??= i.message;
    return { fieldErrors: fe, error: "Bitte prüfe die markierten Felder." };
  }
  const d = p.data;
  const ph = await readPhotos(form);
  if ("error" in ph) return { fieldErrors: { photos: ph.error }, error: ph.error };
  const [tpl, place] = await Promise.all([d.leistung ? templateBySlug(d.leistung) : null, resolvePlace(d.postal_code)]);
  if (!place) return { fieldErrors: { postal_code: "Diese Postleitzahl kennen wir nicht." } };

  const res = await asSystem(async (db) => {
    const prov = (await db.query("select id, company_name from provider_profiles where id = $1 and status = 'approved'", [d.providerId])).rows[0];
    if (!prov) return null;
    const serviceName = tpl?.name ?? "Anfrage";
    const city = place.place.replace(/^Hamburg .*/, "Hamburg");
    const conv = await ensureConversation(db, { customerId: u.id, providerId: prov.id, templateId: tpl?.templateId ?? null, serviceName, postalCode: d.postal_code, city });
    await insertMessage(db, { conversationId: conv, senderId: null, senderRole: "system", body: `Neue Anfrage: ${serviceName}, ${d.postal_code} ${place.place}${d.wunsch ? `, Wunschtermin ${d.wunsch}` : ""}` });
    const m = maskContactData(d.beschreibung);
    const msg = await insertMessage(db, { conversationId: conv, senderId: u.id, senderRole: "customer", body: m.text, masked: m.masked });
    await audit(db, { actorId: u.id, actorRole: "customer", action: "chat.request", entity: "conversations", entityId: conv, after: { provider: prov.id, service: serviceName, masked: m.masked } });
    return { conv, msg, preview: m.text };
  });
  if (!res) return { error: "Diesen Betrieb gibt es nicht oder er nimmt gerade keine Anfragen an." };
  await storePhotos(res.msg, res.conv, ph.photos);
  await notifyMessage(res.conv, "provider", { preview: res.preview, subject: `Neue Anfrage: ${tpl?.name ?? "Auftrag"}`, heading: "Neue Anfrage über handwerker2go", force: true });
  redirect(`/nachrichten/${res.conv}`);
}

/** Rolle des angemeldeten Nutzers in diesem Chat oder null */
async function roleIn(conversationId: string, userId: string): Promise<ChatRole | null> {
  return asSystem(async (db) => {
    const r = (await db.query(
      `select c.customer_id, p.user_id from conversations c join provider_profiles p on p.id = c.provider_id where c.id = $1`,
      [conversationId],
    )).rows[0];
    if (!r) return null;
    return r.customer_id === userId ? "customer" : r.user_id === userId ? "provider" : null;
  });
}

export async function sendMessage(_: ChatState, form: FormData): Promise<ChatState> {
  const u = await currentUser();
  if (!u) return { error: "Bitte melde dich an." };
  const id = z.string().uuid().safeParse(form.get("conversationId"));
  if (!id.success) return { error: "Chat nicht gefunden." };
  const role = await roleIn(id.data, u.id);
  if (!role) return { error: "Chat nicht gefunden." };
  const body = String(form.get("body") ?? "").trim();
  if (body.length > 4000) return { error: "Höchstens 4.000 Zeichen pro Nachricht." };
  const ph = await readPhotos(form);
  if ("error" in ph) return { error: ph.error };
  if (!body && ph.photos.length === 0) return { error: "Bitte schreib eine Nachricht oder hänge ein Foto an." };
  const m = maskContactData(body);
  const msg = await asSystem(async (db) => {
    const mid = await insertMessage(db, { conversationId: id.data, senderId: u.id, senderRole: role, body: m.text, masked: m.masked });
    if (m.masked) await audit(db, { actorId: u.id, actorRole: role, action: "chat.masked", entity: "messages", entityId: mid });
    return mid;
  });
  await storePhotos(msg, id.data, ph.photos);
  await notifyMessage(id.data, role === "customer" ? "provider" : "customer", { preview: m.text || "(Foto)" });
  return { ok: true, masked: m.masked, sent: Date.now() };
}

/** Von einer Buchung in den Chat mit dem Betrieb bzw. dem Kunden */
export async function openChatForBooking(form: FormData) {
  const u = await currentUser();
  if (!u) redirect("/anmelden");
  const id = z.string().uuid().parse(form.get("bookingId"));
  const res = await asSystem(async (db) => {
    const b = (await db.query(
      `select b.customer_id, b.provider_id, b.template_id, b.service_name, b.postal_code, b.city, p.user_id from bookings b join provider_profiles p on p.id = b.provider_id where b.id = $1`,
      [id],
    )).rows[0];
    if (!b?.customer_id || (b.customer_id !== u.id && b.user_id !== u.id)) return null;
    const conv = await ensureConversation(db, {
      customerId: b.customer_id, providerId: b.provider_id, templateId: b.template_id,
      serviceName: String(b.service_name).replace(/ \(Angebot ANG-[A-Z0-9]+\)$/, ""), postalCode: b.postal_code, city: b.city,
    });
    return { conv, role: (b.customer_id === u.id ? "customer" : "provider") as ChatRole };
  });
  if (!res) redirect("/");
  redirect(threadPath(res.conv, res.role));
}
