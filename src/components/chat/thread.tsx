import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AutoRefresh } from "@/components/dashboard/auto-refresh";
import { CreateOfferForm } from "@/components/booking/offer-forms";
import { Composer } from "@/components/chat/composer";
import { currentUser } from "@/lib/auth";
import { taxNote } from "@/lib/booking/price-label";
import { shortName, type ChatRole } from "@/lib/chat/server";
import { asSystem, withDb } from "@/lib/db";
import { OFFER_ONLINE_HINT } from "@/lib/legal/offer-hint";

const time = (d: Date) => new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Berlin" }).format(d);
const when = (d: Date) => new Intl.DateTimeFormat("de-DE", { weekday: "short", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Berlin" }).format(d);

interface Msg { id: string; sender_role: "customer" | "provider" | "system"; body: string; masked: boolean; created_at: Date; offer_id: string | null; booking_id: string | null }
interface Offer { id: string; number: string; service_name: string | null; price_cents: number; provider_tax_status: string | null; status: string; valid_until: Date; planned_start: Date; accepted_booking_id: string | null }

/** Gesprächsverlauf für Kunde (/nachrichten/[id]) und Betrieb (/dashboard/nachrichten/[id]) */
export async function ChatThread({ id, as }: { id: string; as: ChatRole }) {
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const u = await currentUser();
  const self = as === "provider" ? `/dashboard/nachrichten/${id}` : `/nachrichten/${id}`;
  if (!u) redirect(`/anmelden?weiter=${encodeURIComponent(self)}`);
  const data = await withDb({ userId: u.id, role: u.role }, async (db) => {
    const c = (await db.query(
      `select c.*, p.company_name, p.user_id p_user, p.logo_key, p.id pid, cu.name customer_name
         from conversations c join provider_profiles p on p.id = c.provider_id join "user" cu on cu.id = c.customer_id where c.id = $1`,
      [id],
    )).rows[0];
    if (!c) return null;
    const msgs = (await db.query("select id, sender_role, body, masked, created_at, offer_id, booking_id from messages where conversation_id = $1 order by created_at", [id])).rows as Msg[];
    const atts = (await db.query("select id, message_id from message_attachments where conversation_id = $1 order by created_at", [id])).rows as { id: string; message_id: string }[];
    const offers = (await db.query(
      "select id, number, service_name, price_cents, provider_tax_status, status, valid_until, planned_start, accepted_booking_id from offers where conversation_id = $1",
      [id],
    )).rows as Offer[];
    return { c, msgs, atts, offers };
  });
  if (!data) notFound();
  const { c, msgs, atts, offers } = data;
  const role: ChatRole | null = c.customer_id === u.id ? "customer" : c.p_user === u.id ? "provider" : null;
  if (!role) notFound();
  if (role !== as) redirect(role === "provider" ? `/dashboard/nachrichten/${id}` : `/nachrichten/${id}`);
  await asSystem((db) => db.query(`update conversations set ${role}_read_at = now() where id = $1`, [id]));

  const other = role === "customer" ? c.company_name : shortName(c.customer_name);
  const offerById = new Map(offers.map((o) => [o.id, o]));
  const attsBy = new Map<string, string[]>();
  for (const a of atts) attsBy.set(a.message_id, [...(attsBy.get(a.message_id) ?? []), a.id]);
  const now = new Date();

  return (
    <div className="flex flex-col gap-5">
      <AutoRefresh seconds={8} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[13px] font-semibold text-muted">{c.service_name}{c.postal_code ? `, ${c.postal_code} ${c.city ?? ""}` : ""}</div>
          <h1 className="truncate text-[clamp(26px,3.2vw,36px)] font-extrabold tracking-[-0.03em] text-brand-dark">{other}</h1>
        </div>
        <Link href={role === "provider" ? "/dashboard/nachrichten" : "/nachrichten"} className="text-[15px] font-semibold text-brand underline">Alle Nachrichten</Link>
      </div>

      <ol className="flex flex-col gap-3 rounded-panel border border-line bg-soft/60 p-3 sm:p-5" aria-label="Nachrichtenverlauf">
        {msgs.length === 0 && <li className="p-4 text-center text-[15px] text-muted">Noch keine Nachrichten.</li>}
        {msgs.map((m) => {
          if (m.sender_role === "system") {
            return (
              <li key={m.id} className="mx-auto max-w-[90%] rounded-full bg-white px-4 py-1.5 text-center text-[13px] text-ink-soft">
                {m.body}{m.booking_id && <> <Link className="font-semibold text-brand underline" href={`/buchung/${m.booking_id}`}>Buchung ansehen</Link></>}
              </li>
            );
          }
          const mine = m.sender_role === role;
          const o = m.offer_id ? offerById.get(m.offer_id) : undefined;
          const photos = attsBy.get(m.id) ?? [];
          return (
            <li key={m.id} className={`flex flex-col gap-1 ${mine ? "items-end" : "items-start"}`}>
              {o ? (
                <OfferCard o={o} role={role} now={now} />
              ) : (
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed sm:max-w-[75%] ${mine ? "rounded-br-md bg-brand-dark text-white" : "rounded-bl-md border border-line bg-white text-ink"}`}>
                  {m.body && <p className="whitespace-pre-line break-words">{m.body}</p>}
                  {photos.length > 0 && (
                    <div className={`flex flex-wrap gap-2 ${m.body ? "mt-2" : ""}`}>
                      {photos.map((p) => (
                        <a key={p} href={`/api/chat/foto/${p}`} target="_blank" rel="noreferrer">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`/api/chat/foto/${p}`} alt="Foto im Chat" className="h-28 w-28 rounded-xl object-cover" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <span className="px-1 text-[12px] text-muted">
                {mine ? "Du" : m.sender_role === "provider" ? c.company_name : shortName(c.customer_name)}, {time(new Date(m.created_at))}
                {m.masked && ", Kontaktdaten ausgeblendet"}
              </span>
            </li>
          );
        })}
      </ol>

      <Composer conversationId={c.id} />

      {role === "provider" && (
        <details className="group rounded-panel border-[1.5px] border-brand bg-white p-5">
          <summary className="cursor-pointer list-none text-lg font-bold text-brand-dark">
            <span className="mr-2 inline-block transition-transform group-open:rotate-90">›</span>Angebot erstellen
          </summary>
          <div className="mt-4 flex flex-col gap-4">
            <p className="rounded-card border-[1.5px] border-[#e0a800] bg-[#fff8e1] p-4 text-[14px]">{OFFER_ONLINE_HINT}</p>
            <CreateOfferForm conversationId={c.id} defaultService={c.service_name === "Anfrage" ? "" : c.service_name} />
          </div>
        </details>
      )}
      {role === "customer" && (
        <p className="text-[13px] text-muted">
          Der Betrieb schickt dir hier ein Angebot. Mit der Annahme und Bezahlung über handwerker2go steht der Auftrag; erst dann bekommt der Betrieb deinen Namen und die Einsatzadresse.
          Deine Telefonnummer und E-Mail-Adresse bekommt er nicht.
        </p>
      )}
    </div>
  );
}

function OfferCard({ o, role, now }: { o: Offer; role: ChatRole; now: Date }) {
  const open = o.status === "sent" && new Date(o.valid_until) > now;
  const status = o.status === "accepted" ? "Angenommen und bezahlt" : open ? `Gültig bis ${when(new Date(o.valid_until))} Uhr` : o.status === "sent" ? "Abgelaufen" : o.status === "withdrawn" ? "Zurückgezogen" : "Abgelehnt";
  return (
    <div className="w-full max-w-[420px] rounded-2xl border-[1.5px] border-brand bg-white p-4 shadow-[0_6px_20px_rgba(11,46,31,0.08)]">
      <div className="flex items-center justify-between gap-3">
        <span className="shrink-0 whitespace-nowrap rounded-full bg-mint px-2.5 py-0.5 text-[12px] font-bold text-brand-dark">Angebot {o.number}</span>
        <span className={`text-right text-[12px] font-semibold ${o.status === "accepted" ? "text-brand" : "text-muted"}`}>{status}</span>
      </div>
      <div className="mt-2 text-[17px] font-bold">{o.service_name}</div>
      <div className="text-[14px] text-ink-soft">Termin {when(new Date(o.planned_start))} Uhr</div>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
        <span className="text-2xl font-extrabold tabular-nums">{new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(o.price_cents / 100)}</span>
        <span className="text-[13px] text-muted">Festpreis, {taxNote(o.provider_tax_status as never)}, Anfahrt inklusive</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {o.accepted_booking_id ? (
          <Link href={`/buchung/${o.accepted_booking_id}`} className="rounded-full bg-brand px-4 py-2 text-[14px] font-bold text-white">Zur Buchung</Link>
        ) : (
          <Link href={`/angebot/${o.id}`} className={`rounded-full px-4 py-2 text-[14px] font-bold ${role === "customer" && open ? "bg-brand text-white hover:bg-brand-dark" : "border-[1.5px] border-line-strong"}`}>
            {role === "customer" && open ? "Ansehen, annehmen und bezahlen" : "Angebot ansehen"}
          </Link>
        )}
      </div>
    </div>
  );
}
