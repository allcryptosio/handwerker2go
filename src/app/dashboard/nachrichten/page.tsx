import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AutoRefresh } from "@/components/dashboard/auto-refresh";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { ConversationList } from "@/components/chat/conversation-list";
import { Container } from "@/components/ui/container";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Nachrichten", robots: { index: false } };

async function Inbox() {
  const u = await currentUser();
  if (!u) redirect("/anmelden?weiter=/dashboard/nachrichten");
  if (u.role !== "provider") redirect("/nachrichten");
  return (
    <>
      <AutoRefresh seconds={20} />
      <h1 className="text-[clamp(28px,3.4vw,40px)] font-extrabold tracking-[-0.03em] text-brand-dark">Nachrichten</h1>
      <DashboardNav active="/dashboard/nachrichten" />
      <p className="text-[15px] text-ink-soft">Kunden beschreiben hier ihren Auftrag und schicken Fotos. Du antwortest im Chat und schickst ein Angebot; sobald der Kunde bezahlt, steht der Auftrag in deinem Kalender.</p>
      <ConversationList as="provider" />
    </>
  );
}

export default function Page() {
  return (
    <Container className="flex max-w-[900px] flex-col gap-6 py-12">
      <Suspense fallback={<p>Lädt …</p>}>
        <Inbox />
      </Suspense>
    </Container>
  );
}
