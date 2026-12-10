import { Suspense } from "react";
import { HomeCategories, HomeCategoriesFallback } from "@/components/home/home-categories";
import { Hero } from "@/components/home/hero";
import { HowItWorks, ProviderCta, ReviewsIntro, TrustBanner } from "@/components/home/sections";
import { RatgeberTeaser, SeoText } from "@/components/home/seo-text";
import { categories, getCity } from "@/lib/catalog";
import { site } from "@/lib/site";

export default function HomePage() {
  const city = getCity(site.defaultCity)!;
  const cats = categories.map(({ slug, label, icon }) => ({ slug, label, icon }));
  return (
    <>
      <section className="bg-mint">
        <Hero cityName={city.name} />
        <Suspense fallback={<HomeCategoriesFallback categories={cats} citySlug={city.slug} cityName={city.name} />}>
          <HomeCategories categories={cats} citySlug={city.slug} cityName={city.name} />
        </Suspense>
      </section>
      <ReviewsIntro />
      <TrustBanner />
      <HowItWorks />
      <SeoText citySlug={city.slug} />
      <RatgeberTeaser />
      <ProviderCta />
    </>
  );
}
