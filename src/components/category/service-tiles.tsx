import Link from "next/link";
import { Icon, type AnyIcon } from "@/components/ui/icon";

/** Kräftige Farbkacheln, reihum vergeben */
const tileColors = ["bg-[#f29bc0]", "bg-[#86e3b5]", "bg-[#f7cd63]", "bg-[#9fcdf3]", "bg-[#c4b5f5]"];

export type ServiceTile = { slug: string; name: string; mode: "festpreis" | "angebot"; durationMin?: number };

/** Leistungen einer Kategorie als große, klickbare Kacheln mit Farb-Icon */
export function ServiceTiles({ services, icon }: { services: ServiceTile[]; icon: AnyIcon }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {services.map((s, i) => {
        const fixed = s.mode === "festpreis";
        return (
          <li key={s.slug} id={s.slug} className="scroll-mt-6">
            <Link
              href={`/termin?leistung=${s.slug}`}
              className="group flex items-center gap-3.5 rounded-[22px] border-2 border-brand-dark bg-white p-3.5 pr-4 sm:gap-4 sm:p-4 sm:pr-5 shadow-[0_5px_0_var(--color-brand-dark)] transition-[transform,box-shadow] hover:translate-y-[2px] hover:shadow-[0_3px_0_var(--color-brand-dark)] active:translate-y-[5px] active:shadow-none"
            >
              <span aria-hidden className={`grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border-2 sm:h-14 sm:w-14 sm:rounded-2xl border-brand-dark text-brand-dark ${tileColors[i % tileColors.length]}`}>
                <Icon name={icon} size={24} strokeWidth={2} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-extrabold leading-tight text-brand-dark sm:text-[18px]">{s.name}</span>
                <span className="mt-1 flex items-center gap-1.5 text-[13.5px] text-ink-soft sm:text-[14px]">
                  <Icon name={fixed ? "preis" : "angebot"} size={15} strokeWidth={2} className="shrink-0 text-brand" />
                  <span className="truncate">{fixed ? `Festpreis, etwa ${Math.round((s.durationMin ?? 60) / 30) / 2} Std.` : <><span className="sm:hidden">Angebot nach Besichtigung</span><span className="hidden sm:inline">Kostenlose Besichtigung, dann Angebot</span></>}</span>
                </span>
              </span>
              <Icon name="chevron" size={22} strokeWidth={2.4} className="shrink-0 text-brand-dark transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
