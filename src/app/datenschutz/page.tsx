import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Email } from "@/components/legal/email";
import { LegalPage } from "@/components/legal/legal-page";
import { LEGAL, legal, operatorLine, termsDate } from "@/config/legal";

export const metadata: Metadata = pageMeta({
  title: "Datenschutzerklärung",
  description: "Wie handwerker2go personenbezogene Daten verarbeitet: Konto, Buchungen, Zahlung über Stripe, Cookies, Speicherdauer und deine Rechte.",
  path: "/datenschutz",
});

/**
 * Datenschutzerklärung nach Art. 13 DSGVO. Beschreibt nur Verarbeitungen, die tatsächlich stattfinden.
 * Offene Prüfpunkte: docs/RECHTLICHE-PRUEFUNGEN.md. Nicht genutzte Dienste (z. B. Kartendienste, Analyse) nicht aufnehmen.
 */
const th = "px-4 py-3 text-left align-bottom";
const td = "px-4 py-3 align-top";

export default function Page() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <p>Stand: {termsDate()}</p>

      <h2>1. Verantwortlicher</h2>
      <p>
        {operatorLine()}
        <br />
        E-Mail: <Email />, Telefon: {legal.phone}
      </p>
      <p>Einen Datenschutzbeauftragten haben wir nicht benannt. Für alle Fragen zum Datenschutz erreichst du uns unter <Email />.</p>
      <p>Kontaktstelle nach Art. 11 und 12 DSA: {LEGAL.dsaContactEmail} (Deutsch, Englisch), siehe auch <Link href="/kontakt-dsa" className="underline">Kontaktstelle (DSA)</Link>.</p>

      <h2>2. Überblick</h2>
      <p>
        handwerker2go ist ein Online-Marktplatz: Du findest dort selbstständige Handwerksbetriebe, siehst ihre freien Termine und
        buchst sie direkt. Den Vertrag über die Handwerkerleistung schließt du mit dem Betrieb, nicht mit uns. Wir verarbeiten
        personenbezogene Daten nur, soweit das für den Betrieb der Website, die Vermittlung zwischen dir und den Betrieben, die
        Abrechnung mit den Betrieben und die Erfüllung gesetzlicher Pflichten nötig ist. Wir setzen keine Analyse- oder
        Werbedienste ein und erstellen keine Nutzungsprofile.
      </p>

      <h2>3. Aufruf der Website und Server-Protokolle</h2>
      <p>
        Beim Aufruf der Website verarbeiten wir technisch notwendige Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite,
        übertragene Datenmenge, Referrer-URL, Browser und Betriebssystem. Zweck ist die Auslieferung der Website, die Abwehr von
        Angriffen und die Fehleranalyse. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist ein
        sicherer und stabiler Betrieb der Website. Unsere Server-Protokolle werden nach 14 Tagen automatisch gelöscht.
      </p>
      <p>
        <strong>Schutz vor Bots:</strong> Unsere Formulare für Anmeldung, Registrierung, Passwort-Reset, Empfehlungsprogramm und
        Meldungen von Inhalten schützen wir doppelt. Erstens mit einer kleinen Rechenaufgabe, die dein Browser unsichtbar im
        Hintergrund löst (Verfahren „ALTCHA“, auf unserem eigenen Server, ohne Cookies). Gespeichert wird nur, dass eine Lösung
        schon verwendet wurde, bis die Aufgabe nach 30 Minuten abläuft. Zweitens mit „Turnstile“ von Cloudflare (Cloudflare, Inc.,
        siehe Abschnitt 5): Auf diesen Formularseiten lädt dein Browser ein Skript von Cloudflare, das technische Merkmale
        deines Browsers und Geräts sowie deine IP-Adresse prüft, um Menschen von Bots zu unterscheiden. Meist merkst du davon
        nichts; nur bei Verdacht erscheint ein Kästchen zum Anklicken. Turnstile setzt keine Cookies für Werbung oder
        Tracking. Cloudflare verarbeitet diese Daten in unserem Auftrag (Art. 28 DSGVO). Rechtsgrundlage ist Art. 6 Abs. 1
        lit. f DSGVO; unser berechtigtes Interesse ist der Schutz vor automatisierten Massen-Registrierungen und Angriffen auf
        Konten. Für den Zugriff auf deinen Browser gilt § 25 Abs. 2 Nr. 2 TDDDG, weil er für den von dir gewünschten Dienst
        (Anmeldung, Registrierung) unbedingt erforderlich ist. Zur Übermittlung in die USA siehe Abschnitt 18.
      </p>

      <h2>4. Hosting</h2>
      <p>
        Website und Datenbank laufen auf einem Server der Hostinger International Ltd. in einem Rechenzentrum in Frankfurt am
        Main, Deutschland. Hostinger verarbeitet die Daten in unserem Auftrag (Art. 28 DSGVO). Hostinger setzt
        Unterauftragsverarbeiter ein, darunter Anbieter mit Sitz in den USA (z. B. Cloudflare, Inc.); zur Übermittlung siehe
        Abschnitt 18.
      </p>

      <h2>5. Cloudflare</h2>
      <p>
        Alle Aufrufe der Website laufen über das Netzwerk der Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA.
        Cloudflare schützt die Website vor Angriffen, liefert sie schnell aus und verwaltet unsere Domain. Dabei verarbeitet
        Cloudflare die Verbindungsdaten aus Abschnitt 3. Über die Funktion „Network Error Logging“ sammelt Cloudflare außerdem
        technische Fehlerberichte zu fehlgeschlagenen Verbindungen. Zusätzlich speichern wir verschlüsselte Datensicherungen bei
        Cloudflare in der Europäischen Union (Abschnitt 14). Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes
        Interesse ist ein sicherer, schneller und ausfallsicherer Betrieb. Cloudflare verarbeitet die Daten in unserem Auftrag
        (Art. 28 DSGVO). Zur Übermittlung in die USA siehe Abschnitt 18.
      </p>

      <h2 id="cookies">6. Cookies und Speicher im Browser</h2>
      <p>
        Technisch notwendig ist nur ein Cookie, das wir setzen, wenn du dich anmeldest. Statistik-Cookies von Google Analytics
        setzen wir nur, wenn du im Banner auf „Akzeptieren“ klickst (Abschnitt 6a). Deine Wahl speichern wir im Speicher deines
        Browsers (Local Storage, Eintrag „h2g.consent“, 12 Monate), damit das Banner nicht bei jedem Besuch erscheint. Marketing-
        oder Werbe-Cookies setzen wir nicht. Über „Cookie-Einstellungen“ unten auf jeder Seite kannst du deine Wahl jederzeit
        ändern.
      </p>
      <div className="overflow-x-auto rounded-panel card-chunky bg-white">
        <table className="table-clean table-stack w-full sm:min-w-[640px] border-collapse text-[14px] leading-snug">
          <thead>
            <tr>
              <th className={th}>Name</th><th className={th}>Anbieter</th><th className={th}>Zweck</th>
              <th className={th}>Laufzeit</th><th className={th}>Notwendig</th><th className={th}>Rechtsgrundlage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Name" className={`${td} break-all`}>__Secure-better-auth.session_token</td>
              <td data-label="Anbieter" className={td}>handwerker2go</td>
              <td data-label="Zweck" className={td}>Hält dich nach der Anmeldung angemeldet</td>
              <td data-label="Laufzeit" className={td}>bis zur Abmeldung, höchstens 30 Tage</td>
              <td data-label="Notwendig" className={td}>ja</td>
              <td data-label="Rechtsgrundlage" className={td}>§ 25 Abs. 2 Nr. 2 TDDDG; Art. 6 Abs. 1 lit. b DSGVO</td>
            </tr>
            <tr>
              <td data-label="Name" className={`${td} break-all`}>h2g.consent (Local Storage)</td>
              <td data-label="Anbieter" className={td}>handwerker2go</td>
              <td data-label="Zweck" className={td}>Merkt sich deine Wahl im Cookie-Banner</td>
              <td data-label="Laufzeit" className={td}>12 Monate</td>
              <td data-label="Notwendig" className={td}>ja</td>
              <td data-label="Rechtsgrundlage" className={td}>§ 25 Abs. 2 Nr. 2 TDDDG; Art. 6 Abs. 1 lit. c DSGVO i. V. m. Art. 7 Abs. 1 DSGVO</td>
            </tr>
            <tr>
              <td data-label="Name" className={`${td} break-all`}>_ga, _ga_V8RNY86L7S</td>
              <td data-label="Anbieter" className={td}>Google (Google Analytics)</td>
              <td data-label="Zweck" className={td}>Unterscheidet Besucher und Besuche für die Statistik</td>
              <td data-label="Laufzeit" className={td}>bis 14 Monate</td>
              <td data-label="Notwendig" className={td}>nein, nur mit Einwilligung</td>
              <td data-label="Rechtsgrundlage" className={td}>§ 25 Abs. 1 TDDDG; Art. 6 Abs. 1 lit. a DSGVO</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Zum Bezahlen leiten wir dich auf eine Bezahlseite von Stripe weiter. Dort gelten die Hinweise von Stripe zu Cookies
        (stripe.com/de/privacy). Skripte anderer Anbieter laden wir nur in zwei Fällen: den Bot-Schutz Turnstile von Cloudflare
        auf den Formularseiten für Anmeldung und Registrierung (Abschnitt 3) und, nur mit deiner Einwilligung, den Google Tag
        Manager mit Google Analytics (Abschnitt 6a). Unsere Schriften liegen auf unserem eigenen Server.
      </p>

      <h2 id="analytics">6a. Statistik mit Google Analytics</h2>
      <p>
        Wenn du im Cookie-Banner auf „Akzeptieren“ klickst, laden wir den Google Tag Manager und darüber Google Analytics 4 der
        Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Vorher wird nichts von Google geladen. Google
        Analytics setzt Cookies (siehe Tabelle) und erfasst, welche Seiten du aufrufst, wie lange, von welcher Seite du kommst,
        ungefähre Region, Gerät, Browser und Bildschirmgröße sowie einzelne Schritte wie Suche, gesendete Anfrage oder
        Registrierung. IP-Adressen speichert Google Analytics 4 nicht; Namen, E-Mail-Adressen oder Inhalte von Nachrichten
        übermitteln wir nicht. Werbefunktionen, Google Signals und die Weitergabe an Google Ads sind abgeschaltet
        (Consent Mode: nur „analytics_storage“ wird erlaubt). Zweck ist, zu verstehen, wie die Website genutzt wird, und sie zu
        verbessern. Rechtsgrundlage ist deine Einwilligung (§ 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a DSGVO). Du kannst sie
        jederzeit mit Wirkung für die Zukunft über „Cookie-Einstellungen“ unten auf jeder Seite widerrufen; dann löschen wir die
        Analytics-Cookies in deinem Browser. Google verarbeitet die Daten in unserem Auftrag (Art. 28 DSGVO); die Daten werden
        nach 14 Monaten gelöscht. Zur möglichen Übermittlung in die USA siehe Abschnitt 18. Mehr bei Google:
        policies.google.com/privacy.
      </p>

      <h2>7. Kundenkonto</h2>
      <p>
        Für ein Kundenkonto verarbeiten wir Name, E-Mail-Adresse, Passwort (nur verschlüsselt als Hash gespeichert), freiwillig
        deine Telefonnummer und den Zeitpunkt, zu dem du den AGB zugestimmt hast. Nach der Registrierung schicken wir dir eine
        E-Mail, mit der du deine Adresse bestätigst. Zweck ist die Bereitstellung des Kontos und die Abwicklung deiner Buchungen;
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Die Kontodaten speichern wir, bis du dein Konto löschen lässt; danach
        gelten nur noch die Fristen aus Abschnitt 16.
      </p>
      <p>
        <strong>Anmelden mit Google:</strong> Statt mit Passwort kannst du dich mit deinem Google-Konto anmelden. Dann leiten wir
        dich zu Google weiter (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Google bestätigt uns deine
        Identität und übermittelt Name, E-Mail-Adresse, ob die Adresse bestätigt ist, eine Google-Kennung und dein Profilbild.
        Dein Google-Passwort erfahren wir nicht. Gibt es zu der E-Mail-Adresse noch kein Konto, legen wir ein Kundenkonto an;
        gibt es eins, verknüpfen wir es. Für die Anmeldung bei Google selbst ist Google verantwortlich; es gilt die
        Datenschutzerklärung von Google (policies.google.com/privacy). Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, da du die
        Anmeldung über Google selbst wählst. Die Verknüpfung speichern wir, bis du dein Konto löschen lässt. Zur möglichen
        Übermittlung in die USA siehe Abschnitt 18.
      </p>

      <h2>8. Konto für Handwerksbetriebe</h2>
      <p>
        Für die Registrierung eines Betriebs verarbeiten wir Firmenname, Rechtsform, Anschrift, Ansprechperson, E-Mail-Adresse,
        Telefonnummer, Passwort (als Hash), freiwillig die USt-IdNr., die angebotenen Sparten und Leistungen mit Preisen,
        Einsatzgebiet, Arbeitszeiten, Beschreibung, Logo und einen gewerblichen Nachweis. Den Nachweis sieht nur unser Prüfteam;
        er wird nicht veröffentlicht. Wir löschen ihn 6 Monate nach einer Ablehnung, sonst mit dem Betriebskonto. Zweck ist die Prüfung und Freischaltung, das öffentliche Profil, die Terminplanung und die
        Abrechnung; Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Öffentlich sichtbar sind nur Profilangaben, Leistungen,
        Preise und Bewertungen des Betriebs.
      </p>
      <p>
        Zur steuerlichen Abrechnung verarbeiten wir außerdem den Steuerstatus, die USt-IdNr. einschließlich des Ergebnisses der
        Prüfung über das EU-System VIES (Name, Anschrift, Prüfnummer, Zeitpunkt) oder, ohne USt-IdNr., Steuernummer,
        Gewerbeanmeldung, Eintragung in die Handwerksrolle und die Unternehmer-Erklärung sowie die Anfahrtskosten. Rechtsgrundlage
        ist Art. 6 Abs. 1 lit. b und c DSGVO. Abrechnungsrelevante Nachweise bewahren wir 9 Jahre auf (Abschnitt 16).
      </p>

      <h2>8a. Empfehlungsprogramm</h2>
      <p>
        Für Empfehlungspartner verarbeiten wir Name, optional Firma und Telefonnummer, E-Mail-Adresse, Passwort (als Hash), für die
        Auszahlung Kontoinhaber, IBAN, Anschrift, Steuerstatus und gegebenenfalls die USt-IdNr. sowie die Zahl der Aufrufe des
        Empfehlungslinks, die zugeordneten Betriebe, deren vergütungsfähige Auftragsumsätze und die Auszahlungen. Zweck ist die
        Durchführung des Programms; Rechtsgrundlage ist Art. 6 Abs. 1 lit. b und c DSGVO. Der Empfehlungslink setzt kein Cookie; der
        Code wird nur in der Adresse der Seite weitergegeben. Empfehlungspartner sehen von ihren Betrieben nur Firmenname, Status
        und Vergütungszeitraum. Abrechnungsdaten bewahren wir 10 Jahre auf.
      </p>

      <h2>9. Terminsuche, Buchungen und Angebotsanfragen</h2>
      <p>
        Für die Suche verarbeiten wir Leistung, Postleitzahl oder Ort, Tag und Uhrzeit. Diese Suchangaben speichern wir nicht
        dauerhaft. Die Entfernung berechnen wir mit einer Postleitzahlen-Datenbank auf unserem eigenen Server, ohne externe
        Kartendienste.
      </p>
      <p>
        Wenn du buchst oder ein Angebot annimmst, speichern wir Leistung, Termin, Einsatzadresse, Name, E-Mail-Adresse, deine
        Hinweise und Beschreibung, freiwillig hochgeladene Fotos und, falls nötig,
        deine Erklärung zum Beginn der Leistung vor Ablauf der Widerrufsfrist mit Zeitpunkt. Zweck ist die Vermittlung und
        Abwicklung des Auftrags; Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.
      </p>
      <p>
        <b>Anfragen und Nachrichten:</b> Stellst du eine Anfrage oder schreibst du einem Betrieb, speichern wir Leistung,
        Postleitzahl, Wunschtermin, deine Nachrichten und Fotos sowie Zeitpunkte des Sendens und Lesens. Der Betrieb sieht deine
        Nachrichten, Fotos, deinen Vornamen mit dem ersten Buchstaben des Nachnamens und die Postleitzahl. Telefonnummern,
        E-Mail-Adressen und Links in Nachrichten blenden wir vor dem Speichern automatisch aus; dabei protokollieren wir nur, dass
        etwas ausgeblendet wurde, nicht den Inhalt. Zweck ist die Anbahnung und Abwicklung des Auftrags über die Plattform;
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, für das Ausblenden lit. f (Schutz vor Umgehung der Plattform). Über neue
        Nachrichten informieren wir per E-Mail. Nachrichten und Fotos löschen wir drei Jahre nach der letzten Nachricht, soweit
        sie nicht zu einer Buchung gehören, für die längere Aufbewahrungsfristen gelten.
      </p>
      <p>
        <b>Weitergabe an den Betrieb:</b> Den gebuchten Betrieb informieren wir mit Name, Einsatzadresse, Hinweisen, Beschreibung
        und Fotos, damit er den Auftrag ausführen kann. Deine Telefonnummer und E-Mail-Adresse geben wir nicht an den Betrieb
        weiter. Der Betrieb verarbeitet diese Daten als eigener
        Verantwortlicher für die Durchführung deines Vertrags mit ihm. Fragen zur Verarbeitung beim Betrieb richtest du an den
        Betrieb; seine Kontaktdaten stehen in der Buchungsbestätigung.
      </p>
      <p>
        <b>Widerruf:</b> Nutzt du die Online-Widerrufsfunktion oder stornierst du innerhalb der Widerrufsfrist, speichern wir Name,
        Vertragsangaben, E-Mail-Adresse, Zeitpunkt des Eingangs, IP-Adresse und die versandte Eingangsbestätigung als Nachweis. Wir
        geben diese Angaben an den Betrieb weiter. Rechtsgrundlage ist Art. 6 Abs. 1 lit. c DSGVO (§ 356a BGB) und lit. f
        (Nachweis). Speicherdauer wie Buchungsdaten.
      </p>

      <h2>10. Zahlung über Stripe</h2>
      <p>
        Zahlungen wickeln wir über Stripe ab (Stripe Payments Europe, Ltd., 1 Grand Canal Street Lower, Grand Canal Dock, Dublin,
        D02 H210, Irland). Du gibst deine Zahlungsdaten direkt auf einer Seite von Stripe ein, zum Beispiel für Karte, Apple Pay
        oder Google Pay. Wir erhalten keine vollständigen Karten- oder Kontodaten, sondern nur Zahlungsstatus, Betrag und
        Kennungen der Zahlung. Empfänger der Zahlung ist der gebuchte Betrieb; Stripe zahlt den Betrag an ihn aus und behält
        dabei unsere Provision ein. Erstattungen, zum Beispiel nach einer Stornierung, laufen ebenfalls über Stripe.
      </p>
      <p>
        Handwerksbetriebe richten für den Empfang von Zahlungen ein eigenes Konto bei Stripe ein. Dabei prüft Stripe Identität,
        Unternehmen und Bankverbindung. Diese Angaben erhebt Stripe direkt; wir erhalten nur den Status des Kontos. Die
        Mitgliedschaft der Betriebe und unsere Provisionsrechnungen rechnen wir ebenfalls über Stripe ab.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, für steuerliche Pflichten Art. 6 Abs. 1 lit. c DSGVO. Stripe verarbeitet
        Daten teils als unser Auftragsverarbeiter (Bereitstellung der Zahlungsdienste, Art. 28 DSGVO) und teils in eigener
        Verantwortung, insbesondere zur Betrugsprävention, zur Identitätsprüfung, zur Erfüllung gesetzlicher Pflichten (z. B.
        Geldwäscheprävention) und zur Verbesserung seiner Dienste; Grundlage ist die Datenverarbeitungsvereinbarung von Stripe. Bei
        Zahlungen für Handwerkerleistungen ist der gebuchte Betrieb Händler gegenüber Stripe. Einzelheiten: stripe.com/de/privacy.
      </p>

      <h2>11. Bewertungen</h2>
      <p>
        Bewerten kann nur, wer über handwerker2go gebucht hat und dessen Auftrag abgeschlossen ist. Wir speichern Sterne, Text,
        Datum und die Zuordnung zur Buchung. Öffentlich erscheinen Sterne, Text und Datum; deinen Nachnamen, deine Kontaktdaten und
        deine Adresse veröffentlichen wir nicht. Zweck ist die Information anderer Kundinnen und Kunden und die Echtheit der
        Bewertungen; Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Bewertungen speichern wir, solange das Profil des Betriebs
        besteht oder bis du sie löschen lässt.
      </p>
      <p>
        Um eine Bewertung bitten wir dich per E-Mail nur, wenn du bei der Buchung eingewilligt hast (Art. 6 Abs. 1 lit. a DSGVO,
        § 7 Abs. 2 Nr. 2 UWG). Du kannst die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, über den Link in jeder
        dieser E-Mails oder per E-Mail an uns. Abmeldungen speichern wir in einer Sperrliste, damit du keine weiteren Anfragen
        erhältst.
      </p>

      <h2>11a. Meldungen von Inhalten</h2>
      <p>
        Meldest du uns einen Inhalt, verarbeiten wir die Angaben aus der Meldung und, falls angegeben, Name und E-Mail-Adresse, um
        die Meldung zu prüfen und dir das Ergebnis mitzuteilen (Art. 6 Abs. 1 lit. c DSGVO in Verbindung mit Art. 16 DSA).
        Speicherdauer: 3 Jahre ab Ende des Jahres der Entscheidung.
      </p>

      <h2>12. E-Mails</h2>
      <p>
        Wir schicken dir E-Mails, die für dein Konto und deine Buchungen nötig sind, zum Beispiel zur Bestätigung deiner Adresse,
        Buchungsbestätigungen, Terminerinnerungen, Absagen und Erstattungen. Werbe-Newsletter verschicken wir nicht. Unsere Postfächer und der Versand
        laufen über Google Workspace der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland, die die Daten in
        unserem Auftrag verarbeitet (Art. 28 DSGVO). Wenn du uns schreibst, verarbeiten wir deine Angaben zur Bearbeitung deiner
        Anfrage (Art. 6 Abs. 1 lit. b DSGVO, sonst lit. f mit dem berechtigten Interesse, Anfragen zu beantworten).
      </p>

      <h2>13. Protokollierung von Änderungen</h2>
      <p>
        Wichtige Vorgänge wie Registrierungen, Freischaltungen, Buchungen, Stornierungen und Änderungen an Zahlungsdaten
        protokollieren wir mit Zeitpunkt und handelnder Person. Zweck ist die Aufklärung von Missbrauch und der Nachweis
        ordnungsgemäßer Abläufe; Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO, soweit Abrechnungen betroffen sind lit. c.
        Protokolleinträge bewahren wir höchstens 9 Jahre auf.
      </p>

      <h2>14. Datensicherung</h2>
      <p>
        Wir erstellen täglich verschlüsselte Sicherungskopien unserer Daten, auf unserem Server und bei Cloudflare in der
        Europäischen Union. Sicherungen werden höchstens 12 Monate aufbewahrt und danach automatisch gelöscht; so lange können
        gelöschte Daten noch in Sicherungen enthalten sein. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO in Verbindung mit
        Art. 32 DSGVO; unser berechtigtes Interesse ist der Schutz vor Datenverlust.
      </p>

      <h2>15. Meldepflichten für Plattformbetreiber (DAC7)</h2>
      <p>
        Plattformbetreiber in der EU können verpflichtet sein, Angaben zu Anbietern und deren Einnahmen an die Steuerbehörden zu
        melden (Richtlinie (EU) 2021/514, „DAC7“, in Malta umgesetzt durch S.L. 123.127). Sofern und sobald diese Pflicht für uns
        gilt, verarbeiten wir dafür Angaben zu den Handwerksbetrieben wie Name, Anschrift, Steuer- und Umsatzsteuer-Nummer,
        Bankverbindung und die über die Plattform erzielten Umsätze und melden sie an die maltesische Steuerbehörde.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. c DSGVO. Daten von Kundinnen und Kunden sind davon nicht betroffen.
      </p>

      <h2 id="speicherdauer">16. Speicherdauer</h2>
      <p>
        Wir speichern Daten nur so lange, wie wir sie für den jeweiligen Zweck brauchen oder gesetzlich aufbewahren müssen. Bei
        Buchungen geht das in Stufen: Während die Buchung läuft, brauchen wir alle Angaben. Nach dem Abschluss behalten wir die
        Angaben zur Buchung so lange, wie noch Ansprüche geltend gemacht werden können. Abrechnungsdaten bewahren wir länger auf,
        weil das Steuerrecht es verlangt. Danach löschen oder anonymisieren wir die Daten automatisch.
      </p>
      <div className="overflow-x-auto rounded-panel card-chunky bg-white">
        <table className="table-clean table-stack w-full sm:min-w-[720px] border-collapse text-[14px] leading-snug">
          <thead>
            <tr>
              <th className={th}>Datenkategorie</th><th className={th}>Zweck</th><th className={th}>Rechtsgrundlage</th>
              <th className={th}>Speicherdauer</th><th className={th}>Quelle</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Datenkategorie" className={td}>Laufende Buchung: alle Angaben zur Buchung</td>
              <td data-label="Zweck" className={td}>Vermittlung und Durchführung</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. b DSGVO</td>
              <td data-label="Speicherdauer" className={td}>solange die Buchung läuft und abgewickelt wird</td>
              <td data-label="Quelle" className={td}>Vertrag</td>
            </tr>
            <tr>
              <td data-label="Datenkategorie" className={td}>Buchungsdaten nach Abschluss: Kontaktdaten, Einsatzadresse, Beschreibung, Erklärung zum vorzeitigen Leistungsbeginn</td>
              <td data-label="Zweck" className={td}>Abwehr von Ansprüchen, etwa bei Stornierung, Erstattung, Rückbuchung (Chargeback) oder Beschwerde</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. f DSGVO</td>
              <td data-label="Speicherdauer" className={td}>3 Jahre ab Ende des Kalenderjahres, in dem die Buchung abgeschlossen wurde; bei einem anhängigen Streit bis zu dessen Erledigung zuzüglich der restlichen Verjährungsfrist</td>
              <td data-label="Quelle" className={td}>§§ 195, 199 BGB; Art. 6 Rom-I-Verordnung</td>
            </tr>
            <tr>
              <td data-label="Datenkategorie" className={td}>Anfragen und Nachrichten im Chat mit Fotos</td>
              <td data-label="Zweck" className={td}>Anbahnung und Abwicklung von Aufträgen, Nachweis bei Streit</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. b und f DSGVO</td>
              <td data-label="Speicherdauer" className={td}>3 Jahre nach der letzten Nachricht; bei einem anhängigen Streit bis zu dessen Erledigung</td>
              <td data-label="Quelle" className={td}>§§ 195, 199 BGB</td>
            </tr>
            <tr>
              <td data-label="Datenkategorie" className={td}>Abrechnungsdaten: Provisions- und Abo-Rechnungen, Belege zu Zahlungen, Auszahlungen und Provisionen, Buchhaltung</td>
              <td data-label="Zweck" className={td}>Gesetzliche Aufbewahrung</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. c DSGVO</td>
              <td data-label="Speicherdauer" className={td}>9 Jahre nach Abschluss des jeweiligen Vorgangs</td>
              <td data-label="Quelle" className={td}>Income Tax Management Act (Malta), Cap. 372, Art. 19 Abs. 5; umfasst VAT Act, Cap. 406, Art. 48 Abs. 4 und Commercial Code, Cap. 13, Art. 26</td>
            </tr>
            <tr>
              <td data-label="Datenkategorie" className={td}>Meldedaten zu Handwerksbetrieben (DAC7), soweit die Meldepflicht für uns gilt</td>
              <td data-label="Zweck" className={td}>Erfüllung von Meldepflichten</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. c DSGVO</td>
              <td data-label="Speicherdauer" className={td}>mindestens 5 Jahre ab Ende des betreffenden Jahres; soweit zugleich Steuerunterlagen, 9 Jahre</td>
              <td data-label="Quelle" className={td}>S.L. 123.127 (Malta), Reg. 13(12)(i)</td>
            </tr>
            <tr>
              <td data-label="Datenkategorie" className={td}>Fotos und Freitext aus Angebotsanfragen</td>
              <td data-label="Zweck" className={td}>Vorbereitung und Durchführung des Auftrags</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. b DSGVO; Datenminimierung (Art. 5 Abs. 1 lit. e DSGVO)</td>
              <td data-label="Speicherdauer" className={td}>12 Monate nach Abschluss der Buchung; bei einem anhängigen Streit wie Buchungsdaten</td>
              <td data-label="Quelle" className={td}>keine gesetzliche Mindestfrist</td>
            </tr>
            <tr>
              <td data-label="Datenkategorie" className={td}>Gewerbenachweise von Handwerksbetrieben</td>
              <td data-label="Zweck" className={td}>Prüfung und Nachweis der Freischaltung</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. b DSGVO</td>
              <td data-label="Speicherdauer" className={td}>bis zur Löschung des Betriebskontos; bei Ablehnung 6 Monate nach der Entscheidung</td>
              <td data-label="Quelle" className={td}>Vertrag</td>
            </tr>
            <tr>
              <td data-label="Datenkategorie" className={td}>Inhalte versendeter E-Mails (Buchungsbestätigungen, Hinweise)</td>
              <td data-label="Zweck" className={td}>Nachweis über Benachrichtigungen, Abwehr von Ansprüchen</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. f DSGVO</td>
              <td data-label="Speicherdauer" className={td}>3 Jahre ab Ende des Kalenderjahres, in dem die E-Mail versendet wurde</td>
              <td data-label="Quelle" className={td}>§§ 195, 199 BGB</td>
            </tr>
            <tr>
              <td data-label="Datenkategorie" className={td}>Server-Protokolle</td>
              <td data-label="Zweck" className={td}>Sicherer und stabiler Betrieb</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. f DSGVO</td>
              <td data-label="Speicherdauer" className={td}>14 Tage</td>
              <td data-label="Quelle" className={td}>berechtigtes Interesse</td>
            </tr>
            <tr>
              <td data-label="Datenkategorie" className={td}>Widerrufserklärungen und Eingangsbestätigungen</td>
              <td data-label="Zweck" className={td}>Nachweis nach § 356a BGB</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. c, f DSGVO</td>
              <td data-label="Speicherdauer" className={td}>3 Jahre ab Ende des Kalenderjahres</td>
              <td data-label="Quelle" className={td}>§§ 195, 199 BGB</td>
            </tr>
            <tr>
              <td data-label="Datenkategorie" className={td}>Unternehmer-Nachweise und VIES-Ergebnisse</td>
              <td data-label="Zweck" className={td}>steuerlicher Nachweis</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. c DSGVO</td>
              <td data-label="Speicherdauer" className={td}>9 Jahre nach Abschluss des Vorgangs</td>
              <td data-label="Quelle" className={td}>ITMA Cap. 372 Art. 19(5)</td>
            </tr>
            <tr>
              <td data-label="Datenkategorie" className={td}>Meldungen von Inhalten</td>
              <td data-label="Zweck" className={td}>DSA</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. c DSGVO</td>
              <td data-label="Speicherdauer" className={td}>3 Jahre ab Ende des Kalenderjahres</td>
              <td data-label="Quelle" className={td}>Art. 16, 17 DSA</td>
            </tr>
            <tr>
              <td data-label="Datenkategorie" className={td}>Kontodaten von Kunden und Betrieben</td>
              <td data-label="Zweck" className={td}>Bereitstellung des Kontos</td>
              <td data-label="Rechtsgrundlage" className={td}>Art. 6 Abs. 1 lit. b DSGVO</td>
              <td data-label="Speicherdauer" className={td}>bis zur Löschung des Kontos; danach nur die Fristen der übrigen Zeilen</td>
              <td data-label="Quelle" className={td}>Vertrag</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Ist zu einer Buchung ein Streit anhängig, etwa eine Rückbuchung, eine Beschwerde oder ein Verfahren, bewahren wir
        Buchungsdaten, Fotos und Texte bis zur Erledigung und danach für die restliche Verjährungsfrist auf. Ansprüche wegen
        Mängeln an der Handwerkerleistung richtest du an den Betrieb, der dein Vertragspartner ist. Nach Ablauf der Fristen bleibt
        von einer Buchung nur der Teil gespeichert, den wir für die Abrechnung brauchen (Buchungsnummer, Datum, Betrag,
        Provision, Betrieb).
      </p>

      <h2>17. Empfänger</h2>
      <p>
        Personenbezogene Daten erhalten nur: der von dir gebuchte Betrieb (Abschnitt 9), Stripe (Abschnitt 10, teils als
        Auftragsverarbeiter, teils als eigener Verantwortlicher), unsere
        Dienstleister Hostinger, Cloudflare und Google, die in unserem Auftrag handeln (Abschnitte 4, 5 und 12), Google bei der Anmeldung mit Google (Abschnitt 7) und, nur mit deiner Einwilligung, für Google Analytics (Abschnitt 6a), sowie Behörden,
        wenn wir gesetzlich dazu verpflichtet sind (Abschnitt 15). Wir verkaufen keine Daten.
      </p>

      <h2>18. Übermittlung in Drittländer</h2>
      <p>
        Eine Übermittlung in die USA ist bei Cloudflare, Stripe und Google möglich. Diese Anbieter sind nach dem EU-US Data
        Privacy Framework zertifiziert, für das ein Angemessenheitsbeschluss der EU-Kommission besteht (Art. 45 DSGVO). Ergänzend
        sehen ihre Verträge die Standardvertragsklauseln der EU-Kommission vor (Art. 46 Abs. 2 lit. c DSGVO). Das gilt auch für
        Unterauftragsverarbeiter von Hostinger in den USA.
      </p>

      <h2>19. Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der
        Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Soweit wir Daten auf Grundlage einer Einwilligung verarbeiten,
        kannst du sie jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO).
      </p>
      <p>
        <b>Widerspruchsrecht (Art. 21 DSGVO):</b> Soweit wir Daten auf Grundlage berechtigter Interessen verarbeiten (Art. 6
        Abs. 1 lit. f DSGVO), kannst du aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen.
        Wir verarbeiten die Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen oder die
        Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.
      </p>
      <p>
        Eine automatisierte Entscheidung, die dir gegenüber rechtliche Wirkung entfaltet oder dich ähnlich erheblich
        beeinträchtigt (Art. 22 DSGVO), findet nicht statt. Die Reihenfolge der Suchergebnisse berechnen wir automatisch nach
        festen Kriterien; sie ist auf der Seite <Link href="/ranking" className="underline">So sortieren wir</Link> erklärt.
      </p>
      <p>Für alle Anliegen genügt eine E-Mail an <Email />.</p>

      <h2>20. Beschwerde bei einer Aufsichtsbehörde</h2>
      <p>
        Du kannst dich bei einer Datenschutz-Aufsichtsbehörde beschweren. Für uns zuständig ist das Office of the Information and
        Data Protection Commissioner in Malta (idpc.org.mt). Du kannst dich auch an die Aufsichtsbehörde an deinem Wohnort oder
        Arbeitsplatz wenden, in Hamburg etwa an den Hamburgischen Beauftragten für Datenschutz und Informationsfreiheit.
      </p>

      <h2>21. Änderungen</h2>
      <p>
        Wir passen diese Datenschutzerklärung an, wenn sich unsere Website oder die eingesetzten Dienste ändern. Es gilt die
        jeweils hier veröffentlichte Fassung.
      </p>
    </LegalPage>
  );
}
