"use server";

import { revalidatePath } from "next/cache";
import { currentUser } from "@/lib/auth";
import { asSystem, audit } from "@/lib/db";
import { sendMail } from "@/lib/mail";
import { detectDocumentType, storage } from "@/lib/storage";

export type DocState = { ok?: string; error?: string };

const MAX_DOC_BYTES = 5 * 1024 * 1024;

/** Betriebshaftpflicht nach der Registrierung nachreichen */
export async function uploadInsurance(_: DocState, form: FormData): Promise<DocState> {
  const u = await currentUser();
  if (!u || u.role !== "provider") return { error: "Nicht angemeldet." };
  const file = form.get("doc_versicherung");
  if (!(file instanceof File) || file.size === 0) return { error: "Bitte wähle eine Datei aus." };
  if (file.size > MAX_DOC_BYTES) return { error: "Die Datei ist größer als 5 MB." };
  const buf = Buffer.from(await file.arrayBuffer());
  const type = detectDocumentType(buf);
  if (!type) return { error: "Bitte als PDF, JPG oder PNG hochladen." };

  const p = await asSystem(async (db) => (await db.query("select id, company_name from provider_profiles where user_id = $1", [u.id])).rows[0] as { id: string; company_name: string } | undefined);
  if (!p) return { error: "Betrieb nicht gefunden." };

  const key = await storage.put("nachweise", buf, type.ext);
  await asSystem(async (db) => {
    const r = await db.query(
      "insert into provider_documents (provider_id, kind, storage_key, original_name, mime_type, size_bytes) values ($1, 'versicherung', $2, $3, $4, $5) returning id",
      [p.id, key, file.name.slice(0, 200), type.mime, buf.length],
    );
    await audit(db, { actorId: u.id, actorRole: "provider", action: "provider.document_upload", entity: "provider_documents", entityId: r.rows[0].id, after: { kind: "versicherung" } });
  });
  if (process.env.ADMIN_EMAIL) {
    const base = process.env.BETTER_AUTH_URL ?? "https://handwerker2go.com";
    await sendMail({
      to: process.env.ADMIN_EMAIL, template: "document_upload_admin", subject: `Betriebshaftpflicht nachgereicht: ${p.company_name}`,
      heading: "Neuer Nachweis", paragraphs: [`${p.company_name} hat den Nachweis der Betriebshaftpflicht nachgereicht. Bitte im Admin-Bereich prüfen.`],
      button: { label: "Zum Admin-Bereich", url: `${base}/admin` },
    }).catch(console.error);
  }
  revalidatePath("/dashboard");
  return { ok: "Danke! Dein Nachweis ist hochgeladen. Wir prüfen ihn und melden uns, falls etwas fehlt." };
}
