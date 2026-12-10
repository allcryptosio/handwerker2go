"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ProviderCard, type ProviderCardData } from "@/components/category/provider-card";
import type { ExplorerCategory } from "@/components/home/category-explorer";
import { Icon } from "@/components/ui/icon";

/**
 * Startseite ab genug Betrieben: Kategorien als Reiter. Ein Klick zeigt darunter alle Betriebe der Kategorie,
 * ohne die Seite zu verlassen. Gewählte Kategorie steht als ?kategorie= in der Adresse (teilbar, ohne #).
 */
export function CategoryTabs({ categories, byCategory, citySlug, cityName }: {
  categories: ExplorerCategory[]; byCategory: Record<string, ProviderCardData[]>; citySlug: string; cityName: string;
}) {
  const first = categories.find((c) => (byCategory[c.slug]?.length ?? 0) > 0)?.slug ?? categories[0]?.slug;
  const [active, setActive] = useState(first);
  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get("kategorie");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Auswahl aus der Adresse erst im Browser bekannt (Seite ist statisch)
    if (k && categories.some((c) => c.slug === k)) setActive(k);
  }, [categories]);
  const choose = (slug: string) => {
    setActive(slug);
    const url = new URL(window.location.href);
    url.searchParams.set("kategorie", slug);
    window.history.replaceState(null, "", url.toString());
  };
  const cat = categories.find((c) => c.slug === active);
  const rows = byCategory[active] ?? [];

  return (
    <div className="mx-auto max-w-[1240px] px-4 pb-10 sm:px-7 sm:pb-16">
      <div role="tablist" aria-label="Leistungen" id="leistungen" className="grid grid-cols-4 gap-y-1 border-b border-line-strong sm:flex sm:flex-wrap sm:justify-center sm:gap-1.5">
        {categories.map((c) => {
          const on = c.slug === active;
          const n = byCategory[c.slug]?.length ?? 0;
          return (
            <button key={c.slug} type="button" role="tab" aria-selected={on} aria-controls="kategorie-betriebe" onClick={() => choose(c.slug)}
              className={`group relative flex min-w-0 flex-col items-center gap-1.5 px-1 pb-2.5 pt-2 text-[11.5px] font-semibold leading-tight transition-colors sm:min-w-[104px] sm:gap-2 sm:px-4 sm:pb-3.5 sm:pt-3.5 sm:text-sm ${on ? "text-ink" : "text-ink-soft hover:text-ink"}`}>
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand-dark shadow-[0_2px_0_var(--color-brand-dark)] transition-colors sm:h-12 sm:w-12 ${on ? "bg-brand text-white" : "bg-white text-ink group-hover:bg-mint"}`}>
                <Icon name={c.icon} size={19} />
              </span>
              <span>{c.label}{n > 0 && <span className="sr-only">, {n} {n === 1 ? "Betrieb" : "Betriebe"}</span>}</span>
              <span aria-hidden className={`absolute inset-x-3 -bottom-px h-[3px] rounded-full bg-brand transition-opacity sm:inset-x-6 ${on ? "opacity-100" : "opacity-0"}`} />
            </button>
          );
        })}
      </div>

      <div id="kategorie-betriebe" role="tabpanel" aria-label={cat?.label} className="pt-6 sm:pt-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-brand-dark sm:text-[28px]">
            {cat?.label} in {cityName}
            <span className="ml-2 align-middle text-[14px] font-semibold text-muted sm:text-[15px]">{rows.length} {rows.length === 1 ? "Betrieb" : "Betriebe"}</span>
          </h2>
          <Link href={`/${citySlug}/${active}`} className="inline-flex items-center gap-1.5 text-[14px] font-bold text-brand hover:underline sm:text-[15px]">
            Alle Leistungen und Preise <Icon name="pfeil" size={15} strokeWidth={2.2} />
          </Link>
        </div>
        {rows.length > 0 ? (
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
            {rows.map((p) => <ProviderCard key={p.id} p={p} />)}
          </ul>
        ) : (
          <div className="rounded-panel card-chunky bg-white p-7 sm:p-10">
            <p className="text-[17px] font-bold">Für {cat?.label} schalten wir gerade die ersten Betriebe in {cityName} frei.</p>
            <p className="mt-2 text-[15px] text-ink-soft">Schau bald wieder vorbei oder wähle eine andere Kategorie.</p>
            <Link href="/partner" className="mt-4 inline-block text-[15px] font-bold text-brand underline">Du bist Handwerker? Jetzt anmelden</Link>
          </div>
        )}
      </div>
    </div>
  );
}
