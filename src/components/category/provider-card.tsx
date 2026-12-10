import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export type ProviderCardData = {
  id: string; company_name: string; logo_key: string | null; area: string | null; radius_km: string | null; cats: string[] | null;
  services: { slug: string; name: string; type: string }[] | null; verified: boolean; rating: string | null; reviews: string; jobs: string;
};

/** Betriebskarte für Kategorieseiten und Startseite (ohne Hooks, auch in Client-Komponenten nutzbar) */
export function ProviderCard({ p }: { p: ProviderCardData }) {
  const initials = p.company_name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const services = p.services ?? [];
  const first = services[0];
  const cta = !first ? null : first.type === "fixed"
    ? { href: `/termin?leistung=${first.slug}`, label: "Freien Termin finden" }
    : { href: `/anfrage/${p.id}?leistung=${first.slug}`, label: "Anfrage senden" };
  return (
            <li className="flex min-w-0 flex-col gap-4 overflow-hidden rounded-panel card-chunky bg-white p-4 sm:gap-5 sm:p-6">
              <div className="flex items-center gap-3.5 sm:items-start sm:gap-4">
                {p.logo_key ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/api/logo/${p.id}`} alt="" className="h-14 w-14 shrink-0 rounded-2xl border-2 border-brand-dark object-cover sm:h-16 sm:w-16" />
                ) : (
                  <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-brand-dark bg-[#d4f0df] text-lg font-extrabold text-brand-dark sm:h-16 sm:w-16 sm:text-xl">{initials}</span>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="text-[17px] font-extrabold leading-tight text-brand-dark sm:text-[19px]">{p.company_name}</h3>
                  <p className="mt-1 text-[13px] text-muted sm:text-[14px]">{(p.cats ?? []).join(", ")}</p>
                  <Badges p={p} className="mt-2 hidden sm:flex" />
                </div>
              </div>
              <Badges p={p} className="-mt-1 flex sm:hidden" />
              <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
                {services.map((s) => (
                  <li key={s.slug} className="shrink-0">
                    <Link href={s.type === "fixed" ? `/termin?leistung=${s.slug}` : `/anfrage/${p.id}?leistung=${s.slug}`} className="inline-flex items-center whitespace-nowrap rounded-full border-[1.5px] border-brand-dark/25 bg-white px-2.5 py-1.5 text-[12.5px] font-semibold text-ink hover:border-brand hover:text-brand sm:px-3 sm:text-[13px]">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col-reverse gap-2.5 border-t border-line pt-3.5 sm:gap-3 sm:pt-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-center text-[13px] text-muted sm:text-left">{Number(p.jobs)} {Number(p.jobs) === 1 ? "Auftrag" : "Aufträge"} über handwerker2go</span>
                {cta && (
                  <Link href={cta.href} className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-5 font-bold text-white transition-colors hover:bg-brand-dark sm:min-h-11">
                    {cta.label}
                  </Link>
                )}
              </div>
            </li>
  );
}

export function Badges({ p, className }: { p: ProviderCardData; className: string }) {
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
