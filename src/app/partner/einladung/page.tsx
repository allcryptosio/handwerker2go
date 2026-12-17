import type { Metadata } from "next";
import { Suspense } from "react";
import { SmartLink as Link } from "@/components/ui/smart-link";
import { ProviderRegisterForm } from "@/components/forms/provider-register-form";
import { Container } from "@/components/ui/container";
import { categories } from "@/lib/catalog";
import { findInvite } from "@/lib/partner/invite";

export const metadata: Metadata = { title: "Zugang einrichten", robots: { index: false, follow: false } };

async function InviteForm({ searchParams }: { searchParams: Promise<{ einladung?: string }> }) {
  const { einladung: code } = await searchParams;
  const invite = await findInvite(code);
  if (!invite || !code) {
    return (
      <div className="flex flex-col gap-4 rounded-panel card-chunky bg-white p-6 sm:p-8">
        <h2 className="text-xl font-extrabold text-brand-dark">Dieser Link ist nicht mehr gültig</h2>
        <p className="text-[15px] text-ink-soft">Der Einladungslink ist abgelaufen oder wurde schon benutzt. Wenn du deinen Zugang schon eingerichtet hast, melde dich einfach an. Sonst schreib uns, wir schicken dir einen neuen Link.</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/anmelden" className="rounded-full bg-brand px-5 py-2.5 font-bold text-white">Anmelden</Link>
          <a href="mailto:info@handwerker2go.com" className="rounded-full border-2 border-brand-dark px-5 py-2.5 font-bold text-brand-dark">info@handwerker2go.com</a>
        </div>
      </div>
    );
  }
  return (
    <>
      <p className="max-w-[640px] text-[17px] leading-relaxed text-ink-soft">
        Wir haben für <b className="text-brand-dark">{invite.company_name}</b> einen Zugang vorbereitet. Ergänze die fehlenden Angaben und lege
        dein Passwort fest. Halte die Gewerbeanmeldung und für Elektro, Sanitär und Maler die Handwerkskarte als PDF oder Foto bereit. Die
        Betriebshaftpflicht kannst du später im Dashboard nachreichen.
      </p>
      <ProviderRegisterForm categories={categories.map((c) => ({ slug: c.slug, label: c.label }))} invite={{ code, ...invite }} />
    </>
  );
}

export default function Page({ searchParams }: { searchParams: Promise<{ einladung?: string }> }) {
  return (
    <div className="bg-soft">
      <Container className="flex max-w-[860px] flex-col gap-6 py-16">
        <h1 className="text-[clamp(32px,4vw,48px)] font-extrabold tracking-[-0.03em] text-brand-dark">Zugang einrichten</h1>
        <Suspense fallback={<p className="text-ink-soft">Einladung wird geladen …</p>}>
          <InviteForm searchParams={searchParams} />
        </Suspense>
      </Container>
    </div>
  );
}
