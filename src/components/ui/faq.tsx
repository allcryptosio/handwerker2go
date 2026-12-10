/**
 * FAQ-Liste im Chunky-Stil: jede Frage als Karte, rechts ein + im grünen Kreis,
 * das sich beim Öffnen zum × dreht. Ohne JavaScript (details/summary).
 */
export function FaqList({ items, className = "" }: { items: { q: string; a: string }[]; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {items.map((f) => (
        <details key={f.q} className="group rounded-card card-chunky-sm bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-[16px] font-bold leading-snug text-ink marker:hidden sm:px-5 sm:text-[17px] [&::-webkit-details-marker]:hidden">
            <span>{f.q}</span>
            <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-brand-dark bg-mint text-brand-dark shadow-[0_2px_0_var(--color-brand-dark)] transition-colors duration-200 group-open:bg-brand group-open:text-white">
              <svg viewBox="0 0 16 16" width="15" height="15" className="transition-transform duration-200 group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M8 2.5v11M2.5 8h11" /></svg>
            </span>
          </summary>
          <p className="border-t-2 border-line px-4 pb-4 pt-3 text-[15px] leading-relaxed text-ink-soft sm:px-5 sm:text-[16px]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
