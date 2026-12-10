import Link from "next/link";
import { ReferralCard } from "@/components/home/referral-highlight";
import { popularProjects } from "@/lib/catalog";
import { photoSrc } from "@/lib/photos";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PhotoSlot } from "@/components/ui/photo-slot";

const h2 = "text-[clamp(24px,3.4vw,44px)] font-extrabold leading-tight tracking-[-0.03em] text-brand-dark";

/** Beliebte Projekte im selben Mint-Block wie Suche und Kategorien (Variante A): kleine weiße Karten, „Alle Leistungen“ unten rechts */
export function PopularProjects({ citySlug, cityName }: { citySlug: string; cityName: string }) {
  return (
    <div aria-labelledby="projekte-titel" className="mx-auto max-w-[1240px] px-4 pb-10 pt-5 sm:px-7 sm:pb-16 sm:pt-7">
      <h2 id="projekte-titel" className="sr-only">
        Beliebte Projekte in {cityName}
      </h2>
      <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
        {popularProjects.map((x) => (
          <li key={x.title}>
            <Link
              href={`/${citySlug}/${x.category}`}
              className="group flex h-full flex-col gap-2 rounded-2xl card-chunky-sm lift bg-white p-1.5 sm:p-2"
            >
              <PhotoSlot tone={x.tone} hint={x.photoHint} src={photoSrc(x.photoFile)} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[4/3] rounded-xl border-2 border-brand-dark/80" />
              <span className="px-1.5 pb-1 text-[13.5px] font-bold leading-snug group-hover:text-brand sm:px-2 sm:pb-1.5 sm:text-[15px]">{x.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-end sm:mt-6">
        <Link
          href={`/${citySlug}`}
          className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-5 py-2.5 text-[14px] font-bold transition-colors hover:bg-ink hover:text-white sm:text-[15px]"
        >
          Alle Leistungen
          <Icon name="pfeil" size={16} strokeWidth={2.2} />
        </Link>
      </div>
    </div>
  );
}

/** Bewertungen erscheinen erst, wenn es echte Bewertungen aus abgeschlossenen Buchungen gibt. */
export function ReviewsIntro() {
  return (
    <section aria-labelledby="bewertungen-titel" className="bg-soft py-10 sm:py-[88px]">
      <Container className="flex flex-wrap items-center gap-6 sm:gap-10">
        <div className="min-w-0 flex-[1_1_420px]">
          <h2 id="bewertungen-titel" className={h2}>
            Bewertungen, auf die du dich verlassen kannst
          </h2>
          <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-ink-soft sm:mt-4 sm:text-[17px]">
            Bewerten kann nur, wer über handwerker2go gebucht hat und dessen Auftrag abgeschlossen ist. Jede Bewertung ist
            mit einer echten Buchung verknüpft. Gekaufte oder importierte Sterne gibt es bei uns nicht.
          </p>
        </div>
        <ol className="grid min-w-0 flex-[1_1_420px] gap-2 sm:gap-3">
          {[
            ["Auftrag erledigt", "Der Betrieb schließt die Buchung ab."],
            ["Einladung zur Bewertung", "Du bekommst eine E-Mail mit einem Link zu deiner Buchung."],
            ["1 bis 5 Sterne und ein paar Worte", "Deine Bewertung erscheint im Profil des Betriebs."],
          ].map(([t, d], i) => (
            <li key={t} className="flex items-center gap-3 rounded-card card-chunky-sm bg-white p-3.5 sm:gap-4 sm:p-5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-brand-dark bg-brand text-[14px] font-extrabold text-white sm:h-9 sm:w-9 sm:text-base">
                {i + 1}
              </span>
              <span>
                <span className="block text-[15px] font-bold sm:text-base">{t}</span>
                <span className="block text-[13px] text-muted sm:text-[15px]">{d}</span>
              </span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function TrustBanner() {
  const items = [
    { icon: "schild" as const, t: "Geprüfte Betriebe", d: "Jeder Betrieb wird vor der Freischaltung geprüft, inklusive Gewerbenachweis." },
    { icon: "karte" as const, t: "Sichere Zahlung", d: "Bezahlt wird online über Stripe, per Karte, Apple Pay oder Google Pay." },
    { icon: "stern" as const, t: "Echte Bewertungen", d: "Bewertungen gibt es nur nach einem abgeschlossenen Auftrag." },
  ];
  return (
    <section className="py-10 sm:py-[88px]">
      <Container>
        <div className="flex flex-wrap overflow-hidden rounded-banner card-chunky bg-mint">
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-5 p-5 sm:gap-7 sm:p-16">
            <h2 className="text-[clamp(24px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-brand-dark">
              Sicher gebucht. Fair bezahlt.
            </h2>
            <ul className="flex flex-col gap-4 sm:gap-[22px]">
              {items.map((x) => (
                <li key={x.t} className="flex items-start gap-3 sm:gap-4">
                  <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-brand-dark bg-white shadow-[0_3px_0_var(--color-brand-dark)]">
                    <Icon name={x.icon} size={21} strokeWidth={2.2} className="text-brand-dark" />
                  </span>
                  <span>
                    <span className="block text-[16px] font-bold sm:text-lg">{x.t}</span>
                    <span className="mt-0.5 block text-[14px] leading-relaxed text-ink-soft sm:mt-1 sm:text-[15px]">{x.d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <PhotoSlot tone="garten" hint="Foto: Handwerker übergibt fertige Arbeit" src={photoSrc("vertrauen-uebergabe.webp")} className="hidden min-h-[300px] flex-[1_1_380px] border-l-2 border-brand-dark !bg-mint-strong md:block" />
        </div>
      </Container>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    { icon: "suche" as const, bg: "bg-[#d4f0df]", tilt: "md:-rotate-[1.2deg]", t: "Leistung und Ort wählen", d: "Sag uns, was zu tun ist und wo. Wir zeigen dir passende, geprüfte Betriebe in deiner Nähe." },
    { icon: "angebot" as const, bg: "bg-[#eef7d6]", tilt: "md:rotate-[0.8deg] md:translate-y-3", t: "Termin buchen oder anfragen", d: "Festpreis direkt buchen. Bei größeren Aufträgen schickst du Fotos im Chat und bekommst ein Angebot." },
    { icon: "karte" as const, bg: "bg-[#d2eeec]", tilt: "md:-rotate-[0.6deg]", t: "Online bezahlen, fertig", d: "Du zahlst sicher über Stripe und bekommst sofort die Bestätigung. Der Betrieb kommt zur vereinbarten Zeit." },
  ];
  return (
    <section id="so-funktionierts" aria-labelledby="ablauf-titel" className="scroll-mt-6 pb-12 sm:pb-[96px]">
      <Container>
        <h2 id="ablauf-titel" className={`${h2} mb-6 sm:mb-10`}>
          So funktioniert’s
        </h2>
        <ol className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-7">
          {steps.map((s, i) => (
            <li key={s.t} className={`relative flex flex-col gap-3 rounded-[22px] card-chunky p-5 transition-transform duration-200 hover:rotate-0 sm:p-7 ${s.bg} ${s.tilt}`}>
              <div className="flex items-start justify-between gap-4">
                <span aria-hidden className="num-outline text-[54px] font-black leading-none tracking-[-0.04em] sm:text-[68px]">{String(i + 1).padStart(2, "0")}</span>
                <span aria-hidden className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-brand-dark bg-white shadow-[0_3px_0_var(--color-brand-dark)] sm:h-14 sm:w-14">
                  <Icon name={s.icon} size={24} strokeWidth={2.2} className="text-brand-dark" />
                </span>
              </div>
              <h3 className="mt-1 text-[21px] font-black leading-tight tracking-[-0.02em] text-brand-dark sm:text-[25px]">
                <span className="sr-only">Schritt {i + 1}: </span>{s.t}
              </h3>
              <p className="text-[15px] leading-relaxed text-ink-soft sm:text-[16px]">{s.d}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Dezenter Hinweis für Betriebe. Preise und Konditionen stehen nur im Partner-Bereich (/partner). */
export function ProviderCta() {
  return (
    <section aria-label="Für Betriebe und Empfehlungspartner" className="border-t border-line bg-soft">
      <Container className="grid gap-5 py-14 sm:py-20 lg:grid-cols-2">
        <div className="flex h-full flex-col justify-between gap-8 rounded-panel card-chunky bg-white p-7 sm:p-9">
          <div className="flex flex-col gap-3">
            <span className="self-start rounded-full bg-mint px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-brand-dark">Für Betriebe</span>
            <h2 id="betriebe-titel" className="text-[clamp(24px,2.6vw,32px)] font-extrabold leading-tight tracking-[-0.02em] text-brand-dark">
              Du führst einen Handwerksbetrieb?
            </h2>
            <p className="max-w-[520px] text-[16px] leading-relaxed text-ink-soft">
              Werde Partner von handwerker2go und bekomm Aufträge aus deiner Nachbarschaft, direkt in deinen Kalender. Bezahlt wird vorab
              online.
            </p>
          </div>
          <ul className="flex flex-col gap-3 border-y border-line py-5 text-[15px]">
            {["Kunden buchen direkt in deine freien Termine", "Geld sicher vorab über Stripe", "Provision nur bei abgeschlossenen Aufträgen"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span aria-hidden className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint text-[11px] font-black text-brand">✓</span>
                {t}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/partner" className="rounded-full bg-brand px-6 py-3 font-bold text-white transition-colors hover:bg-brand-dark">Mehr für Betriebe</Link>
            <Link href="/partner/registrieren" className="rounded-full px-4 py-3 font-semibold text-brand-dark hover:underline">Direkt registrieren</Link>
          </div>
        </div>
        <ReferralCard
          title="Du kennst gute Handwerksbetriebe?"
          text="Empfiehl sie über deinen persönlichen Link und verdiene an jedem bezahlten Auftrag mit, zwölf Monate lang."
        />
      </Container>
    </section>
  );
}
