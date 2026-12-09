import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Email } from "@/components/legal/email";
import { LegalPage } from "@/components/legal/legal-page";
import { LEGAL, legal, operatorLine } from "@/config/legal";
import { affiliateTerms } from "@/lib/affiliate-terms";
import { formatCents, formatPercent } from "@/lib/pricing";

export const metadata: Metadata = pageMeta({
  title: "Bedingungen des Empfehlungsprogramms",
  description: "Teilnahmebedingungen für Empfehlungspartner von handwerker2go: Zuordnung, Vergütung, Abrechnung und Auszahlung.",
  path: "/empfehlen/bedingungen",
});

const t = affiliateTerms;
const stand = t.version.split("-").reverse().join(".");

export default function Page() {
  const [s1, s2, s3] = t.tiers;
  return (
    <LegalPage title="Bedingungen des Empfehlungsprogramms">
      <p>Stand: {stand}</p>

      <h2>§ 1 Geltungsbereich</h2>
      <p>
        (1) Diese Bedingungen gelten für die Teilnahme am Empfehlungsprogramm von handwerker2go („Partner“). Betreiber ist{" "}
        {operatorLine()}, E-Mail: <Email />, Telefon: {legal.phone}, USt-IdNr. {legal.vatId} (im Folgenden „wir“).
      </p>
      <p>(2) Partner empfehlen Handwerksbetriebe („Betriebe“) für die Nutzung des Marktplatzes handwerker2go und erhalten dafür eine Vergütung nach § 4.</p>

      <h2>§ 2 Teilnahme</h2>
      <p>
        (1) Teilnehmen können volljährige natürliche Personen und Unternehmen. Die Teilnahme ist kostenlos. Ein Anspruch auf
        Teilnahme besteht nicht; wir können Anmeldungen ohne Angabe von Gründen ablehnen.
      </p>
      <p>(2) Mit der Registrierung erhält der Partner einen persönlichen Empfehlungslink und einen Empfehlungscode. Beides darf er nicht an Dritte zur eigenen Nutzung weitergeben.</p>

      <h2>§ 3 Zuordnung von Betrieben</h2>
      <p>
        (1) Ein Betrieb wird dem Partner zugeordnet, wenn er sich über dessen Empfehlungslink registriert oder bei der
        Registrierung dessen Empfehlungscode angibt. Die Zuordnung gilt dauerhaft; je Betrieb gibt es nur einen Partner.
      </p>
      <p>
        (2) Nicht zugeordnet werden Betriebe, die bereits registriert sind, sowie Betriebe, die der Partner selbst führt oder an
        denen er beteiligt ist. Offensichtliche Fehler bei der Zuordnung dürfen wir berichtigen.
      </p>

      <h2>§ 4 Vergütung</h2>
      <p>
        (1) Der Partner erhält einen Anteil an der Provision, die wir bei bezahlten und erledigten Aufträgen der ihm zugeordneten
        Betriebe tatsächlich einbehalten. Der Anteil richtet sich nach dem Auftragsvolumen aller zugeordneten Betriebe im
        Kalendermonat: unter {formatCents(s2.fromCents)} {formatPercent(s1.rateBps)}, von {formatCents(s2.fromCents)} bis unter{" "}
        {formatCents(s3.fromCents)} {formatPercent(s2.rateBps)}, ab {formatCents(s3.fromCents)} {formatPercent(s3.rateBps)}. Die
        erreichte Stufe gilt für das gesamte berechtigte Monatsvolumen.
      </p>
      <p>
        (2) Vergütet werden Aufträge eines Betriebs für {t.months} Monate ab dessen erstem bezahlten Auftrag. Maßgeblich für die
        Zuordnung zum Monat ist das Ende des Auftragstermins.
      </p>
      <p>
        (3) Keine Vergütung gibt es für reine Registrierungen, stornierte, abgelehnte oder erstattete Aufträge. Bei teilweiser
        Erstattung verringert sich die Vergütung im gleichen Verhältnis. Wird ein Auftrag nach der Auszahlung erstattet, verrechnen
        wir die zu viel gezahlte Vergütung mit späteren Ansprüchen. Eine Doppelvergütung findet nicht statt.
      </p>

      <h2>§ 5 Abrechnung und Auszahlung</h2>
      <p>
        (1) Wir rechnen nach Ablauf jedes Kalendermonats ab. Die Abrechnung ist im Partnerbereich jederzeit einsehbar. Einwände
        gegen eine Abrechnung teilt der Partner innerhalb von acht Wochen per E-Mail mit.
      </p>
      <p>
        (2) Wir überweisen das Guthaben, sobald es {formatCents(t.minPayoutCents)} erreicht, auf die im Partnerbereich hinterlegte
        IBAN. Kleinere Beträge werden auf den Folgemonat vorgetragen. Voraussetzung sind vollständige Auszahlungsdaten.
      </p>
      <p>
        (3) Die Vergütung ist ein Gesamtbetrag. Für die Versteuerung ist der Partner selbst verantwortlich. Ist der Partner
        umsatzsteuerpflichtiger Unternehmer, gilt für seine Leistung an uns in der Regel das Reverse-Charge-Verfahren; wir erstellen
        dafür auf Wunsch eine Gutschrift.
      </p>

      <h2>§ 6 Pflichten des Partners</h2>
      <p>(1) Der Partner wirbt wahrheitsgemäß und im Einklang mit dem geltenden Recht. Insbesondere ist untersagt:</p>
      <ul className="list-disc pl-6">
        <li>Werbung per E-Mail, Telefon, Messenger oder SMS ohne vorherige Einwilligung des Empfängers (§ 7 UWG),</li>
        <li>irreführende Angaben über handwerker2go, etwa zu Kosten, Auftragszahlen oder Verdiensten,</li>
        <li>das Auftreten im Namen von handwerker2go oder die Nutzung unserer Marke in Domains, Profilnamen oder Suchmaschinenanzeigen,</li>
        <li>Anreize an Betriebe, die wir nicht freigegeben haben, sowie Scheinregistrierungen und sonstige Manipulation.</li>
      </ul>
      <p>
        (2) Verstößt der Partner gegen diese Pflichten, dürfen wir das Partnerkonto sperren und die Vergütung für die betroffenen
        Betriebe einbehalten. Weitergehende Ansprüche bleiben unberührt.
      </p>

      <h2>§ 7 Laufzeit und Kündigung</h2>
      <p>
        (1) Die Teilnahme läuft auf unbestimmte Zeit. Beide Seiten können sie jederzeit per E-Mail an <Email /> beziehungsweise an
        die hinterlegte Adresse kündigen.
      </p>
      <p>
        (2) Nach einer Kündigung werden keine neuen Betriebe mehr zugeordnet. Ansprüche für bereits zugeordnete Betriebe bleiben für
        den Rest ihrer Laufzeit nach § 4 Abs. 2 bestehen, außer bei einer Kündigung wegen eines Verstoßes nach § 6. Das restliche
        Guthaben zahlen wir mit der letzten Abrechnung aus, auch unterhalb des Mindestbetrags.
      </p>

      <h2>§ 8 Haftung und Datenschutz</h2>
      <p>
        (1) Wir haften unbeschränkt für Vorsatz und grobe Fahrlässigkeit sowie bei Verletzung von Leben, Körper und Gesundheit. Im
        Übrigen haften wir nur für die Verletzung wesentlicher Pflichten und begrenzt auf den vorhersehbaren, typischen Schaden. Ein
        Anspruch auf eine bestimmte Zahl von Registrierungen oder Aufträgen besteht nicht.
      </p>
      <p>(2) Wir verarbeiten die Daten des Partners zur Durchführung des Programms, insbesondere zur Abrechnung und Auszahlung. Einzelheiten stehen in der Datenschutzerklärung.</p>

      <h2>§ 9 Änderungen</h2>
      <p>
        Wir können diese Bedingungen mit Wirkung für die Zukunft ändern. Änderungen teilen wir mindestens vier Wochen vorher per
        E-Mail mit. Der Partner kann bis zum Inkrafttreten kündigen; bereits verdiente Vergütung bleibt unberührt.
      </p>

      <h2>§ 10 Anwendbares Recht und Gerichtsstand</h2>
      <p>
        (1) Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Ist der Partner Verbraucher, bleiben
        die zwingenden Schutzvorschriften des Staates, in dem er seinen gewöhnlichen Aufenthalt hat, unberührt.
      </p>
      <p>(2) Ist der Partner Unternehmer, ist Gerichtsstand {LEGAL.jurisdictionCourt} (Deutschland).</p>
      <p>(3) Sollten einzelne Bestimmungen unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.</p>
    </LegalPage>
  );
}
