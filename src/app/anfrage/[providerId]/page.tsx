import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProviderReviews } from "@/components/booking/provider-reviews";
import { RequestForm } from "@/components/chat/request-form";
import { Container } from "@/components/ui/container";
import { currentUser } from "@/lib/auth";
import { resolvePlace, templateBySlug } from "@/lib/booking/search";
import { asSystem } from "@/lib/db";

export const metadata: Metadata = { title: "Anfrage senden", robots: { index: false } };

async function Request({ params, searchParams }: PageProps<"/anfrage/[providerId]">) {
  const { providerId } = await params;
  const sp = (await searchParams) as Record<string, string | undefined>;
  if (!/^[0-9a-f-]{36}$/.test(providerId)) notFound();
  const leistung = /^[a-z0-9-]{2,60}$/.test(sp.leistung ?? "") ? sp.leistung! : "";
  const [prov, tpl, place] = await Promise.all([
    asSystem(async (db) => (await db.query(
      `select p.id, p.company_name, p.logo_key, p.description,
              (select array_agg(c.label order by c.sort) from provider_categories pc join service_categories c on c.id = pc.category_id where pc.provider_id = p.id) cats
         from provider_profiles p where p.id = $1 and p.status = 'approved'`,
      [providerId],
    )).rows[0]),
    leistung ? templateBySlug(leistung) : null,
    sp.ort ? resolvePlace(sp.ort) : null,
  ]);
  if (!prov) notFound();
  const u = await currentUser();
  const self = `/anfrage/${providerId}?${new URLSearchParams(Object.entries({ leistung, ort: sp.ort ?? "", wunsch: sp.wunsch ?? "" }).filter(([, v]) => v))}`;
  const initials = String(prov.company_name).split(/\s+/).map((w: string) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="order-2 flex flex-col gap-6 lg:order-1">
        <div>
          <div className="text-[13px] font-semibold text-muted">Anfrage{tpl ? `: ${tpl.name}` : ""}</div>
          <h1 className="text-[clamp(28px,3.4vw,40px)] font-extrabold tracking-[-0.03em] text-brand-dark">Beschreib deinen Auftrag</h1>
        </div>
        {!u ? (
          <div className="flex flex-col gap-4 rounded-panel border border-line p-6">
            <p className="text-[16px]">Um eine Anfrage zu senden, melde dich an oder lege kostenlos ein Kundenkonto an. Deine Auswahl bleibt erhalten.</p>
            <div className="flex flex-wrap gap-3">
              <Link href={`/anmelden?weiter=${encodeURIComponent(self)}`} className="rounded-full bg-brand px-5 py-3 font-bold text-white">Anmelden</Link>
              <Link href="/registrieren" className="rounded-full border-[1.5px] border-brand px-5 py-3 font-bold text-brand">Konto anlegen</Link>
            </div>
          </div>
        ) : u.role !== "customer" ? (
          <p className="rounded-panel border border-line p-6">Du bist als Betrieb oder Admin angemeldet. Anfragen können nur Kundenkonten senden.</p>
        ) : (
          <RequestForm providerId={prov.id} leistung={tpl?.slug ?? ""} postalCode={place?.postalCode ?? ""} wunsch={sp.wunsch ?? ""} />
        )}
        <ProviderReviews providerId={prov.id} />
      </div>

      <aside className="order-1 lg:order-2">
        <div className="sticky top-6 flex flex-col gap-4 rounded-panel border border-line bg-white p-6 shadow-[0_10px_30px_rgba(11,46,31,0.06)]">
          <div className="flex items-center gap-3">
            {prov.logo_key ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/api/logo/${prov.id}`} alt="" className="h-14 w-14 rounded-2xl border border-line object-cover" />
            ) : (
              <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-lg font-extrabold text-brand-dark">{initials}</span>
            )}
            <div className="min-w-0">
              <div className="truncate text-lg font-extrabold">{prov.company_name}</div>
              <div className="truncate text-[14px] text-muted">{(prov.cats ?? []).join(", ")}</div>
            </div>
          </div>
          <ol className="flex flex-col gap-3 border-t border-line pt-4 text-[15px]">
            {[
              ["Anfrage senden", "Beschreibung und Fotos, kostenlos und unverbindlich."],
              ["Im Chat klären", "Rückfragen beantwortest du direkt hier."],
              ["Angebot annehmen", "Mit der Bezahlung über handwerker2go steht der Auftrag."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-dark text-[12px] font-bold text-white">{i + 1}</span>
                <span><span className="block font-bold">{t}</span><span className="text-[14px] text-ink-soft">{d}</span></span>
              </li>
            ))}
          </ol>
          {tpl && <Link href={`/termin?${new URLSearchParams({ leistung: tpl.slug, ...(sp.ort ? { ort: sp.ort } : {}) })}`} className="text-[14px] font-semibold text-brand underline">Anderen Betrieb wählen</Link>}
        </div>
      </aside>
    </div>
  );
}

export default function Page(props: PageProps<"/anfrage/[providerId]">) {
  return (
    <Container className="py-10 sm:py-14">
      <Suspense fallback={<div className="h-[400px] animate-pulse rounded-panel bg-soft" />}>
        <Request {...props} />
      </Suspense>
    </Container>
  );
}
