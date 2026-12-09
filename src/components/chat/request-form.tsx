"use client";

import { useActionState, useState } from "react";
import { Field, FormAlert } from "@/components/forms/fields";
import { startRequest, type ChatState } from "@/lib/actions/chat-actions";

export function RequestForm({ providerId, leistung, postalCode, wunsch }: { providerId: string; leistung: string; postalCode: string; wunsch: string }) {
  const [s, action, pending] = useActionState<ChatState, FormData>(startRequest, {});
  const e = s.fieldErrors ?? {};
  const [previews, setPreviews] = useState<string[]>([]);
  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      <input type="hidden" name="providerId" value={providerId} />
      <input type="hidden" name="leistung" value={leistung} />
      <FormAlert error={s.error} />
      <Field name="beschreibung" label="Was soll gemacht werden?" textarea rows={7} error={e.beschreibung}
        hint="Je genauer, desto besser das Angebot: Räume, Größe, Stockwerk, Material, Zugang, Besonderheiten." />
      <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
        <Field name="postal_code" label="PLZ des Einsatzorts" inputMode="numeric" autoComplete="postal-code" defaultValue={postalCode} error={e.postal_code} />
        <Field name="wunsch" label="Wunschtermin" required={false} defaultValue={wunsch} error={e.wunsch} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold">Fotos <span className="font-normal text-muted">(optional, bis zu 5)</span></span>
        <input type="file" name="photos" accept="image/jpeg,image/png,image/webp" multiple
          className="text-[15px] file:mr-3 file:rounded-full file:border-0 file:bg-mint file:px-4 file:py-2 file:font-bold file:text-brand-dark"
          onChange={(ev) => setPreviews(Array.from(ev.target.files ?? []).slice(0, 5).map((f) => URL.createObjectURL(f)))} />
        {previews.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {previews.map((p) => <img key={p} src={p} alt="" className="h-20 w-20 rounded-xl border border-line object-cover" />)}
          </div>
        )}
        {e.photos && <p className="text-[13px] font-semibold text-[#b42318]">{e.photos}</p>}
      </div>
      <p className="rounded-card bg-soft p-4 text-[14px] text-ink-soft">
        Deine Telefonnummer und E-Mail-Adresse bekommt der Betrieb nicht. Ihr schreibt euch im Chat, der Betrieb schickt dir dort ein Angebot.
        Erst wenn du es annimmst und bezahlst, steht der Auftrag. Bis dahin ist alles kostenlos und unverbindlich.
      </p>
      <button type="submit" disabled={pending} className="min-h-[52px] self-start rounded-full bg-brand px-7 font-bold text-white hover:bg-brand-dark disabled:opacity-60">
        {pending ? "Sendet …" : "Anfrage senden"}
      </button>
    </form>
  );
}
