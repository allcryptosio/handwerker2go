import Link from "next/link";
import { ProviderCard, type ProviderCardData } from "@/components/category/provider-card";
import { cacheLife } from "next/cache";
import { asSystem } from "@/lib/db";

type Row = ProviderCardData;

/** Gelistete Betriebe einer Kategorie, 5 Minuten zwischengespeichert (Seite bleibt statisch) */
async function loadProviders(categorySlug: string): Promise<Row[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  return (await queryListed(categorySlug)).map(({ category, ...r }) => (void category, r));
}

/** Alle gelisteten Betriebe, gruppiert nach Kategorie (Startseite), 5 Minuten zwischengespeichert */
export async function loadListedByCategory(): Promise<{ total: number; byCategory: Record<string, Row[]> }> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  const rows = await queryListed(null);
  const byCategory: Record<string, Row[]> = {};
  for (const { category, ...r } of rows) (byCategory[category] ??= []).push(r);
  return { total: new Set(rows.map((r) => r.id)).size, byCategory };
}

async function queryListed(categorySlug: string | null): Promise<(Row & { category: string })[]> {
  return asSystem(async (db) =>
    (await db.query(
      `select c.slug category, p.id, p.company_name, p.logo_key,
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
        where ($1::text is null or c.slug = $1) and c.active and p.status = 'approved' and app.provider_listed(p.id) and p.tax_status is not null and p.anfahrtskosten_cents is not null
          and exists (select 1 from provider_services ps join service_templates t on t.id = ps.template_id where ps.provider_id = p.id and ps.active and t.category_id = c.id)
        order by c.sort, jobs desc, p.approved_at asc
        limit 500`,
      [categorySlug],
    )).rows.map((r) => ({ ...r, radius_km: r.radius_km === null ? null : String(r.radius_km), reviews: String(r.reviews), jobs: String(r.jobs), rating: r.rating === null ? null : String(r.rating) })) as (Row & { category: string })[],
  );
}

/** Freigeschaltete, gelistete Betriebe einer Kategorie */
export async function CategoryProviders({ categorySlug, cityName, citySlug }: { categorySlug: string; cityName: string; citySlug: string }) {
  const rows = await loadProviders(categorySlug);

  if (rows.length === 0) {
    return (
      <div className="rounded-panel card-chunky bg-mint p-5 sm:p-10">
        <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-brand-dark sm:text-2xl">Betriebe in {cityName}</h2>
        <p className="mt-3 max-w-[680px] text-[15px] leading-relaxed text-ink-soft">
          Wir schalten gerade die ersten geprüften Betriebe in {cityName} frei. Sobald Betriebe verfügbar sind, siehst du hier ihre
          Preise, freien Termine und Bewertungen aus echten Buchungen.
        </p>
        <Link href="/partner" className="mt-5 flex w-full items-center justify-center rounded-full bg-brand px-6 py-3.5 text-center font-bold text-white hover:bg-brand-dark sm:inline-flex sm:w-auto">
          Handwerker? Jetzt anmelden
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
        {rows.map((p) => <ProviderCard key={p.id} p={p} />)}
      </ul>
      <p className="text-[13px] text-muted">Preise und freie Termine siehst du nach Auswahl von Leistung, Ort und Wunschtermin. <Link href={`/${citySlug}`} className="underline">Alle Leistungen in {cityName}</Link></p>
    </section>
  );
}
