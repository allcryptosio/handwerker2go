"use client";

import Link from "next/link";
import { BotCheck } from "./bot-check";
import { useActionState, useState } from "react";
import { registerAffiliate, saveAffiliatePayout } from "@/lib/actions/affiliate-actions";
import type { FormState } from "@/lib/actions/auth-actions";
import { Field, FormAlert, SubmitButton } from "./fields";

export function AffiliateRegisterForm() {
  const [state, action] = useActionState<FormState, FormData>(registerAffiliate, {});
  if (state.ok) return <FormAlert message={state.message} />;
  const e = state.fieldErrors ?? {};
  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      <BotCheck />
      <FormAlert error={state.error} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Vor- und Nachname" autoComplete="name" error={e.name} />
        <Field name="company" label="Firma" autoComplete="organization" required={false} error={e.company} />
      </div>
      <Field name="email" label="E-Mail-Adresse" type="email" autoComplete="email" inputMode="email" error={e.email} />
      <Field name="phone" label="Telefonnummer" type="tel" autoComplete="tel" inputMode="tel" required={false} error={e.phone} />
      <Field name="password" label="Passwort" type="password" autoComplete="new-password" hint="Mindestens 10 Zeichen" error={e.password} />
      <div className="flex flex-col gap-1.5">
        <label className="flex items-start gap-3 text-[15px] leading-snug">
          <input type="checkbox" name="terms" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#12704f]" aria-invalid={!!e.terms} />
          <span>
            Ich akzeptiere die <a href="/empfehlen/bedingungen" target="_blank" className="font-semibold text-brand underline">Bedingungen des Empfehlungsprogramms</a> und habe die{" "}
            <a href="/datenschutz" target="_blank" className="font-semibold text-brand underline">Datenschutzerklärung</a> gelesen.
          </span>
        </label>
        {e.terms && <p className="text-[13px] font-semibold text-[#b42318]">{e.terms}</p>}
      </div>
      <SubmitButton>Kostenlos registrieren</SubmitButton>
      <p className="text-[15px] text-ink-soft">
        Schon registriert? <Link href="/anmelden?weiter=/empfehlen/dashboard" className="font-semibold text-brand underline">Anmelden</Link>
      </p>
    </form>
  );
}

type Payout = { payout_name: string | null; iban: string | null; street: string | null; postal_code: string | null; city: string | null; tax_status: string | null; vat_id: string | null };

export function AffiliatePayoutForm({ initial }: { initial: Payout }) {
  const [state, action] = useActionState<FormState, FormData>(saveAffiliatePayout, {});
  const [tax, setTax] = useState(initial.tax_status ?? "");
  const e = state.fieldErrors ?? {};
  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      <FormAlert error={state.error} message={state.ok ? state.message : undefined} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="payout_name" label="Kontoinhaber" autoComplete="name" defaultValue={initial.payout_name ?? ""} error={e.payout_name} />
        <Field name="iban" label="IBAN" autoComplete="off" defaultValue={initial.iban ?? ""} error={e.iban} />
      </div>
      <div className="grid gap-5 sm:grid-cols-[2fr_1fr_1.4fr]">
        <Field name="street" label="Straße und Hausnummer" autoComplete="street-address" defaultValue={initial.street ?? ""} error={e.street} />
        <Field name="postal_code" label="PLZ" autoComplete="postal-code" inputMode="numeric" defaultValue={initial.postal_code ?? ""} error={e.postal_code} />
        <Field name="city" label="Ort" autoComplete="address-level2" defaultValue={initial.city ?? ""} error={e.city} />
      </div>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-semibold">Steuerstatus</legend>
        {[
          ["privat", "Privatperson"],
          ["kleinunternehmer", "Kleinunternehmer (§ 19 UStG)"],
          ["regelbesteuert", "Unternehmer mit USt-IdNr."],
        ].map(([v, l]) => (
          <label key={v} className="flex items-center gap-3 text-[15px]">
            <input type="radio" name="tax_status" value={v} defaultChecked={initial.tax_status === v} onChange={() => setTax(v)} className="h-5 w-5 accent-[#12704f]" />
            {l}
          </label>
        ))}
        {e.tax_status && <p className="text-[13px] font-semibold text-[#b42318]">{e.tax_status}</p>}
      </fieldset>
      {tax === "regelbesteuert" && <Field name="vat_id" label="USt-IdNr." autoComplete="off" defaultValue={initial.vat_id ?? ""} error={e.vat_id} />}
      <div><SubmitButton>Auszahlungsdaten speichern</SubmitButton></div>
    </form>
  );
}
