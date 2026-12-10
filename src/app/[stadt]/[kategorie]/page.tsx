import type { Metadata } from "next";
import { ogFromPhoto, pageMeta } from "@/lib/seo";
import { FaqList } from "@/components/ui/faq";
import Link from "next/link";
import { notFound } from "next/navigation";
import { activeCities, categories, getCategory, getCity } from "@/lib/catalog";
import { photoSrc } from "@/lib/photos";
import { absoluteUrl, site } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { PhotoSlot } from "@/components/ui/photo-slot";
import { Suspense } from "react";
import { ServiceTiles } from "@/components/category/service-tiles";
import { CategoryProviders } from "@/components/category/category-providers";

/** Unbekannte Städte oder Kategorien sollen eine echte 404 liefern, nicht 200 mit Fallback. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return activeCities().flatMap((city) => categories.map((c) => ({ stadt: city.slug, kategorie: c.slug })));
}

async function load(params: PageProps<"/[stadt]/[kategorie]">["params"]) {
  const { stadt, kategorie } = await params;
  const city = getCity(stadt);
  const category = getCategory(kategorie);
  return city && category ? { city, category } : null;
}

export async function generateMetadata({ params }: PageProps<"/[stadt]/[kategorie]">): Promise<Metadata> {
  const data = await load(params);
  if (!data) return {};
  const { city, category } = data;
  const title = `${category.trade} ${city.name}: Festpreis & Termin`;
  const description = `${category.trade} in ${city.name} finden: ${category.services
    .slice(0, 3)
    .map((s) => s.name)
    .join(", ")} und mehr. Geprüfte Betriebe, freie Termine, sichere Zahlung.`;
  return pageMeta({
    title,
    socialTitle: `${category.trade} in ${city.name}: Festpreis und Termin online`,
    description,
    path: `/${city.slug}/${category.slug}`,
    image: ogFromPhoto(category.photoFile),
  });
}

export default async function CategoryCityPage({ params }: PageProps<"/[stadt]/[kategorie]">) {
  const data = await load(params);
  if (!data) notFound();
  const { city, category } = data;
  const others = categories.filter((c) => c.slug !== category.slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: category.trade,
    areaServed: { "@type": "City", name: city.name },
    provider: { "@type": "Organization", name: site.name, url: site.url },
    url: absoluteUrl(`/${city.slug}/${category.slug}`),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${category.trade} in ${city.name}`,
      itemListElement: category.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })),
    },
  };

  return (
    <>
      <section className="bg-mint">
        <Container className="flex flex-wrap items-center gap-10 py-14">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-4">
            <Breadcrumbs
              items={[
                { name: "Start", href: "/" },
                { name: city.name, href: `/${city.slug}` },
                { name: category.trade, href: `/${city.slug}/${category.slug}` },
              ]}
            />
            <h1 className="text-[clamp(34px,4.4vw,56px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-brand-dark">
              {category.trade} in {city.name}
            </h1>
            <p className="max-w-[620px] text-lg leading-relaxed text-ink-soft">{category.cityIntro.replaceAll("{stadt}", city.name)}</p>
          </div>
          <PhotoSlot tone={category.tone} hint={category.photoHint} src={photoSrc(category.photoFile)} priority className="aspect-[4/3] min-w-0 flex-[1_1_380px] rounded-panel" />
        </Container>
      </section>

      <Container className="py-16">
        <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-brand-dark">Leistungen</h2>
        <p className="mt-2 text-[15px] text-ink-soft">Wähle eine Leistung und finde freie Termine geprüfter Betriebe.</p>
        <div className="mt-6">
          <ServiceTiles services={category.services} icon={category.icon} />
        </div>

        <div className="mt-16">
          <Suspense fallback={<div className="h-48 animate-pulse rounded-panel bg-soft" />}>
            <CategoryProviders categorySlug={category.slug} cityName={city.name} citySlug={city.slug} />
          </Suspense>
        </div>

        {category.faq.length > 0 && (
          <section aria-labelledby="faq-titel" className="mt-16">
            <h2 id="faq-titel" className="text-[28px] font-extrabold tracking-[-0.02em] text-brand-dark">Häufige Fragen</h2>
            <FaqList items={category.faq} className="mt-6 max-w-[860px]" />
          </section>
        )}

        <nav aria-label={`Weitere Leistungen in ${city.name}`} className="mt-16">
          <h2 className="text-xl font-bold">Weitere Leistungen in {city.name}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
            {others.map((c) => (
              <li key={c.slug}>
                <Link href={`/${city.slug}/${c.slug}`} className="flex min-h-[46px] items-center justify-between gap-2 rounded-xl border-2 border-brand-dark bg-white px-3 text-[14px] font-semibold shadow-[0_2px_0_var(--color-brand-dark)] hover:text-brand sm:inline-flex sm:rounded-full sm:px-4 sm:py-2.5 sm:text-[15px]">
                  <span className="truncate">{c.trade}<span className="hidden sm:inline"> {city.name}</span></span>
                  <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 text-brand sm:hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3.5 10.5 8 6 12.5" /></svg>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
    </>
  );
}
