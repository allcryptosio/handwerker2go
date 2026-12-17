/**
 * Betrieb einladen: legt eine Einladung an und schickt dem Betrieb seinen persönlichen Link.
 *   node --conditions=react-server --import tsx --env-file=.env.local scripts/invite-provider.mts \
 *     --email=info@betrieb.de --firma="Muster GmbH" [--name="Max Muster"] [--telefon=040123] [--leistungen=maler,sanitaer] [--ohne-mail]
 */
import { createInvite, INVITE_DAYS } from "../src/lib/partner/invite";
import { sendMail } from "../src/lib/mail";
import { categories } from "../src/lib/catalog";

const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const email = arg("email"), firma = arg("firma");
if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !firma) {
  console.error("Bitte --email=… und --firma=… angeben"); process.exit(1);
}
const leistungen = (arg("leistungen") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
const unknown = leistungen.filter((l) => !categories.some((c) => c.slug === l));
if (unknown.length) { console.error(`Unbekannte Leistung: ${unknown.join(", ")}. Möglich: ${categories.map((c) => c.slug).join(", ")}`); process.exit(1); }

const token = await createInvite({ email, company_name: firma, contact_name: arg("name"), phone: arg("telefon"), categories: leistungen });
const base = process.env.BETTER_AUTH_URL ?? "https://handwerker2go.com";
const url = `${base}/partner/einladung?einladung=${token}`;
if (!process.argv.includes("--ohne-mail")) {
  const r = await sendMail({
    to: email, template: "provider_invite", subject: `Dein Zugang zu handwerker2go für ${firma}`,
    heading: arg("name") ? `Hallo ${arg("name")},` : "Hallo,",
    paragraphs: [
      `wir haben für ${firma} einen Zugang bei handwerker2go vorbereitet. Über den Button legst du dein Passwort fest und ergänzt die restlichen Angaben, zum Beispiel Adresse, Steuerstatus und Gewerbeanmeldung. Das dauert etwa fünf Minuten.`,
      "Den Nachweis deiner Betriebshaftpflicht kannst du auch später im Dashboard hochladen. Nach der Prüfung schalten wir deinen Betrieb frei.",
      `Der Link gilt ${INVITE_DAYS} Tage und nur für dich.`,
    ],
    button: { label: "Zugang einrichten", url },
  });
  console.log(`Mail: ${r.status}`);
}
console.log(url);
process.exit(0);
