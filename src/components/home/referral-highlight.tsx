import Link from "next/link";
import { affiliateTerms } from "@/lib/affiliate-terms";

const maxShare = `${affiliateTerms.tiers[affiliateTerms.tiers.length - 1].rateBps / 100} %`;
const figures = [
  ["bis zu", maxShare, "Provision"],
  ["Laufzeit", `${affiliateTerms.months}`, "Monate je Betrieb"],
  ["Kosten", "0 €", "für dich"],
];

/** Hinweis auf das Empfehlungsprogramm als dunkle Karte (Startseite und Seite für Betriebe) */
export function ReferralCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-panel card-chunky bg-brand-dark p-7 text-white sm:p-9">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand/40 blur-3xl" />
      <div className="relative flex flex-col gap-3">
        <span className="self-start rounded-full bg-white/10 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-brand-light">Empfehlungsprogramm</span>
        <h2 className="text-[clamp(24px,2.6vw,32px)] font-extrabold leading-tight tracking-[-0.02em]">{title}</h2>
        <p className="max-w-[520px] text-[16px] leading-relaxed text-[#cfe3d7]">{text}</p>
      </div>
      <dl className="relative grid grid-cols-3 gap-3 border-y border-white/15 py-5">
        {figures.map(([k, v, s]) => (
          <div key={k} className="flex flex-col">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-brand-light">{k}</dt>
            <dd className="mt-1 text-[clamp(20px,2.2vw,28px)] font-extrabold tracking-[-0.02em]">{v}</dd>
            <dd className="text-[13px] text-[#cfe3d7]">{s}</dd>
          </div>
        ))}
      </dl>
      <div className="relative flex flex-wrap items-center gap-3">
        <Link href="/empfehlen/registrieren" className="rounded-full bg-white px-6 py-3 font-bold text-brand-dark transition-colors hover:bg-mint">
          Kostenlos Partner werden
        </Link>
        <Link href="/empfehlen" className="rounded-full px-4 py-3 font-semibold text-white/85 transition-colors hover:text-white">
          So funktioniert’s
        </Link>
      </div>
    </div>
  );
}

/** Breite Variante als Band, z. B. auf der Seite für Betriebe */
export function ReferralBand({ title, text }: { title: string; text: string }) {
  return (
    <div className="relative grid items-center gap-10 overflow-hidden rounded-panel card-chunky bg-brand-dark p-7 text-white sm:p-10 lg:grid-cols-[1.25fr_1fr]">
      <div aria-hidden className="pointer-events-none absolute -left-24 -bottom-32 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
      <div className="relative flex flex-col gap-4">
        <span className="self-start rounded-full bg-white/10 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-brand-light">Empfehlungsprogramm</span>
        <h2 className="text-[clamp(28px,3.2vw,40px)] font-extrabold leading-[1.08] tracking-[-0.03em]">{title}</h2>
        <p className="max-w-[560px] text-[17px] leading-relaxed text-[#cfe3d7]">{text}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Link href="/empfehlen/registrieren" className="rounded-full bg-white px-6 py-3 font-bold text-brand-dark transition-colors hover:bg-mint">
            Kostenlos Partner werden
          </Link>
          <Link href="/empfehlen" className="rounded-full px-4 py-3 font-semibold text-white/85 transition-colors hover:text-white">
            So funktioniert’s
          </Link>
        </div>
      </div>
      <dl className="relative grid grid-cols-1 gap-3">
        {figures.map(([k, v, s]) => (
          <div key={k} className="flex items-baseline gap-4 rounded-card bg-white/[0.06] px-5 py-4 sm:px-6">
            <dt className="w-20 shrink-0 text-[11px] font-semibold uppercase tracking-[0.06em] text-brand-light sm:w-24">{k}</dt>
            <dd className="text-[clamp(22px,2.4vw,30px)] font-extrabold tracking-[-0.02em]">{v}</dd>
            <dd className="ml-auto text-right text-[13px] text-[#cfe3d7]">{s}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
