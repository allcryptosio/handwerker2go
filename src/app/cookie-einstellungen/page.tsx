import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Cookie-Einstellungen", alternates: { canonical: "/cookie-einstellungen" }, robots: { index: false } };

/** Fallback, falls jemand die Adresse direkt aufruft: der Button öffnet das Einwilligungs-Banner */
export default function Page() {
  return (
    <Container className="flex max-w-[640px] flex-col gap-5 py-16">
      <h1 className="text-[clamp(32px,4vw,44px)] font-extrabold tracking-[-0.03em] text-brand-dark">Cookie-Einstellungen</h1>
      <p className="text-[17px] leading-relaxed text-ink-soft">
        Statistik-Cookies (Google Analytics) setzen wir nur mit deiner Einwilligung. Du kannst deine Wahl hier jederzeit ändern.
        Alles Weitere steht in der <Link href="/datenschutz" className="font-semibold text-brand underline">Datenschutzerklärung</Link>.
      </p>
      <button type="button" data-consent className="self-start rounded-full bg-brand px-6 py-3.5 font-bold text-white">Einstellungen öffnen</button>
    </Container>
  );
}
