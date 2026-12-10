import { loadListedByCategory } from "@/components/category/category-providers";
import { CategoryExplorer, type ExplorerCategory } from "@/components/home/category-explorer";
import { CategoryTabs } from "@/components/home/category-tabs";
import { PopularProjects } from "@/components/home/sections";

/** Ab so vielen gelisteten Betrieben zeigt die Startseite Kategorien als Reiter mit Betriebskarten statt Projektfotos */
export const HOME_PROVIDER_TABS_MIN = 5;

export async function HomeCategories({ categories, citySlug, cityName }: { categories: ExplorerCategory[]; citySlug: string; cityName: string }) {
  const { total, byCategory } = await loadListedByCategory();
  if (total < HOME_PROVIDER_TABS_MIN) return <HomeCategoriesFallback categories={categories} citySlug={citySlug} cityName={cityName} />;
  return <CategoryTabs categories={categories} byCategory={byCategory} citySlug={citySlug} cityName={cityName} />;
}

export function HomeCategoriesFallback({ categories, citySlug, cityName }: { categories: ExplorerCategory[]; citySlug: string; cityName: string }) {
  return (
    <>
      <CategoryExplorer categories={categories} citySlug={citySlug} />
      <PopularProjects citySlug={citySlug} cityName={cityName} />
    </>
  );
}
