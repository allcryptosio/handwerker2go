"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { sendMessage, type ChatState } from "@/lib/actions/chat-actions";

/** Eingabe unten im Chat: Text und Fotos. Nach dem Senden Feld leeren und Verlauf neu laden. */
export function Composer({ conversationId }: { conversationId: string }) {
  const router = useRouter();
  const [s, action, pending] = useActionState<ChatState, FormData>(sendMessage, {});
  const form = useRef<HTMLFormElement>(null);
  // Dateinamen gelten nur bis zur nächsten gesendeten Nachricht
  const [picked, setPicked] = useState<{ names: string[]; at?: number }>({ names: [] });
  const files = picked.at === s.sent ? picked.names : [];
  useEffect(() => {
    if (s.sent) {
      form.current?.reset();
      router.refresh();
    }
  }, [s.sent, router]);
  return (
    <form ref={form} action={action} className="flex flex-col gap-2">
      <input type="hidden" name="conversationId" value={conversationId} />
      {s.error && <p role="alert" className="text-[14px] font-semibold text-[#b42318]">{s.error}</p>}
      {s.masked && <p className="rounded-xl bg-[#fff8e1] px-3 py-2 text-[13px] text-[#7a5b00]">Kontaktdaten in deiner Nachricht wurden ausgeblendet. Angebot und Bezahlung laufen nur über handwerker2go.</p>}
      <div className="flex items-end gap-2 rounded-2xl border-[1.5px] border-line-strong bg-white p-2 focus-within:border-brand">
        <label className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-ink-soft hover:bg-soft" title="Fotos anhängen">
          <span className="sr-only">Fotos anhängen</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" /></svg>
          <input type="file" name="photos" accept="image/jpeg,image/png,image/webp" multiple className="sr-only"
            onChange={(e) => setPicked({ names: Array.from(e.target.files ?? []).map((f) => f.name), at: s.sent })} />
        </label>
        <textarea name="body" rows={2} maxLength={4000} placeholder="Nachricht schreiben …" aria-label="Nachricht"
          className="min-h-11 flex-1 resize-y bg-transparent px-1 py-2.5 text-[16px] outline-none"
          onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) form.current?.requestSubmit(); }} />
        <button type="submit" disabled={pending} className="min-h-11 shrink-0 rounded-xl bg-brand px-4 font-bold text-white hover:bg-brand-dark disabled:opacity-60">
          {pending ? "…" : "Senden"}
        </button>
      </div>
      {files.length > 0 && <p className="text-[13px] text-muted">{files.length === 1 ? "1 Foto" : `${files.length} Fotos`} angehängt: {files.join(", ")}</p>}
      <p className="text-[12px] text-muted">Telefonnummern, E-Mail-Adressen und Links werden automatisch ausgeblendet.</p>
    </form>
  );
}
