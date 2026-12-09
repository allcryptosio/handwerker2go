import type { Metadata } from "next";
import { AffiliateRegisterForm } from "@/components/forms/affiliate-forms";
import { RegistrationClosed } from "@/components/forms/registration-closed";
import { Container } from "@/components/ui/container";
import { mailReady } from "@/lib/mail";

export const metadata: Metadata = { title: "Empfehlungspartner werden", alternates: { canonical: "/empfehlen/registrieren" }, robots: { index: false } };

export default function Page() {
  return (
    <Container className="flex max-w-[620px] flex-col gap-6 py-16">
      <h1 className="text-[clamp(32px,4vw,44px)] font-extrabold tracking-[-0.03em] text-brand-dark">Empfehlungspartner werden</h1>
      <p className="text-[17px] text-ink-soft">
        Kostenlos registrieren, E-Mail bestätigen und sofort deinen persönlichen Empfehlungslink erhalten. Deine Auszahlungsdaten
        trägst du später im Partnerbereich ein.
      </p>
      {mailReady() ? <AffiliateRegisterForm /> : <RegistrationClosed who="kunde" />}
    </Container>
  );
}
