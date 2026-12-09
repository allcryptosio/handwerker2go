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
              className="group flex items-center gap-4 rounded-[22px] border-2 border-brand-dark bg-white p-4 pr-5 shadow-[0_5px_0_var(--color-brand-dark)] transition-[transform,box-shadow] hover:translate-y-[2px] hover:shadow-[0_3px_0_var(--color-brand-dark)] active:translate-y-[5px] active:shadow-none"
            >
              <span aria-hidden className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-brand-dark text-brand-dark ${tileColors[i % tileColors.length]}`}>
                <Icon name={icon} size={26} strokeWidth={2} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[18px] font-extrabold leading-tight text-brand-dark">{s.name}</span>
                <span className="mt-1 flex items-center gap-1.5 text-[14px] text-ink-soft">
                  <Icon name={fixed ? "preis" : "angebot"} size={15} strokeWidth={2} className="shrink-0 text-brand" />
                  {fixed ? `Festpreis, etwa ${Math.round((s.durationMin ?? 60) / 30) / 2} Std.` : "Kostenlose Besichtigung, dann Angebot"}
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
