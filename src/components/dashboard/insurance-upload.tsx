"use client";

import { useActionState } from "react";
import { uploadInsurance, type DocState } from "@/lib/actions/document-actions";

export function InsuranceUpload() {
  const [s, action, pending] = useActionState<DocState, FormData>(uploadInsurance, {});
  if (s.ok) return <p role="status" className="text-[15px] font-semibold text-brand-dark">{s.ok}</p>;
  return (
    <form action={action} className="flex flex-col gap-3">
      <input name="doc_versicherung" type="file" accept="application/pdf,image/jpeg,image/png" required
        className="rounded-xl border-[1.5px] border-dashed border-line-strong bg-white p-4 text-[15px]" />
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className="rounded-full bg-brand px-5 py-2.5 font-bold text-white disabled:opacity-60">{pending ? "Lädt hoch …" : "Nachweis hochladen"}</button>
        {s.error && <span role="alert" className="text-[14px] font-semibold text-[#b42318]">{s.error}</span>}
      </div>
    </form>
  );
}
