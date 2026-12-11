import { Caveat } from "next/font/google";

// Handschrift für die Fragen (wird beim Build heruntergeladen und von unserem Server ausgeliefert)
const hand = Caveat({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

/**
 * FAQ im Stil eines alten Notizbuchs: vergilbtes Papier, blaue Linien, roter Randstrich, Lochung links.
 * Fragen in Handschrift, Antworten gut lesbar auf den Linien. Rechts ein + im grünen Kreis, das sich
 * beim Öffnen zum × dreht. Ohne JavaScript (details/summary).
 */
export function FaqList({ items, className = "" }: { items: { q: string; a: string }[]; className?: string }) {
  return (
    <div className={`notebook relative overflow-hidden rounded-[6px] border-2 border-[#6b5a3a] shadow-[0_5px_0_#6b5a3a] ${className}`}>
      <div aria-hidden className="notebook-holes" />
      <div className="relative pl-12 pr-3 sm:pl-[88px] sm:pr-6">
        {items.map((f) => (
          <details key={f.q} className="group border-b-2 border-dashed border-[#c9b88f]/70 last:border-b-0">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 marker:hidden [&::-webkit-details-marker]:hidden">
              <span className={`${hand.className} text-[24px] font-bold leading-[1.15] text-[#1f2a5a] sm:text-[27px]`}>{f.q}</span>
              <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-brand-dark bg-mint text-brand-dark shadow-[0_2px_0_var(--color-brand-dark)] transition-colors duration-200 group-open:bg-brand group-open:text-white">
                <svg viewBox="0 0 16 16" width="15" height="15" className="transition-transform duration-200 group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M8 2.5v11M2.5 8h11" /></svg>
              </span>
            </summary>
            <p className="pb-4 text-[15px] leading-8 text-[#3b3324] sm:text-[16px]">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
