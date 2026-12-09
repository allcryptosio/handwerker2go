import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AffiliatePayoutForm } from "@/components/forms/affiliate-forms";
import { SignOutButton } from "@/components/layout/sign-out-button";
import { CopyField } from "@/components/partner/copy-field";
import { Container } from "@/components/ui/container";
import { affiliateRateBps, affiliateStatement, affiliateTerms } from "@/lib/affiliate";
import { currentUser } from "@/lib/auth";
import { withDb } from "@/lib/db";
import { formatCents, formatPercent } from "@/lib/pricing";

export const metadata: Metadata = { title: "Partnerbereich Empfehlungsprogramm", robots: { index: false } };

const label = "text-xs font-semibold uppercase tracking-[0.06em] text-muted";
const monthName = (m: string) => new Intl.DateTimeFormat("de-DE", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${m}-15T00:00:00Z`));
const date = (d: Date) => new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeZone: "Europe/Berlin" }).format(d);
const providerStatus: Record<string, string> = { pending: "In Prüfung", approved: "Freigeschaltet", rejected: "Abgelehnt", suspended: "Gesperrt" };

async function Dashboard() {
  const u = await currentUser();
  if (!u) redirect("/anmelden?weiter=/empfehlen/dashboard");
  if (u.role !== "affiliate") redirect(u.role === "admin" ? "/admin" : u.role === "provider" ? "/dashboard" : "/empfehlen");
  const data = await withDb({ userId: u.id, role: "affiliate" }, async (db) => {
    const a = (await db.query("select * from affiliates where user_id = $1", [u.id])).rows[0];
    if (!a) return null;
    // Vermittelte Betriebe liest das System (Betriebsprofile sind für Partner per RLS nicht sichtbar), nur eigene Zuordnungen
    return { a };
  });
  if (!data) redirect("/empfehlen");
  const { a } = data;
  const { providers, statement, payouts } = await withDb({ role: "system" }, async (db) => ({
    providers: (await db.query(
      `select p.company_name, p.status, p.affiliate_at,
              (select min(coalesce(b.confirmed_at, b.created_at)) from bookings b where b.provider_id = p.id and b.status in ('confirmed', 'completed')) first_paid
         from provider_profiles p where p.affiliate_id = $1 order by p.affiliate_at desc nulls last`,
      [a.id],
    )).rows as { company_name: string; status: string; affiliate_at: Date | null; first_paid: Date | null }[],
    statement: await affiliateStatement(db, a.id),
    payouts: (await db.query("select amount_cents, reference, paid_at from affiliate_payouts where affiliate_id = $1 order by paid_at desc", [a.id])).rows,
  }));
  const base = process.env.BETTER_AUTH_URL ?? "https://handwerker2go.com";
  const link = `${base}/r/${a.code}`;
  const current = statement.months.find((m) => !m.closed);
  const currentRate = affiliateRateBps(current?.volumeCents ?? 0);
  const payoutMissing = !a.iban || !a.tax_status;

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-[clamp(32px,4vw,44px)] font-extrabold tracking-[-0.03em] text-brand-dark">Hallo {a.name}</h1>
        <p className="text-[17px] text-ink-soft">Dein Partnerbereich im Empfehlungsprogramm.</p>
      </div>
      {a.status === "blocked" && (
        <p className="rounded-panel border-[1.5px] border-[#b42318] bg-[#fef3f2] p-5 text-[15px] text-[#7a271a]">
          Dein Partnerkonto ist gesperrt. Neue Empfehlungen werden nicht zugeordnet. Bei Fragen schreib uns an info@handwerker2go.com.
        </p>
      )}

      <section className="grid gap-5 rounded-panel bg-brand-dark p-7 text-white md:grid-cols-[1.6fr_1fr]">
        <CopyField label="Dein Empfehlungslink" value={link} />
        <CopyField label="Dein Code" value={a.code} />
        <p className="text-[14px] text-[#cfe3d7] md:col-span-2">
          Betriebe registrieren sich über den Link oder geben den Code im Feld „Partner- oder Empfehlungscode“ ein. Danach sind sie
          dir dauerhaft zugeordnet.
        </p>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ["Klicks auf deinen Link", String(a.clicks)],
          ["Vermittelte Betriebe", String(providers.length)],
          [`Stufe ${monthName(new Date().toISOString().slice(0, 7))}`, formatPercent(currentRate)],
          ["Auszahlbares Guthaben", formatCents(Math.max(statement.balanceCents, 0))],
        ].map(([k, v]) => (
          <div key={k} className="rounded-panel border border-line p-5">
            <div className={label}>{k}</div>
            <div className="mt-1 text-[26px] font-extrabold tracking-[-0.02em]">{v}</div>
          </div>
        ))}
      </section>
      {statement.openCents > 0 && (
        <p className="-mt-2 text-[14px] text-muted">Vorläufig im laufenden Monat: {formatCents(statement.openCents)}. Wird nach Monatsende abgerechnet.</p>
      )}
      {payoutMissing && (
        <p className="rounded-panel border-[1.5px] border-brand bg-mint p-5 text-[15px] text-brand-dark">
          Trag unten deine Auszahlungsdaten ein, damit wir dein Guthaben ab {formatCents(affiliateTerms.minPayoutCents)} überweisen können.
        </p>
      )}

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Abrechnung nach Monaten</h2>
        {statement.months.length === 0 ? (
          <p className="rounded-panel bg-soft p-6 text-[15px] text-ink-soft">Noch keine vergütungsfähigen Aufträge. Sobald deine Betriebe Aufträge abschließen, siehst du sie hier.</p>
        ) : (
          <div className="overflow-x-auto rounded-panel border border-line">
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-line text-xs font-semibold uppercase tracking-[0.06em] text-muted">
                  <th className="px-5 py-3">Monat</th><th className="px-5 py-3 text-right">Aufträge</th><th className="px-5 py-3 text-right">Volumen</th>
                  <th className="px-5 py-3 text-right">Stufe</th><th className="px-5 py-3 text-right">Dein Verdienst</th>
                </tr>
              </thead>
              <tbody>
                {statement.months.map((m) => (
                  <tr key={m.month} className="border-b border-line last:border-0">
                    <td className="px-5 py-3 font-semibold">{monthName(m.month)}{!m.closed && <span className="ml-2 text-[12px] font-normal text-muted">läuft</span>}</td>
                    <td className="px-5 py-3 text-right tabular-nums">{m.bookings}</td>
                    <td className="px-5 py-3 text-right tabular-nums">{formatCents(m.volumeCents)}</td>
                    <td className="px-5 py-3 text-right tabular-nums">{formatPercent(m.rateBps)}</td>
                    <td className="px-5 py-3 text-right font-bold tabular-nums">{formatCents(m.earningCents)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="text-[13px] text-muted">
          Stufen: {affiliateTerms.tiers.map((t, i, all) => `${formatPercent(t.rateBps)} ${i === 0 ? `unter ${formatCents(all[1].fromCents)}` : `ab ${formatCents(t.fromCents)}`}`).join(", ")} Monatsvolumen.
          Bisher ausgezahlt: {formatCents(statement.paidCents)}.
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Deine Betriebe</h2>
        {providers.length === 0 ? (
          <p className="rounded-panel bg-soft p-6 text-[15px] text-ink-soft">Noch keine Betriebe. Teile deinen Link mit Handwerksbetrieben aus deinem Netzwerk.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {providers.map((p, i) => {
              const until = p.first_paid ? new Date(new Date(p.first_paid).setMonth(new Date(p.first_paid).getMonth() + affiliateTerms.months)) : null;
              return (
                <li key={i} className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-line px-5 py-4">
                  <span className="font-bold">{p.company_name}</span>
                  <span className="flex flex-wrap items-center gap-3 text-[14px] text-ink-soft">
                    <span className="rounded-full bg-soft px-2.5 py-1 text-[12px] font-bold">{providerStatus[p.status] ?? p.status}</span>
                    {until ? `Vergütung bis ${date(until)}` : "Noch kein bezahlter Auftrag"}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {payouts.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold">Auszahlungen</h2>
          <ul className="flex flex-col gap-2">
            {payouts.map((p, i) => (
              <li key={i} className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-line px-5 py-3 text-[15px]">
                <span>{date(new Date(p.paid_at))}{p.reference ? `, ${p.reference}` : ""}</span>
                <span className="font-bold tabular-nums">{formatCents(p.amount_cents)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-4 rounded-panel border border-line p-6">
        <h2 className="text-xl font-bold">Auszahlungsdaten</h2>
        <AffiliatePayoutForm initial={{ payout_name: a.payout_name, iban: a.iban, street: a.street, postal_code: a.postal_code, city: a.city, tax_status: a.tax_status, vat_id: a.vat_id }} />
        <p className="text-[13px] text-muted">
          Die Vergütung ist für dich steuerpflichtig. Es gelten die <Link href="/empfehlen/bedingungen" className="underline">Bedingungen des Empfehlungsprogramms</Link>.
        </p>
      </section>
      <SignOutButton />
    </>
  );
}

export default function Page() {
  return (
    <Container className="flex max-w-[960px] flex-col gap-8 py-16">
      <Suspense fallback={<p>Lädt …</p>}>
        <Dashboard />
      </Suspense>
    </Container>
  );
}
