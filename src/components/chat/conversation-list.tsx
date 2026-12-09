import Link from "next/link";
import { currentUser } from "@/lib/auth";
import { shortName, type ChatRole } from "@/lib/chat/server";
import { withDb } from "@/lib/db";

const time = (d: Date) => new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Berlin" }).format(d);

/** Alle Chats des angemeldeten Kunden oder Betriebs, neueste zuerst, ungelesene markiert */
export async function ConversationList({ as }: { as: ChatRole }) {
  const u = await currentUser();
  if (!u) return null;
  const rows = await withDb({ userId: u.id, role: u.role }, async (db) =>
    (await db.query(
      `select c.id, c.service_name, c.postal_code, c.city, c.last_message_at, c.customer_read_at, c.provider_read_at, p.company_name, cu.name customer_name,
              (select m.body from messages m where m.conversation_id = c.id order by m.created_at desc limit 1) last_body,
              (select m.sender_role from messages m where m.conversation_id = c.id order by m.created_at desc limit 1) last_role,
              (select m.offer_id is not null from messages m where m.conversation_id = c.id order by m.created_at desc limit 1) last_offer
         from conversations c join provider_profiles p on p.id = c.provider_id join "user" cu on cu.id = c.customer_id
        where ${as === "provider" ? "p.user_id = $1" : "c.customer_id = $1"}
        order by c.last_message_at desc limit 100`,
      [u.id],
    )).rows,
  );
  if (rows.length === 0) {
    return (
      <p className="rounded-panel bg-mint p-6 text-[15px] text-ink-soft">
        {as === "provider" ? "Noch keine Nachrichten. Sobald ein Kunde dir eine Anfrage schickt, erscheint sie hier und du bekommst eine E-Mail." : "Noch keine Nachrichten. Bei Leistungen ohne Festpreis schickst du dem Betrieb eine Anfrage und bekommst hier dein Angebot."}
      </p>
    );
  }
  return (
    <ul className="flex flex-col divide-y divide-line rounded-panel border border-line">
      {rows.map((r) => {
        const read = (as === "provider" ? r.provider_read_at : r.customer_read_at) as Date | null;
        const unread = r.last_role !== as && r.last_role !== null && (!read || new Date(read) < new Date(r.last_message_at));
        const preview = r.last_offer ? "Angebot geschickt" : r.last_body || "Foto";
        return (
          <li key={r.id}>
            <Link href={as === "provider" ? `/dashboard/nachrichten/${r.id}` : `/nachrichten/${r.id}`} className="flex items-start gap-3 p-4 hover:bg-soft">
              <span aria-hidden className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${unread ? "bg-brand" : "bg-transparent"}`} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className={`truncate text-[16px] ${unread ? "font-extrabold" : "font-bold"}`}>{as === "provider" ? shortName(r.customer_name) : r.company_name}</span>
                  <span className="shrink-0 text-[12px] text-muted">{time(new Date(r.last_message_at))}</span>
                </span>
                <span className="block truncate text-[14px] text-muted">{r.service_name}{r.postal_code ? `, ${r.postal_code} ${r.city ?? ""}` : ""}</span>
                <span className={`block truncate text-[14px] ${unread ? "font-semibold text-ink" : "text-ink-soft"}`}>{preview}</span>
              </span>
              {unread && <span className="sr-only">ungelesen</span>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Zahl ungelesener Chats für Navigation */
export async function unreadCount(userId: string, as: ChatRole): Promise<number> {
  return withDb({ userId, role: as }, async (db) =>
    Number((await db.query(
      `select count(*) n from conversations c join provider_profiles p on p.id = c.provider_id
        where ${as === "provider" ? "p.user_id = $1" : "c.customer_id = $1"}
          and coalesce(c.${as}_read_at, 'epoch') < c.last_message_at
          and (select m.sender_role from messages m where m.conversation_id = c.id order by m.created_at desc limit 1) not in ('${as}')`,
      [userId],
    )).rows[0].n),
  );
}
