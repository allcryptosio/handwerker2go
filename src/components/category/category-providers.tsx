import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cacheLife } from "next/cache";
import { asSystem } from "@/lib/db";

type Row = {
  id: string; company_name: string; logo_key: string | null; area: string | null; radius_km: string | null; cats: string[] | null;
  services: { slug: string; name: string; type: string }[] | null; verified: boolean; rating: string | null; reviews: string; jobs: string;
};

/** Gelistete Betriebe einer Kategorie, 5 Minuten zwischengespeichert (Seite bleibt statisch) */
async function loadProviders(categorySlug: string): Promise<Row[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  return asSystem(async (db) =>
    (await db.query(
      `select p.id, p.company_name, p.logo_key,
              (select label from service_areas a where a.provider_id = p.id order by a.created_at limit 1) area,
              (select radius_km from service_areas a where a.provider_id = p.id order by a.created_at limit 1) radius_km,
              (select array_agg(c2.label order by c2.sort) from provider_categories pc2 join service_categories c2 on c2.id = pc2.category_id where pc2.provider_id = p.id) cats,
              (select json_agg(json_build_object('slug', t.slug, 'name', t.name, 'type', ps.price_type) order by t.sort)
                 from provider_services ps join service_templates t on t.id = ps.template_id
                where ps.provider_id = p.id and ps.active and t.category_id = c.id) services,
              (select round(avg(rating)::numeric, 1) from reviews r where r.provider_id = p.id and r.visible) rating,
              (select count(*) from reviews r where r.provider_id = p.id and r.visible) reviews,
              (select count(*) from bookings b where b.provider_id = p.id and b.status = 'completed') jobs,
              (exists (select 1 from provider_documents d where d.provider_id = p.id and d.kind = 'gewerbeanmeldung')
                and exists (select 1 from provider_documents d where d.provider_id = p.id and d.kind = 'versicherung')) verified
         from service_categories c
         join provider_categories pc on pc.category_id = c.id
         join provider_profiles p on p.id = pc.provider_id
        where c.slug = $1 and p.status = 'approved' and app.provider_listed(p.id) and p.tax_status is not null and p.anfahrtskosten_cents is not null
          and exists (select 1 from provider_services ps join service_templates t on t.id = ps.template_id where ps.provider_id = p.id and ps.active and t.category_id = c.id)
        order by jobs desc, p.approved_at asc
        limit 24`,
      [categorySlug],
    )).rows.map((r) => ({ ...r, radius_km: r.radius_km === null ? null : String(r.radius_km), reviews: String(r.reviews), jobs: String(r.jobs), rating: r.rating === null ? null : String(r.rating) })) as Row[],
  );
}

/** Freigeschaltete, gelistete Betriebe einer Kategorie */
export async function CategoryProviders({ categorySlug, cityName, citySlug }: { categorySlug: string; cityName: string; citySlug: string }) {
  const rows = await loadProviders(categorySlug);

  if (rows.length === 0) {
    return (
      <div className="rounded-panel bg-soft p-7 sm:p-10">
        <h2 className="text-2xl font-extrabold tracking-[-0.02em]">Betriebe in {cityName}</h2>
        <p className="mt-3 max-w-[680px] text-[15px] leading-relaxed text-ink-soft">
          Wir schalten gerade die ersten geprüften Betriebe in {cityName} frei. Sobald Betriebe verfügbar sind, siehst du hier ihre
          Preise, freien Termine und Bewertungen aus echten Buchungen.
        </p>
        <Link href="/partner" className="mt-5 inline-block rounded-full bg-brand px-6 py-3.5 font-bold text-white hover:bg-brand-dark">
          Du bist Handwerker in {cityName}? Jetzt anmelden
        </Link>
      </div>
    );
  }

  return (
    <section aria-labelledby="betriebe-titel" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="betriebe-titel" className="text-[28px] font-extrabold tracking-[-0.02em] text-brand-dark">Betriebe in {cityName}</h2>
        <Link href="/ranking" className="text-[14px] text-muted underline hover:text-brand">So sortieren wir</Link>
      </div>
      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {rows.map((p) => {
          const initials = p.company_name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
          const services = p.services ?? [];
          return (
            <li key={p.id} className="flex min-w-0 flex-col gap-4 overflow-hidden rounded-panel border border-line bg-white p-5 shadow-[0_1px_2px_rgba(11,46,31,0.04)] sm:gap-5 sm:p-6">
              <div className="flex items-center gap-3.5 sm:items-start sm:gap-4">
                {p.logo_key ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/api/logo/${p.id}`} alt="" className="h-14 w-14 shrink-0 rounded-2xl border border-line object-cover sm:h-16 sm:w-16" />
                ) : (
                  <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-mint text-lg font-extrabold text-brand-dark sm:h-16 sm:w-16 sm:text-xl">{initials}</span>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="text-[17px] font-extrabold leading-tight text-brand-dark sm:text-[19px]">{p.company_name}</h3>
                  <p className="mt-1 text-[13px] text-muted sm:text-[14px]">{(p.cats ?? []).join(", ")}</p>
                  <Badges p={p} className="mt-2 hidden sm:flex" />
                </div>
              </div>
              <Badges p={p} className="-mt-1 flex sm:hidden" />
              <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
                {services.map((s) => (
                  <li key={s.slug} className="shrink-0">
                    <Link href={`/termin?leistung=${s.slug}`} className="inline-flex items-center whitespace-nowrap rounded-full border border-line-strong px-2.5 py-1.5 text-[12.5px] font-semibold text-ink hover:border-brand hover:text-brand sm:px-3 sm:text-[13px]">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col-reverse gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-center text-[13px] text-muted sm:text-left">{Number(p.jobs)} {Number(p.jobs) === 1 ? "Auftrag" : "Aufträge"} über handwerker2go</span>
                {services[0] && (
                  <Link href={`/termin?leistung=${services[0].slug}`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-5 font-bold text-white transition-colors hover:bg-brand-dark sm:min-h-11">
                    Freien Termin finden
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="text-[13px] text-muted">Preise und freie Termine siehst du nach Auswahl von Leistung, Ort und Wunschtermin. <Link href={`/${citySlug}`} className="underline">Alle Leistungen in {cityName}</Link></p>
    </section>
  );
}

function Badges({ p, className }: { p: Row; className: string }) {
  return (
    <p className={`flex-wrap items-center gap-2 text-[12.5px] sm:text-[13px] ${className}`}>
      {p.rating !== null ? (
        <span className="font-semibold"><span className="text-star">★</span> {Number(p.rating).toLocaleString("de-DE")} <span className="font-normal text-muted">({p.reviews})</span></span>
      ) : (
        <span className="rounded-full bg-mint px-2.5 py-0.5 font-bold text-brand-dark">Neu</span>
      )}
      {p.verified && (
        <span className="inline-flex items-center gap-1 rounded-full bg-soft px-2.5 py-0.5 font-semibold text-ink-soft">
          <Icon name="schild" size={14} strokeWidth={2} className="text-brand" /> Nachweise geprüft
        </span>
      )}
      {p.area && (
        <span className="inline-flex items-center gap-1 rounded-full bg-soft px-2.5 py-0.5 font-semibold text-ink-soft">
          <Icon name="standort" size={14} strokeWidth={2} className="text-brand" /> {p.area}{p.radius_km ? <span className="hidden sm:inline">, {Number(p.radius_km)} km</span> : null}
        </span>
      )}
    </p>
  );
}
