import type { Metadata } from "next";
import { ogFromPhoto, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArticleCard } from "@/components/ratgeber/article-card";
import { Container } from "@/components/ui/container";
import { partnerArticles } from "@/content/partner-ratgeber";
import { Icon } from "@/components/ui/icon";
import { ReferralBand } from "@/components/home/referral-highlight";
import {
  formatCents,
  formatPercent,
  feeWaiverLabel,
  feeWaiverOffer,
  providerPricing as p,
  yearlyPerMonthCents,
  yearlySavingsPercent,
} from "@/lib/pricing";

const metaTitle = "Mehr Aufträge für Handwerker in Hamburg";
const metaDescription = `Kunden aus Hamburg buchen deinen Handwerksbetrieb direkt in freie Termine und zahlen vorab online. Startaktion: bis ${feeWaiverLabel} kein Monatsbeitrag.`;

export const metadata: Metadata = pageMeta({
  title: metaTitle,
  socialTitle: "Partner werden: Mehr Aufträge für deinen Handwerksbetrieb",
  description: metaDescription,
  path: "/partner",
  image: ogFromPhoto("vertrauen-uebergabe.webp"),
});

const h2 = "text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-brand-dark";

export default function PartnerLandingPage() {
  const benefits = [
    { icon: "karte" as const, t: "Aufträge direkt in den Kalender", d: "Kunden sehen nur deine wirklich freien Zeiten und buchen selbst. Kein Telefon-Pingpong, keine Angebote für Kleinkram." },
    { icon: "werkzeug" as const, t: "Du bestimmst", d: "Leistungen, Festpreise, Dauer, Arbeitszeiten, Urlaub, Einsatzgebiet und Pufferzeiten legst du selbst fest." },
    { icon: "schild" as const, t: "Geld sicher vorab", d: "Kunden zahlen bei der Buchung online. Das Geld geht über Stripe direkt auf dein Konto, ohne Mahnungen." },
    { icon: "stern" as const, t: "Echte Bewertungen", d: "Nur Kunden mit abgeschlossenem Auftrag können dich bewerten. Gute Arbeit bringt dich in der Suche nach oben." },
  ];
  const steps = [
    { t: "Registrieren", d: "Firmendaten, Leistungen, Einsatzgebiet und Nachweise hochladen. Dauert etwa zehn Minuten." },
    { t: "Prüfung", d: "Wir prüfen Gewerbeanmeldung, Versicherung und, wo nötig, die Eintragung in die Handwerksrolle." },
    { t: "Auszahlung einrichten", d: "Du verbindest dein Konto bei Stripe. Stripe prüft Identität und Bankverbindung." },
    { t: "Leistungen und Kalender", d: "Preise, Dauer und Arbeitszeiten eintragen. Danach bist du für Kunden buchbar." },
    { t: "Aufträge erhalten", d: "Neue Buchungen landen sofort in deinem Kalender, mit Adresse, Fotos und Hinweisen." },
  ];
  const protections = [
    { t: "Nur geprüfte Betriebe", d: "Gewerbeanmeldung, Betriebshaftpflicht und für Elektro, Sanitär und Maler die Eintragung in die Handwerksrolle. Jeder Betrieb wird vor der Freischaltung geprüft." },
    { t: "Identität über Stripe", d: "Stripe prüft Identität, Unternehmen und Bankverbindung jedes Betriebs. Ohne geprüftes Konto keine Buchungen mit Zahlung." },
    { t: "Kein Geschäft am Rand vorbei", d: "Kunde und Betrieb schreiben sich im Chat, Angebot und Zahlung laufen über die Plattform. Telefonnummern, E-Mails und Links blenden wir automatisch aus." },
    { t: "Bezahlt wird immer über die Plattform", d: "Der Preis steht vor der Buchung fest, der Kunde zahlt online, die Provision wird automatisch einbehalten. Kein Bargeld, keine Diskussionen." },
    { t: "Ehrliche Bewertungen", d: "Bewerten kann nur, wer gebucht und bezahlt hat. Gekaufte oder selbst geschriebene Sterne gibt es nicht." },
    { t: "Zuverlässigkeit zählt", d: "Wer oft absagt oder spät antwortet, rutscht in der Suche nach unten. Wer zuverlässig arbeitet, wird zuerst gefunden." },
  ];
  const waiver = feeWaiverOffer;
  const plans: { name: string; when: string; price: string; was?: string; unit: string; commission: string; highlight?: string }[] = [
    { name: "Einführungsphase", when: `Monat 1 bis ${p.introMonths} ab Freischaltung`, price: formatCents(p.introMonthlyFeeCents), unit: "Grundgebühr", commission: formatPercent(p.introCommissionBps) },
    { name: "Monatlich", when: waiver ? `ab Monat ${p.introMonths + 1}` : `ab Monat ${p.introMonths + 1}, monatlich kündbar`, price: waiver ? formatCents(0) : formatCents(p.monthly.feeCents), was: waiver ? formatCents(p.monthly.feeCents) : undefined, unit: waiver ? `pro Monat bis ${feeWaiverLabel}` : "pro Monat", commission: formatPercent(p.monthly.commissionBps) },
  ];
  if (!waiver)
    plans.push({
      name: "Jährlich",
      when: `ab Monat ${p.introMonths + 1}, ${formatCents(p.yearly.feeCents)} im Jahr`,
      price: formatCents(yearlyPerMonthCents()),
      unit: "pro Monat effektiv",
      commission: formatPercent(p.yearly.commissionBps),
      highlight: `rund ${yearlySavingsPercent()} % günstiger`,
    });
  const faq = [
    { q: "Was kostet mich handwerker2go?", a: waiver ? `Bis ${feeWaiverLabel} zahlst du keinen Monatsbeitrag, nur Provision auf abgeschlossene Buchungen: ${formatPercent(p.introCommissionBps)} in den ersten ${p.introMonths} Monaten, danach ${formatPercent(p.monthly.commissionBps)}. Ohne Auftrag kostet dich handwerker2go nichts.` : `Die ersten ${p.introMonths} Monate keine Grundgebühr, nur ${formatPercent(p.introCommissionBps)} Provision auf abgeschlossene Buchungen. Danach entscheidest du selbst, ob du monatlich oder jährlich weitermachst. Nichts wird automatisch kostenpflichtig.` },
    { q: "Wann bekomme ich mein Geld?", a: "Der Kunde zahlt bei der Buchung. Stripe zahlt dein Guthaben nach deinem eigenen Auszahlungsplan auf dein Bankkonto aus. Die Provision ist dann schon abgezogen." },
    { q: "Welche Nachweise brauche ich?", a: "Eine Gewerbeanmeldung und den Nachweis deiner Betriebshaftpflicht. Für Elektro, Sanitär und Maler zusätzlich die Eintragung in die Handwerksrolle (Handwerkskarte)." },
    { q: "Muss ich jeden Auftrag annehmen?", a: "Nein. Du kannst einstellen, dass du jede Buchung selbst bestätigst. Lehnst du ab, bekommt der Kunde sein Geld vollständig zurück." },
    { q: "Was passiert, wenn ein Kunde absagt?", a: "Bis 24 Stunden vorher ist die Stornierung für Kunden kostenlos. Danach steht dir eine Pauschale von 25 % des Festpreises zu, höchstens deine Anfahrtskosten." },
    { q: "Wie werde ich in der Suche gefunden?", a: "Entscheidend sind Entfernung, freie Termine, Bewertungen, Zuverlässigkeit und ein vollständiges Profil. Abo und Provision haben keinen Einfluss, bezahlte Platzierungen gibt es nicht." },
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
            <span className="self-start rounded-full bg-white/10 px-3 py-1 text-[13px] font-bold text-brand-light">Für Handwerksbetriebe in Hamburg</span>
            <h1 className="text-[clamp(38px,5.2vw,68px)] font-extrabold leading-[1.02] tracking-[-0.035em]">Mehr Aufträge für deinen Handwerksbetrieb. Weniger Telefonieren.</h1>
            <p className="max-w-[580px] text-lg leading-relaxed text-[#cfe3d7]">
              Kunden aus deiner Nachbarschaft buchen dich direkt in deine freien Termine und zahlen online. Du kümmerst dich um das, was
              du am besten kannst: dein Handwerk.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/partner/registrieren" className="rounded-full border-2 border-white bg-white px-7 py-4 font-bold text-brand-dark shadow-[0_4px_0_var(--color-brand-light)] transition-transform hover:-translate-y-0.5 hover:bg-mint">
                Jetzt Partner werden
              </Link>
              <span className="text-[15px] text-[#cfe3d7]">{waiver ? `Bis ${feeWaiverLabel} kein Monatsbeitrag` : `${p.introMonths} Monate ohne Grundgebühr`}</span>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {[
              ["Keine Akquise", "Kunden finden dich über Leistung, Ort und Wunschtermin."],
              ["Keine offenen Rechnungen", "Bezahlt wird bei der Buchung, vor dem Termin."],
              waiver
                ? ["Kein Monatsbeitrag bis Ende 2027", "Du zahlst nur Provision, wenn ein Auftrag zustande kommt."]
                : ["Keine Bindung am Anfang", `${p.introMonths} Monate testen, danach frei entscheiden.`],
            ].map(([t, d]) => (
              <li key={t} className="rounded-panel bg-brand-deep p-5">
                <div className="text-[17px] font-bold">{t}</div>
                <div className="mt-1 text-[15px] text-[#cfe3d7]">{d}</div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="py-20">
        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((f) => (
            <li key={f.t} className="flex flex-col gap-3">
              <span className="grid size-12 place-items-center rounded-2xl border-2 border-brand-dark bg-mint text-brand-dark shadow-[0_3px_0_var(--color-brand-dark)]"><Icon name={f.icon} size={24} /></span>
              <span className="text-lg font-bold">{f.t}</span>
              <span className="text-[15px] leading-relaxed text-ink-soft">{f.d}</span>
            </li>
          ))}
        </ul>
      </Container>

      <section id="ablauf" aria-labelledby="ablauf-titel" className="scroll-mt-6 bg-soft">
        <Container className="flex flex-col gap-10 py-20">
          <h2 id="ablauf-titel" className={h2}>In fünf Schritten startklar</h2>
          <ol className="grid gap-4 md:grid-cols-5">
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

      <section id="schutz" aria-labelledby="schutz-titel" className="scroll-mt-6">
        <Container className="flex flex-col gap-10 py-20">
          <div className="flex max-w-[760px] flex-col gap-4">
            <h2 id="schutz-titel" className={h2}>Fair für alle. Auch für dich.</h2>
            <p className="text-[17px] leading-relaxed text-ink-soft">
              Ein Marktplatz funktioniert nur, wenn sich alle an die Regeln halten. Deshalb schützen wir Kunden und ehrliche Betriebe
              vor schwarzen Schafen. Die Regeln stehen auch in den <Link href="/agb-betriebe" className="underline">AGB für Betriebe</Link>.
            </p>
          </div>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {protections.map((x) => (
              <li key={x.t} className="flex flex-col gap-2 rounded-panel card-chunky p-6">
                <span className="flex items-center gap-2 text-[17px] font-bold"><span aria-hidden className="h-2 w-2 rounded-full bg-brand" />{x.t}</span>
                <span className="text-[15px] leading-relaxed text-ink-soft">{x.d}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="konditionen" aria-labelledby="konditionen-titel" className="scroll-mt-6 bg-mint">
        <Container className="py-20">
          <h2 id="konditionen-titel" className={h2}>Konditionen</h2>
          <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">{/* bei Startaktion: Einführung, Monatlich, Aktionskarte */}
            {plans.map((pl) => (
              <li key={pl.name} className={`flex flex-col gap-4 rounded-panel card-chunky bg-white p-7 ${pl.highlight ? "bg-mint" : ""}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-lg font-bold">{pl.name}</span>
                  {pl.highlight && <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-brand-dark">{pl.highlight}</span>}
                </div>
                <div>
                  {pl.was && <s className="mr-2 text-2xl font-bold text-muted" aria-label={`statt ${pl.was}`}>{pl.was}</s>}
                  <span className="text-[44px] font-extrabold tracking-[-0.03em]">{pl.price}</span> <span className="text-muted">{pl.unit}</span>
                </div>
                <dl className="grid grid-cols-2 border-t border-line pt-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">Provision</dt>
                    <dd className="mt-1 text-lg font-extrabold">{pl.commission}</dd>
                  </div>
                  <div className="border-l border-line pl-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">Gilt</dt>
                    <dd className="mt-1 font-semibold">{pl.when}</dd>
                  </div>
                </dl>
              </li>
            ))}
            {waiver && (
              <li className="flex flex-col justify-between gap-6 rounded-panel card-chunky bg-brand-dark p-7 text-white">
                <div className="flex flex-col gap-4">
                  <span className="self-start rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-brand-light">Startaktion</span>
                  <p className="text-[28px] font-extrabold leading-tight tracking-[-0.02em]">Kein Monatsbeitrag bis {feeWaiverLabel}</p>
                </div>
                <p className="border-t border-white/15 pt-4 text-[15px] leading-relaxed text-[#cfe3d7]">
                  Keine Mitgliedschaft nötig, dein Profil bleibt in der Suche. Du zahlst nur Provision, wenn ein Auftrag zustande kommt.
                </p>
              </li>
            )}
          </ul>
          <dl className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Provision nur bei Erfolg", "Fällt nur auf abgeschlossene Buchungen an und wird bei der Zahlung über Stripe automatisch einbehalten."],
              ["Zahlungsgebühren", "Die Gebühren für die Zahlungsabwicklung verrechnet Stripe direkt mit deinem Stripe-Konto."],
              ["Keine Kostenfalle", "Nichts wird automatisch kostenpflichtig. Wir erinnern dich vorher per E-Mail, du entscheidest aktiv."],
              ["Nettopreise", "Alle Preise netto, Reverse-Charge-Verfahren. Auch Kleinunternehmer können mitmachen, Details unten."],
            ].map(([t, d]) => (
              <div key={t} className="border-t-2 border-brand pt-4">
                <dt className="text-[17px] font-bold">{t}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
          <div id="umsatzsteuer" className="mt-12 grid gap-x-10 gap-y-6 rounded-panel card-chunky bg-white p-7 sm:p-9 lg:grid-cols-[1fr_1.6fr]">
            <div className="flex flex-col gap-4">
              <span className="self-start rounded-full bg-mint px-3 py-1 text-xs font-bold text-brand-dark">Umsatzsteuer</span>
              <h3 className="text-[26px] font-extrabold leading-tight tracking-[-0.02em]">Für dich ein Nullsummenspiel</h3>
              <p className="text-[15px] leading-relaxed text-ink-soft">
                Du kassierst die Mehrwertsteuer wie gewohnt bei deinen Kunden. Auf unsere Provision zahlst du unterm Strich keine.
              </p>
            </div>
            <ol className="grid gap-5 sm:grid-cols-3">
              {[
                ["Beim Kunden kassieren", "Wie immer 19 % auf deine Rechnung, der Kunde zahlt sie mit."],
                ["Provision netto", "Unsere Rechnungen aus Malta sind netto (§ 13b UStG). Du streckst nichts vor."],
                ["Neutral beim Finanzamt", "Anmelden und als Vorsteuer abziehen, im selben Schritt. Ergebnis: 0 €."],
              ].map(([t, d], i) => (
                <li key={t} className="flex flex-col gap-2">
                  <span className="grid size-10 place-items-center rounded-full border-2 border-brand-dark bg-mint text-sm font-extrabold text-brand-dark shadow-[0_2px_0_var(--color-brand-dark)]">{i + 1}</span>
                  <span className="mt-1 text-[17px] font-bold">{t}</span>
                  <span className="text-[15px] leading-relaxed text-ink-soft">{d}</span>
                </li>
              ))}
            </ol>
            <p className="border-t border-line pt-4 text-[13px] text-muted lg:col-span-2">
              Zum Mitmachen reicht USt-IdNr. oder Gewerbeanmeldung. Kleinunternehmer (§ 19 UStG) können die Vorsteuer nicht abziehen. Im Zweifel frag deinen Steuerberater.
            </p>
          </div>
        </Container>
      </section>

      <section id="fragen" aria-labelledby="fragen-titel" className="scroll-mt-6">
        <Container className="flex max-w-[880px] flex-col gap-6 py-20">
          <h2 id="fragen-titel" className={h2}>Häufige Fragen</h2>
          <div className="flex flex-col gap-3">
            {faq.map((f) => (
              <details key={f.q} className="group rounded-card card-chunky-sm px-5 py-4">
                <summary className="cursor-pointer list-none font-bold marker:hidden">
                  <span className="flex items-center justify-between gap-4">{f.q}<span aria-hidden className="text-brand transition-transform group-open:rotate-45">+</span></span>
                </summary>
                <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section aria-label="Empfehlungsprogramm">
        <Container className="pb-20">
          <ReferralBand
            title="Kennst du andere gute Betriebe? Verdien mit."
            text="Empfiehl Kollegen aus deinem Netzwerk über deinen persönlichen Link. Für jeden bezahlten Auftrag bekommst du zwölf Monate lang einen Anteil an unserer Provision, ohne eigene Kosten."
          />
        </Container>
      </section>

      <section aria-labelledby="partner-ratgeber-titel" className="bg-soft">
        <Container className="flex flex-col gap-8 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="partner-ratgeber-titel" className={h2}>Ratgeber für Betriebe</h2>
            <Link href="/partner/ratgeber" className="rounded-full border-[1.5px] border-brand-dark px-5 py-3 font-bold text-brand-dark hover:bg-brand-dark hover:text-white">Alle Artikel</Link>
          </div>
          <ul className="grid gap-6 md:grid-cols-3">
            {partnerArticles.map((a) => <li key={a.slug}><ArticleCard a={a} basePath="/partner/ratgeber" /></li>)}
          </ul>
        </Container>
      </section>

      <section className="bg-brand-dark text-white">
        <Container className="flex flex-wrap items-center justify-between gap-6 py-16">
          <h2 className="text-[clamp(26px,3vw,38px)] font-extrabold tracking-[-0.03em]">Bereit für neue Aufträge?</h2>
          <Link href="/partner/registrieren" className="rounded-full border-2 border-white bg-white px-7 py-4 font-bold text-brand-dark shadow-[0_4px_0_var(--color-brand-light)] transition-transform hover:-translate-y-0.5 hover:bg-mint">
            Jetzt Partner werden
          </Link>
        </Container>
      </section>
    </>
  );
}
