import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ogFromPhoto, pageMeta } from "@/lib/seo";
import { affiliateTerms, affiliateRateBps } from "@/lib/affiliate-terms";
import { formatCents, formatPercent, providerPricing } from "@/lib/pricing";

export const metadata: Metadata = pageMeta({
  title: "Empfehlungsprogramm: Betriebe empfehlen, mitverdienen",
  socialTitle: "Gemeinsam wachsen. Gemeinsam verdienen.",
  description:
    "Empfiehl Handwerksbetriebe an handwerker2go und erhalte 12 Monate lang bis zu 30 % unserer Provision auf jeden bezahlten Auftrag. Kostenlos anmelden, Link teilen, monatlich abrechnen.",
  path: "/empfehlen",
  image: ogFromPhoto("vertrauen-uebergabe.webp"),
});

const h2 = "text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-brand-dark";
const fee = providerPricing.monthly.commissionBps; // 15 %
const pct = (bps: number) => formatPercent(bps);
const euro = (cents: number) => formatCents(cents).replace(",00", "");

export default function EmpfehlenPage() {
  const tiers = affiliateTerms.tiers.map((t, i, all) => {
    const next = all[i + 1];
    return {
      range: i === 0 ? `unter ${euro(next!.fromCents)}` : next ? `${euro(t.fromCents)} bis unter ${euro(next.fromCents)}` : `ab ${euro(t.fromCents)}`,
      share: pct(t.rateBps),
      effective: pct(Math.round((t.rateBps * fee) / 10000)),
    };
  });
  const examples = [500_000, 1_500_000, 3_000_000, 5_000_000].map((vol) => {
    const platform = Math.round((vol * fee) / 10000);
    const yours = Math.round((platform * affiliateRateBps(vol)) / 10000);
    return { vol, platform, yours };
  });
  const steps = [
    { t: "Kostenlos anmelden", d: "Konto anlegen und E-Mail bestätigen. Du bekommst sofort deinen persönlichen Empfehlungslink und Code." },
    { t: "Betriebe empfehlen", d: "Teile Link oder Code mit Handwerksbetrieben aus deinem Netzwerk. Sie registrieren sich damit bei uns." },
    { t: "Monatlich verdienen", d: "Für jeden bezahlten Auftrag deiner Betriebe erhältst du 12 Monate lang deinen Anteil an unserer Provision." },
  ];
  const conditions = [
    ["12 Monate je Betrieb", "Die Vergütung läuft ab dem ersten bezahlten Auftrag des Betriebs, zwölf Monate lang."],
    ["Eine Staffel für alles", "Die erreichte Stufe gilt für das gesamte Monatsvolumen all deiner Betriebe."],
    [`Auszahlung ab ${euro(affiliateTerms.minPayoutCents)}`, "Wir rechnen monatlich ab und überweisen auf dein Konto. Kleinere Beträge werden vorgetragen."],
    ["Nur echte Aufträge", "Keine Vergütung für reine Registrierungen, stornierte oder erstattete Aufträge. Keine Doppelvergütung."],
  ];
  const faq = [
    { q: "Wer kann mitmachen?", a: "Alle, die Handwerksbetriebe kennen: Steuerberater, Großhändler, Innungen, Agenturen, Freunde aus der Branche. Die Anmeldung ist kostenlos." },
    { q: "Wie wird mir ein Betrieb zugeordnet?", a: "Der Betrieb registriert sich über deinen Link oder gibt deinen Code im Registrierungsformular ein. Danach ist er dauerhaft deinem Konto zugeordnet." },
    { q: "Woraus berechnet sich meine Vergütung?", a: `Aus der Provision, die wir bei den bezahlten Aufträgen deiner Betriebe tatsächlich einbehalten. Regulär sind das ${pct(fee)} des Auftragswerts. In den ersten ${providerPricing.introMonths} Monaten nach Freischaltung eines Betriebs beträgt unsere Provision ${pct(providerPricing.introCommissionBps)}, dein Anteil richtet sich dann danach.` },
    { q: "Wann bekomme ich mein Geld?", a: `Nach Monatsende rechnen wir ab. Sobald dein Guthaben ${euro(affiliateTerms.minPayoutCents)} erreicht, überweisen wir es auf die IBAN aus deinem Partnerbereich.` },
    { q: "Muss ich das versteuern?", a: "Ja, die Vergütung ist steuerpflichtiges Einkommen. Wie genau, hängt von deiner Situation ab. Im Zweifel frag deinen Steuerberater." },
  ];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="bg-brand-dark text-white">
        <Container className="grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-24">
          <div className="flex flex-col gap-6">
            <span className="self-start rounded-full bg-white/10 px-3 py-1 text-[13px] font-bold text-brand-light">Empfehlungsprogramm</span>
            <h1 className="text-[clamp(38px,5.2vw,68px)] font-extrabold leading-[1.02] tracking-[-0.035em]">Gemeinsam wachsen. Gemeinsam verdienen.</h1>
            <p className="max-w-[580px] text-lg leading-relaxed text-[#cfe3d7]">
              Empfiehl Handwerksbetriebe über deinen persönlichen Link und verdiene monatlich an ihren erfolgreich abgewickelten
              Aufträgen auf handwerker2go.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/empfehlen/registrieren" className="rounded-full bg-white px-7 py-4 font-bold text-brand-dark transition-colors hover:bg-mint">
                Kostenlos Partner werden
              </Link>
              <Link href="/anmelden?weiter=/empfehlen/dashboard" className="rounded-full px-4 py-4 font-semibold text-white/85 hover:text-white">
                Anmelden
              </Link>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {[
              ["bis zu", pct(affiliateTerms.tiers[affiliateTerms.tiers.length - 1].rateBps), "unserer Provision"],
              ["Laufzeit", `${affiliateTerms.months} Monate`, "je vermitteltem Betrieb"],
              ["Auszahlung", `ab ${euro(affiliateTerms.minPayoutCents)}`, "monatlich per Überweisung"],
              ["Kosten", "0 €", "Anmeldung kostenlos"],
            ].map(([k, v, s]) => (
              <div key={k} className="rounded-panel bg-brand-deep p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-brand-light">{k}</dt>
                <dd className="mt-1 text-[30px] font-extrabold tracking-[-0.02em]">{v}</dd>
                <dd className="text-[14px] text-[#cfe3d7]">{s}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="ablauf-titel" className="bg-soft">
        <Container className="flex flex-col gap-10 py-20">
          <h2 id="ablauf-titel" className={h2}>So funktioniert’s</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.t} className="flex flex-col gap-3 rounded-panel card-chunky-sm bg-white p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand-dark bg-mint font-extrabold text-brand-dark shadow-[0_2px_0_var(--color-brand-dark)]">{i + 1}</span>
                <span className="text-[17px] font-bold">{s.t}</span>
                <span className="text-[15px] leading-relaxed text-ink-soft">{s.d}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="modell-titel">
        <Container className="flex flex-col gap-10 py-20">
          <div className="flex max-w-[760px] flex-col gap-4">
            <h2 id="modell-titel" className={h2}>Dein Provisionsmodell</h2>
            <p className="text-[17px] leading-relaxed text-ink-soft">
              handwerker2go erhält {pct(fee)} des Auftragswerts. Davon bekommst du einen Anteil, je nach monatlichem Auftragsvolumen
              deiner vermittelten Betriebe.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {tiers.map((t, i) => (
              <div key={t.range} className={`flex flex-col gap-4 rounded-panel p-7 ${i === tiers.length - 1 ? "card-chunky bg-brand-dark text-white" : "card-chunky bg-white"}`}>
                <span className={`text-xs font-semibold uppercase tracking-[0.06em] ${i === tiers.length - 1 ? "text-brand-light" : "text-muted"}`}>Stufe {i + 1}</span>
                <span className="text-[17px] font-bold">{t.range} im Monat</span>
                <span className="text-[44px] font-extrabold leading-none tracking-[-0.03em]">{t.share}</span>
                <span className={`border-t pt-4 text-[15px] ${i === tiers.length - 1 ? "border-white/15 text-[#cfe3d7]" : "border-line text-ink-soft"}`}>
                  Anteil an unserer Provision, effektiv <strong className={i === tiers.length - 1 ? "text-white" : "text-ink"}>{t.effective}</strong> vom Auftrag
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="potenzial-titel" className="bg-mint">
        <Container className="flex flex-col gap-8 py-20">
          <h2 id="potenzial-titel" className={h2}>Dein monatliches Verdienstpotenzial</h2>
          <div className="overflow-x-auto rounded-panel card-chunky bg-white">
            <table className="table-clean w-full text-left text-[14px] sm:text-[16px]">
              <thead>
                <tr className="border-b border-line text-xs font-semibold uppercase tracking-[0.06em] text-muted">
                  <th className="px-3 py-3 sm:px-6 sm:py-4">Volumen<span className="hidden sm:inline"> im Monat</span></th>
                  <th className="px-3 py-3 text-right sm:px-6 sm:py-4">Provision</th>
                  <th className="px-3 py-3 text-right sm:px-6 sm:py-4">Dein Verdienst</th>
                </tr>
              </thead>
              <tbody>
                {examples.map((x) => (
                  <tr key={x.vol} className="border-b border-line last:border-0">
                    <td className="px-3 py-3.5 font-semibold sm:px-6 sm:py-4">{euro(x.vol)}</td>
                    <td className="px-3 py-3.5 text-right tabular-nums text-ink-soft sm:px-6 sm:py-4">{formatCents(x.platform)}</td>
                    <td className="px-3 py-3.5 text-right text-base font-extrabold sm:px-6 sm:py-4 sm:text-lg tabular-nums text-brand-dark">{formatCents(x.yours)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="max-w-[820px] text-[13px] text-muted">
            Beispiele netto bei {pct(fee)} Provision, ohne Verdienstgarantie. In den ersten {providerPricing.introMonths} Monaten
            eines Betriebs beträgt unsere Provision {pct(providerPricing.introCommissionBps)}; dein Anteil richtet sich nach der
            tatsächlich einbehaltenen Provision.
          </p>
        </Container>
      </section>

      <section aria-labelledby="bedingungen-titel">
        <Container className="flex flex-col gap-10 py-20">
          <h2 id="bedingungen-titel" className={h2}>Rahmenbedingungen</h2>
          <dl className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {conditions.map(([t, d]) => (
              <div key={t} className="border-t-2 border-brand pt-4">
                <dt className="text-[17px] font-bold">{t}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
          <p className="text-[15px] text-ink-soft">
            Alle Regeln stehen in den <Link href="/empfehlen/bedingungen" className="font-semibold text-brand underline">Bedingungen des Empfehlungsprogramms</Link>.
          </p>
        </Container>
      </section>

      <section aria-labelledby="fragen-titel" className="bg-soft">
        <Container className="flex max-w-[880px] flex-col gap-6 py-20">
          <h2 id="fragen-titel" className={h2}>Häufige Fragen</h2>
          <div className="flex flex-col gap-3">
            {faq.map((f) => (
              <details key={f.q} className="group rounded-card card-chunky-sm bg-white px-5 py-4">
                <summary className="cursor-pointer list-none font-bold marker:hidden">
                  <span className="flex items-center justify-between gap-4">{f.q}<span aria-hidden className="text-brand transition-transform group-open:rotate-45">+</span></span>
                </summary>
                <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-dark text-white">
        <Container className="flex flex-wrap items-center justify-between gap-6 py-16">
          <h2 className="text-[clamp(26px,3vw,38px)] font-extrabold tracking-[-0.03em]">Du kennst gute Handwerksbetriebe?</h2>
          <Link href="/empfehlen/registrieren" className="rounded-full bg-white px-7 py-4 font-bold text-brand-dark transition-colors hover:bg-mint">
            Kostenlos Partner werden
          </Link>
        </Container>
      </section>
    </>
  );
}
