import type { Metadata } from "next";
import { Suspense } from "react";
import { ChatThread } from "@/components/chat/thread";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Chat", robots: { index: false } };

async function Thread({ params }: PageProps<"/nachrichten/[id]">) {
  const { id } = await params;
  return <ChatThread id={id} as="customer" />;
}

export default function Page(props: PageProps<"/nachrichten/[id]">) {
  return (
    <Container className="max-w-[860px] py-10 sm:py-14">
      <Suspense fallback={<div className="h-[400px] animate-pulse rounded-panel bg-soft" />}>
        <Thread {...props} />
      </Suspense>
    </Container>
  );
}
