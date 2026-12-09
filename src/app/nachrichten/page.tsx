import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AutoRefresh } from "@/components/dashboard/auto-refresh";
import { ConversationList } from "@/components/chat/conversation-list";
import { Container } from "@/components/ui/container";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Nachrichten", robots: { index: false } };

async function Inbox() {
  const u = await currentUser();
  if (!u) redirect("/anmelden?weiter=/nachrichten");
  if (u.role === "provider") redirect("/dashboard/nachrichten");
  return (
    <>
      <AutoRefresh seconds={20} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-[clamp(28px,3.4vw,40px)] font-extrabold tracking-[-0.03em] text-brand-dark">Nachrichten</h1>
        <Link href="/konto" className="text-[15px] font-semibold text-brand underline">Mein Konto</Link>
      </div>
      <ConversationList as="customer" />
    </>
  );
}

export default function Page() {
  return (
    <Container className="flex max-w-[860px] flex-col gap-6 py-10 sm:py-14">
      <Suspense fallback={<div className="h-[300px] animate-pulse rounded-panel bg-soft" />}>
        <Inbox />
      </Suspense>
    </Container>
  );
}
