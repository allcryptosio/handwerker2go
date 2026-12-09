import type { Metadata } from "next";
import { Suspense } from "react";
import { ChatThread } from "@/components/chat/thread";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Chat", robots: { index: false } };

async function Thread({ params }: PageProps<"/dashboard/nachrichten/[id]">) {
  const { id } = await params;
  return <ChatThread id={id} as="provider" />;
}

export default function Page(props: PageProps<"/dashboard/nachrichten/[id]">) {
  return (
    <Container className="flex max-w-[900px] flex-col gap-6 py-12">
      <DashboardNav active="/dashboard/nachrichten" />
      <Suspense fallback={<div className="h-[400px] animate-pulse rounded-panel bg-soft" />}>
        <Thread {...props} />
      </Suspense>
    </Container>
  );
}
