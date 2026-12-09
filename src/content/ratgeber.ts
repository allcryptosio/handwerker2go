/**
 * Ratgeber-Artikel (SEO). Ton: locker, direkt, per du. Keine erfundenen Preise oder Statistiken:
 * Kosten erklären wir über Kostentreiber, Fakten nur mit belastbarer Grundlage.
 */
export interface ArticleSection {
  h2: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
  tip?: string;
}

export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  kicker: string;
  categorySlug: string;
  /** Leistung für den Buchungs-Button (Kurzname aus dem Katalog) */
  service: { slug: string; label: string };
  image: string;
  imageAlt: string;
  readingMinutes: number;
  published: string;
  updated: string;
  intro: string[];
  takeaways: string[];
  sections: ArticleSection[];
  faq: { q: string; a: string }[];
}

export const articles: Article[] = [
  {
    slug: "ueber-handwerker2go",
    title: "Über handwerker2go: Wir machen Handwerker-Buchen so einfach wie Essen bestellen",
    metaTitle: "Über uns: Handwerker einfach online buchen",
    description:
      "Warum es handwerker2go gibt: Wir machen das Leben einfacher. Geprüfte Handwerker in Hamburg finden, freie Termine in Echtzeit sehen, online buchen.",
    kicker: "Über uns",
    categorySlug: "",
    service: { slug: "", label: "Freien Handwerker finden" },
    image: "vertrauen-uebergabe.webp",
    imageAlt: "Handwerker übergibt einer Kundin den erledigten Auftrag",
    readingMinutes: 5,
    published: "2026-11-20",
    updated: "2026-11-20",
    intro: [
      "Essen bestellen dauert zwei Minuten. Ein Taxi kommt per App. Aber wenn zu Hause die Lampe angeschlossen, der Schrank aufgebaut oder der Keller entrümpelt werden muss, fängt die Suche plötzlich wieder an wie vor zwanzig Jahren: Telefonnummern raussuchen, Mailbox, Rückrufbitte, warten, nochmal anrufen.",
      "Genau das wollen wir ändern. handwerker2go ist eine Plattform, auf der du geprüfte Handwerksbetriebe in deiner Nähe findest, ihre freien Termine in Echtzeit siehst und direkt online buchst. Unser Ziel ist simpel: Wir wollen das Leben der Menschen einfacher machen. Für die, die einen Handwerker brauchen, und für die, die einer sind.",
    ],
    takeaways: [
      "handwerker2go verbindet Kundinnen und Kunden mit geprüften Handwerksbetrieben in ihrer Nähe.",
      "Du siehst nur Betriebe, die zu deinem Wunschtermin wirklich Zeit haben, berechnet in Echtzeit.",
      "Wir starten in Hamburg und wollen Schritt für Schritt in ganz Deutschland verfügbar sein.",
    ],
    sections: [
      {
        h2: "Das Problem: Handwerker finden kostet Nerven",
        paragraphs: [
          "Kennst du das? Du brauchst nur jemanden, der eine Stunde vorbeikommt. Trotzdem telefonierst du einen halben Tag hinterher. Der erste Betrieb ist ausgebucht, der zweite meldet sich nie, der dritte kann „irgendwann nächsten Monat“. Und was es am Ende kostet, erfährst du oft erst, wenn die Rechnung kommt.",
          "Auf der anderen Seite sitzen Handwerksbetriebe, die eigentlich arbeiten wollen, statt Telefonate zu führen, Angebote für Kleinaufträge zu schreiben und Termine in drei Kalendern zu jonglieren. Gute Betriebe haben oft Lücken im Kalender, die niemand sieht, weil es keinen einfachen Weg gibt, sie zu zeigen.",
          "Beide Seiten verlieren Zeit. Das ist der Punkt, an dem wir ansetzen.",
        ],
      },
      {
        h2: "Unsere Idee: Handwerker online buchen, in Echtzeit",
        paragraphs: [
          "Bei handwerker2go wählst du vier Dinge: die Leistung, deinen Ort, den Tag und die Uhrzeit oder ein Zeitfenster. Danach rechnen wir live aus den Kalendern der Betriebe aus, wer dann wirklich kann. Dabei berücksichtigen wir Arbeitszeiten, Urlaub, bereits gebuchte Aufträge, die Dauer der Leistung, die Anfahrt zu dir und eine Pufferzeit zwischen zwei Terminen.",
          "Du siehst also keine lange Liste mit Telefonnummern, sondern nur Betriebe, die zu deinem Wunschtermin tatsächlich Zeit haben. Ein Klick auf „Jetzt buchen“, Adresse und Hinweise eintragen, bei Festpreis-Leistungen sicher online bezahlen, fertig. Die Bestätigung kommt per E-Mail, und der Termin steht sofort im Kalender des Betriebs. Doppelte Buchungen schließt unser System technisch aus.",
        ],
        tip: "Du bist flexibel? Wähl statt einer festen Uhrzeit ein Zeitfenster, zum Beispiel 10 bis 12 Uhr. Dann findest du oft mehr freie Betriebe.",
      },
      {
        h2: "Was uns wichtig ist",
        list: [
          "Klarheit beim Preis: Viele Leistungen haben einen Festpreis, den du vor der Buchung siehst. Bei größeren Projekten beschreibst du den Auftrag im Chat, schickst Fotos und bekommst ein Angebot.",
          "Geprüfte Betriebe: Jeder Betrieb reicht einen gewerblichen Nachweis ein, bevor wir ihn freischalten.",
          "Echte Bewertungen: Bewerten kann nur, wer über handwerker2go gebucht hat und dessen Auftrag abgeschlossen ist.",
          "Faire Reihenfolge: Wie wir Betriebe sortieren, erklären wir offen. Bezahlte Platzierungen gibt es nicht.",
          "Sichere Zahlung: Du zahlst über unseren Zahlungsdienstleister Stripe, das Geld geht direkt an den Betrieb. Bis 24 Stunden vor dem Termin kannst du kostenlos stornieren.",
        ],
      },
      {
        h2: "Einfacher auch für Handwerksbetriebe",
        paragraphs: [
          "Ein Marktplatz funktioniert nur, wenn er für beide Seiten fair ist. Betriebe legen bei uns ihre Leistungen, Preise, Arbeitszeiten und freien Tage selbst fest. Neue Buchungen landen automatisch im Kalender, inklusive Adresse, Hinweisen und Fotos vom Auftrag. Statt Telefon-Pingpong gibt es planbare Aufträge in der Nähe.",
          "In den ersten Monaten zahlen Betriebe keine Grundgebühr, sondern nur eine Provision auf erfolgreich abgeschlossene Buchungen. Die Auszahlung läuft über Stripe direkt auf das Konto des Betriebs. So bleibt mehr Zeit für das, was Handwerkerinnen und Handwerker am besten können: ihr Handwerk.",
        ],
      },
      {
        h2: "Gestartet in Hamburg, gedacht für ganz Deutschland",
        paragraphs: [
          "Wir beginnen in Hamburg, von Altona bis Wandsbek, von Eimsbüttel bis Harburg. Hier bauen wir ein Netz aus Betrieben für die Leistungen auf, die im Alltag am häufigsten gebraucht werden: Entrümpelung, Möbelmontage, Wandmontage, Elektriker, Sanitär, Maler, Umzugshilfe und Gartenpflege.",
          "Unser Ziel ist es, Schritt für Schritt in weiteren Städten verfügbar zu sein. Die Technik dafür steht: Die Suche funktioniert mit jeder deutschen Postleitzahl, und jeder Betrieb legt sein eigenes Einsatzgebiet fest.",
        ],
      },
      {
        h2: "Unser Versprechen",
        paragraphs: [
          "Wir werden nicht jeden Handwerkermangel lösen. Aber wir können dafür sorgen, dass du keinen halben Tag mehr am Telefon verbringst, dass du vorher weißt, worauf du dich einlässt, und dass gute Betriebe von dir gefunden werden. Weniger Stress, mehr erledigt. Dafür gibt es handwerker2go.",
          "Du hast Ideen, Lob oder Kritik? Schreib uns an info@handwerker2go.com. Wir lesen jede Nachricht.",
        ],
      },
    ],
    faq: [
      {
        q: "Was ist handwerker2go?",
        a: "Eine Online-Plattform, auf der du geprüfte Handwerksbetriebe in deiner Nähe findest, freie Termine in Echtzeit siehst und direkt buchst. Der Vertrag über die Leistung kommt mit dem Betrieb zustande.",
      },
      {
        q: "Kostet die Nutzung für Kundinnen und Kunden etwas?",
        a: "Nein. Suchen und Buchen ist kostenlos. Du zahlst nur den Preis des Betriebs für die gebuchte Leistung.",
      },
      {
        q: "In welchen Städten gibt es handwerker2go?",
        a: "Wir starten in Hamburg. Weitere Städte sollen nach und nach folgen.",
      },
      {
        q: "Wie werde ich als Handwerksbetrieb Teil von handwerker2go?",
        a: "Über „Als Handwerker anmelden“ registrierst du deinen Betrieb und lädst einen gewerblichen Nachweis hoch. Nach unserer Prüfung schaltest du deine Leistungen und Termine frei.",
      },
    ],
  },
  {
    slug: "lampe-anschliessen-elektriker",
    title: "Lampe anschließen: Selbst machen oder Elektriker holen?",
    metaTitle: "Lampe anschließen: Selbst oder Elektriker?",
    description:
      "Neue Deckenlampe? Was du bei Lampen selbst machen darfst, wann ein Elektriker ran muss und wie du in Hamburg schnell einen Termin bekommst.",
    kicker: "Elektro",
    categorySlug: "elektriker",
    service: { slug: "lampe-anschliessen", label: "Elektriker buchen" },
    image: "projekt-lampe-anschliessen.webp",
    imageAlt: "Elektriker schließt eine Deckenleuchte an",
    readingMinutes: 5,
    published: "2026-11-20",
    updated: "2026-11-20",
    intro: [
      "Die neue Lampe ist da, sieht mega aus, und an der Decke hängen drei Kabel. Viele denken jetzt: „Kriege ich hin, gibt doch Videos.“ Kann klappen, muss aber nicht.",
      "Strom verzeiht keine Fehler. Hier liest du, was rechtlich gilt, welche Sicherheitsregeln Profis immer einhalten und wann du lieber jemanden holst, der das jeden Tag macht.",
    ],
    takeaways: [
      "Arbeiten an der Elektroanlage sind Sache von Elektrofachbetrieben.",
      "Profis arbeiten nach den fünf Sicherheitsregeln, bevor sie ein Kabel anfassen.",
      "Eine Lampe anzuschließen dauert für einen Elektriker meist unter einer Stunde.",
    ],
    sections: [
      {
        h2: "Was sagt das Gesetz?",
        paragraphs: [
          "Die Niederspannungsanschlussverordnung (NAV) regelt in § 13, dass Arbeiten an der elektrischen Anlage hinter dem Hausanschluss nur ein Installationsunternehmen machen darf, das im Installateurverzeichnis eines Netzbetreibers eingetragen ist. Gemeint ist zum Beispiel, eine Anlage neu zu errichten, zu erweitern oder zu ändern, etwa eine neue Steckdose oder einen neuen Lichtauslass.",
          "Eine Lampe an einem vorhandenen Anschluss zu tauschen, machen viele selbst. Trotzdem gilt: Wenn dabei etwas schiefgeht, haftest du, und auch mit der Versicherung kann es Ärger geben. Wer unsicher ist, holt einen Profi.",
        ],
      },
      {
        h2: "Die 5 Sicherheitsregeln der Elektriker",
        paragraphs: ["Elektrofachkräfte arbeiten nach den fünf Sicherheitsregeln aus der Norm DIN VDE 0105-100, und zwar in dieser Reihenfolge:"],
        ordered: true,
        list: [
          "Freischalten: Sicherung raus bzw. Sicherungsautomat aus",
          "Gegen Wiedereinschalten sichern: Sicherungskasten markieren oder abschließen",
          "Spannungsfreiheit feststellen: mit einem zweipoligen Spannungsprüfer, nicht mit dem Phasenprüfer-Schraubendreher",
          "Erden und kurzschließen: vor allem bei Arbeiten an größeren Anlagen wichtig",
          "Benachbarte, unter Spannung stehende Teile abdecken oder abschranken",
        ],
        tip: "Der Lichtschalter allein reicht nicht. Je nach Verkabelung liegt trotzdem Spannung an der Lampe an.",
      },
      {
        h2: "Wann du auf jeden Fall einen Elektriker brauchst",
        list: [
          "Es kommt kein passendes Kabel aus der Decke oder die Farben passen nicht zum Schema",
          "Ein Kabel ist angeschmort, brüchig oder zu kurz",
          "Die Lampe soll an eine neue Stelle oder einen zusätzlichen Schalter bekommen",
          "Es fliegt immer wieder die Sicherung raus",
          "Altbau mit alter Verkabelung ohne Schutzleiter",
          "Schwere Leuchten wie Kronleuchter, die eine stabile Befestigung brauchen",
        ],
      },
      {
        h2: "Was kostet es, eine Lampe anschließen zu lassen?",
        paragraphs: [
          "Für den Elektriker ist das ein kurzer Job, meist deutlich unter einer Stunde. Den Preis bestimmen vor allem Anfahrt, Arbeitszeit, Montagehöhe und ob zusätzliches Material wie Klemmen, ein Haken oder ein Baldachin nötig ist.",
          "Auf handwerker2go siehst du bei „Lampe anschließen“ den Festpreis des Betriebs schon vor der Buchung. Der Preis steht fest, auch wenn es zehn Minuten länger dauert.",
        ],
        tip: "Mehrere Lampen? Lass sie in einem Termin anschließen. Die Anfahrt zahlst du dann nur einmal.",
      },
      {
        h2: "So läuft der Termin ab",
        ordered: true,
        list: [
          "Leistung „Lampe anschließen“, deine Adresse und Wunschtermin auswählen.",
          "Freie Elektriker in deiner Nähe vergleichen und buchen.",
          "Lampe auspacken und bereitlegen, Leiter freiräumen.",
          "Der Elektriker schließt an, testet und nimmt die Verpackung auf Wunsch mit.",
        ],
      },
    ],
    faq: [
      {
        q: "Darf ich eine Lampe selbst anschließen?",
        a: "Arbeiten an der Elektroanlage sind laut NAV Sache von eingetragenen Fachbetrieben. Eine Lampe an einem vorhandenen Anschluss tauschen viele selbst; das Risiko und die Haftung liegen dann aber bei dir.",
      },
      {
        q: "Wie lange dauert das Anschließen einer Lampe?",
        a: "Meist deutlich unter einer Stunde, je nach Leuchte, Deckenhöhe und Befestigung.",
      },
      {
        q: "Bringt der Elektriker Material mit?",
        a: "Klemmen und Kleinmaterial haben Elektriker meistens dabei. Die Lampe selbst stellst du. Schreib Besonderheiten am besten bei der Buchung in die Hinweise.",
      },
      {
        q: "Wie schnell bekomme ich einen Termin?",
        a: "Auf handwerker2go siehst du nur Elektriker, die zu deinem Wunschtermin tatsächlich frei sind. Die Verfügbarkeit wird in Echtzeit aus den Kalendern der Betriebe berechnet.",
      },
    ],
  },
  {
    slug: "wohnung-streichen-lassen",
    title: "Wohnung streichen lassen: Kosten, Dauer und die perfekte Vorbereitung",
    metaTitle: "Wohnung streichen lassen: Kosten und Tipps",
    description:
      "Wovon die Kosten beim Maler abhängen, wie lange das Streichen dauert und was beim Auszug aus der Mietwohnung wirklich gilt. Mit Tipps zur Vorbereitung.",
    kicker: "Maler",
    categorySlug: "maler",
    service: { slug: "zimmer-streichen", label: "Maler buchen" },
    image: "projekt-zimmer-streichen.webp",
    imageAlt: "Maler streicht eine Wand mit der Rolle",
    readingMinutes: 6,
    published: "2026-11-20",
    updated: "2026-11-20",
    intro: [
      "Neue Wohnung, alte Wandfarbe? Oder der Auszug steht an und die Wände haben fünf Jahre Leben gesehen? Selbst streichen klingt erst mal nach entspanntem Samstag, endet aber oft mit Streifen, Kanten und Farbe auf dem Boden.",
      "Hier erfährst du, wovon die Kosten beim Maler abhängen, wie du die Fläche schnell selbst schätzt und was beim Auszug aus einer Mietwohnung gilt.",
    ],
    takeaways: [
      "Die Kosten hängen von Fläche, Untergrund, Farbe und Vorarbeiten ab.",
      "Faustregel: Die Wandfläche eines Raums ist ungefähr dreimal so groß wie die Bodenfläche.",
      "Viele Renovierungsklauseln in Mietverträgen sind laut Bundesgerichtshof unwirksam.",
    ],
    sections: [
      {
        h2: "Wovon hängen die Kosten ab?",
        list: [
          "Fläche: Wände, Decke oder beides",
          "Untergrund: glatter Putz geht schnell, Raufaser oder Altbauwände mit Rissen brauchen mehr Arbeit",
          "Vorarbeiten: Löcher spachteln, alte Tapete runter, Flecken absperren",
          "Farbe: Weiß ist am einfachsten, kräftige Farben brauchen oft zwei oder mehr Anstriche",
          "Abdecken und Abkleben: Möbel, Boden, Fenster und Steckdosen",
        ],
        tip: "Fläche schnell schätzen: Bodenfläche mal drei ergibt ungefähr die Wandfläche bei normaler Raumhöhe. 15 m² Boden sind also rund 45 m² Wand.",
      },
      {
        h2: "Wie lange dauert das Streichen?",
        paragraphs: [
          "Ein normales Zimmer schafft ein Maler meist an einem Tag, inklusive Abkleben und Aufräumen. Bei einer ganzen Wohnung, dunklen Farben oder viel Spachtelarbeit dauert es entsprechend länger, weil jede Schicht trocknen muss.",
          "Auf handwerker2go siehst du bei „Zimmer streichen“ die geplante Dauer schon vor der Buchung. Der Termin wird im Kalender des Betriebs genau so lange blockiert.",
        ],
      },
      {
        h2: "Mietwohnung: Musst du beim Auszug streichen?",
        paragraphs: [
          "Das hängt von deinem Mietvertrag ab, aber längst nicht jede Klausel gilt. Der Bundesgerichtshof hat zum Beispiel entschieden, dass Klauseln mit starren Renovierungsfristen unwirksam sind (BGH, Urteil vom 23. Juni 2004, VIII ZR 361/03). Auch wer eine unrenovierte Wohnung ohne Ausgleich übernommen hat, muss nach einem Urteil von 2015 in der Regel nicht renovieren (BGH, VIII ZR 185/14).",
          "Was in deinem Fall gilt, klärt ein Mieterverein oder eine Anwältin. Und falls du streichen musst: Neutrale, helle Farben sind bei der Übergabe immer die sichere Wahl.",
        ],
      },
      {
        h2: "So bereitest du die Wohnung vor",
        ordered: true,
        list: [
          "Kleinkram, Deko und Bilder aus dem Raum räumen.",
          "Große Möbel in die Raummitte schieben.",
          "Nägel und Dübel aus der Wand ziehen (oder dem Maler sagen, was bleiben soll).",
          "Farbton festlegen, am besten mit Farbnummer.",
          "Parkplatz und Zugang klären, damit der Maler direkt loslegen kann.",
        ],
      },
      {
        h2: "Selbst streichen oder Maler?",
        paragraphs: [
          "Ein Zimmer in Weiß bekommst du mit etwas Geduld auch selbst hin. Ein Profi lohnt sich, wenn es schnell gehen muss, wenn Decken, Kanten und Farbwechsel sauber werden sollen oder wenn die Wände vorher ausgebessert werden müssen.",
          "Rechne beim Selbermachen ehrlich: Material, Werkzeug, Abdeckfolie und dein freies Wochenende. Beim Maler ist der Preis klar und die Wand am Abend fertig.",
        ],
      },
    ],
    faq: [
      {
        q: "Wie viele Anstriche braucht eine Wand?",
        a: "Bei hellen Farben auf hellem Untergrund reicht oft ein Anstrich mit guter Deckkraft. Bei Farbwechseln, dunklen Tönen oder fleckigen Wänden sind zwei Anstriche üblich.",
      },
      {
        q: "Muss ich die Möbel selbst wegräumen?",
        a: "Kleinkram und Wertsachen solltest du selbst wegräumen. Große Möbel schieben Maler oft in die Raummitte und decken sie ab. Schreib es am besten bei der Buchung in die Hinweise.",
      },
      {
        q: "Kann ich am selben Tag wieder im Zimmer schlafen?",
        a: "Moderne Wandfarben trocknen schnell und riechen kaum. Lüfte nach dem Streichen gut durch; meistens kannst du den Raum am Abend wieder nutzen.",
      },
      {
        q: "Was, wenn die Wände mehr Arbeit brauchen als gedacht?",
        a: "Weicht der Aufwand wegen falscher Angaben stark ab, kann der Betrieb einen angepassten Preis anbieten. Fotos bei der Buchung helfen, das zu vermeiden.",
      },
    ],
  },
  {
    slug: "handwerker-hamburg-kurzfristig-buchen",
    title: "Kurzfristig Handwerker in Hamburg buchen: So findest du einen passenden Termin",
    metaTitle: "Kurzfristig Handwerker in Hamburg buchen",
    description:
      "Handwerker in Hamburg kurzfristig finden: So prüfst du Verfügbarkeit, Festpreise und Bewertungen und buchst den passenden Termin online.",
    kicker: "Hamburg",
    categorySlug: "",
    service: { slug: "", label: "Freien Termin finden" },
    image: "projekt-wasserhahn-tauschen.webp",
    imageAlt: "Handwerker tauscht einen Wasserhahn in der Küche",
    readingMinutes: 7,
    published: "2026-12-05",
    updated: "2026-12-05",
    intro: [
      "Der Wasserhahn tropft seit Tagen, die neue Deckenlampe liegt noch im Karton und am Wochenende kommt Besuch. In Hamburg einen Handwerker zu finden, der schon diese Woche Zeit hat, kostet oft mehr Nerven als die Reparatur selbst. Anrufe landen auf der Mailbox, Rückrufe kommen nach Tagen, und am Ende ist der Termin in drei Wochen.",
      "Es geht auch schneller. Hier erfährst du, wie du kurzfristig einen geprüften Handwerksbetrieb findest, woran du einen fairen Preis erkennst und wie du Bewertungen richtig liest. Und wann ein Express-Handwerker-Team in Hamburg wirklich nötig ist und wann ein regulärer Termin in zwei, drei Tagen völlig reicht.",
    ],
    takeaways: [
      "Je genauer du die Aufgabe beschreibst, desto schneller findest du den passenden Betrieb.",
      "Arbeiten an Strom und Wasser gehören in die Hände von Fachbetrieben.",
      "Für kleine Standardaufgaben ist ein Festpreis die entspannteste Lösung.",
      "Handwerkerlohn kannst du von der Steuer absetzen: 20 Prozent, höchstens 1.200 Euro im Jahr (§ 35a EStG).",
      "Ein teurer Notdienst lohnt sich nur bei echten Notfällen wie einem Rohrbruch.",
    ],
    sections: [
      {
        h2: "Warum es in Hamburg oft so lange dauert",
        paragraphs: [
          "Viele Handwerksbetriebe in Hamburg sind auf Wochen ausgebucht. Große Aufträge wie Badsanierungen oder Neubauten füllen den Kalender, kleine Aufträge rutschen nach hinten. Eine Lampe anschließen oder einen Wasserhahn tauschen dauert oft weniger als eine Stunde, dazu kommen Anfahrt, Parkplatzsuche und Abstimmung. Für viele Betriebe lohnt sich das nur, wenn es gut in den Tagesablauf passt.",
          "Das heißt aber nicht, dass niemand Zeit hat. Fast jeder Betrieb hat Lücken im Kalender: ein abgesagter Termin, ein Auftrag, der früher fertig wurde, ein freier Nachmittag. Von außen siehst du diese Lücken nur nicht. Genau hier helfen Buchungsplattformen, die freie Zeiten direkt anzeigen.",
        ],
      },
      {
        h2: "Schritt 1: Kläre, was genau erledigt werden soll",
        paragraphs: ["Je genauer du weißt, was du brauchst, desto schneller findest du den richtigen Betrieb. Beschreibe die Aufgabe so konkret wie möglich:"],
        list: [
          "Was: Deckenlampe anschließen, Wasserhahn in der Küche tauschen, Fernseher an die Wand montieren",
          "Wie viel: eine Lampe oder drei, ein Waschbecken oder Küche und Bad",
          "Material: Ist alles da, oder soll der Handwerker etwas mitbringen?",
          "Besonderheiten: Altbau mit hohen Decken, Betonwand, schwer zugänglicher Anschluss",
        ],
        tip: "Mach ein, zwei Fotos von der Stelle. Das hilft dem Betrieb, den Aufwand einzuschätzen, und spart Rückfragen.",
      },
      {
        h2: "Schritt 2: Wähle das richtige Gewerk",
        paragraphs: [
          "Nicht jeder Handwerker darf alles. Gerade bei Strom und Wasser lohnt sich ein Blick auf die Qualifikation.",
          "Lampe anschließen: Arbeiten am Stromnetz gehören in die Hände einer Elektrofachkraft. Ein Fehler beim Anschluss kann einen Stromschlag oder einen Brand verursachen und Ärger mit der Versicherung nach sich ziehen. Ein Elektriker schließt die Lampe an, prüft den Anschluss und weiß, worauf es bei älteren Leitungen ankommt. Für eine einzelne Deckenlampe brauchen Fachleute meist weniger als eine Stunde.",
          "Wasserhahn tauschen: Den Tausch einer Armatur erledigt ein Sanitärbetrieb in der Regel zügig. Der Profi prüft dabei Eckventile und Anschlüsse, die in älteren Hamburger Wohnungen oft festgerostet oder undicht sind. Wer hier selbst ran geht und ein Eckventil beschädigt, hat schnell einen Wasserschaden statt eines neuen Hahns.",
          "Montagen: Regale, Gardinenstangen oder den Fernseher an die Wand bringen, Möbel aufbauen: Das übernehmen Montage-Profis. Wichtig ist, dass der Betrieb die Wand kennt. Altbauwände aus Ziegel, Rigips im Neubau und Beton brauchen jeweils andere Dübel.",
        ],
      },
      {
        h2: "Schritt 3: Verfügbarkeit prüfen statt herumtelefonieren",
        paragraphs: [
          "Der klassische Weg kostet Zeit: Betriebe raussuchen, anrufen, auf Rückruf warten, Termin abstimmen, Angebot abwarten. Bei fünf Betrieben kommen schnell mehrere Tage zusammen. Schneller geht es, wenn du direkt siehst, wer wann Zeit hat. Achte bei der Suche auf drei Punkte:",
        ],
        ordered: true,
        list: [
          "Echte freie Termine: Ein Betrieb, der „schnell verfügbar“ verspricht, aber erst nächste Woche zurückruft, hilft dir nicht. Sinnvoll ist ein Kalender, der zeigt, ob der Betrieb zu deinem Wunschtermin wirklich frei ist.",
          "Einsatzgebiet: Ein Betrieb aus Harburg fährt nicht unbedingt gern nach Rahlstedt. Liegt deine Adresse im Einsatzgebiet, ist die Anfahrt kurz und der Termin realistisch.",
          "Zeitfenster statt Uhrzeit: Bist du flexibel, wähle ein Zeitfenster, zum Beispiel vormittags. Damit steigen deine Chancen auf einen schnellen Termin deutlich.",
        ],
      },
      {
        h2: "Schritt 4: Preise verstehen und vergleichen",
        paragraphs: ["Bei Handwerkerpreisen gibt es drei übliche Modelle:"],
        list: [
          "Festpreis: Der Preis steht vor der Buchung fest. Ideal für Standardaufgaben wie Lampe anschließen, Wasserhahn tauschen oder Möbelaufbau.",
          "Stundensatz: Abgerechnet wird nach Zeit, oft mit Anfahrtspauschale. Passt zu Aufgaben, deren Dauer schwer abzuschätzen ist.",
          "Angebot per Chat: Du beschreibst den Auftrag und schickst Fotos, der Betrieb schickt dir ein Angebot. Mit der Bezahlung steht der Auftrag. Üblich bei größeren Arbeiten wie Entrümpelung, Malerarbeiten oder Badsanierung.",
        ],
      },
      {
        h2: "Worauf du beim Preis achten solltest",
        paragraphs: [
          "Für kleine Standardaufgaben ist ein Festpreis meist die entspannteste Lösung: Du weißt vorher, was es kostet, und am Ende gibt es keine Überraschung. Prüfe trotzdem, was im Preis drin ist. Sind Anfahrt und Kleinmaterial wie Dübel oder Dichtungen dabei? Und was passiert, wenn vor Ort etwas Unerwartetes auftaucht?",
          "Vorsicht bei Angeboten, die am Telefon auffällig günstig klingen. Gerade bei Notdiensten, etwa Schlüsseldienst oder Rohrreinigung, gibt es unseriöse Anbieter, die vor Ort plötzlich hohe Zuschläge verlangen. Frag vorher nach dem Gesamtpreis und lass ihn dir schriftlich bestätigen.",
        ],
        tip: "Steuern sparen: Den Arbeitslohn für Handwerkerleistungen im Haushalt kannst du absetzen, 20 Prozent der Arbeitskosten, höchstens 1.200 Euro Steuerermäßigung im Jahr (§ 35a EStG). Du brauchst dafür eine Rechnung und musst unbar zahlen, also per Überweisung oder Karte. Barzahlung zählt nicht.",
      },
      {
        h2: "Schritt 5: Bewertungen richtig lesen",
        paragraphs: ["Bewertungen helfen dir, wenn du weißt, worauf du achten musst:"],
        list: [
          "Herkunft: Am aussagekräftigsten sind Bewertungen, die nur Kunden schreiben können, die den Betrieb wirklich gebucht haben.",
          "Aktualität: Eine Bewertung von gestern sagt mehr als zehn Bewertungen von vor fünf Jahren.",
          "Inhalt statt Sterne: „Pünktlich, sauber gearbeitet, hat den Dreck mitgenommen“ ist mehr wert als fünf Sterne ohne Text.",
          "Umgang mit Kritik: Wie reagiert der Betrieb auf eine schlechte Bewertung? Eine sachliche Antwort spricht für Professionalität.",
        ],
        tip: "Ein Betrieb mit wenigen, aber konkreten und aktuellen Bewertungen kann die bessere Wahl sein als einer mit vielen nichtssagenden.",
      },
      {
        h2: "Schritt 6: Termin buchen und gut vorbereiten",
        paragraphs: ["Ist der Termin gebucht, kannst du einiges dafür tun, dass alles glatt läuft:"],
        list: [
          "Räum den Arbeitsbereich frei, zum Beispiel unter der Spüle oder unter der Deckenlampe.",
          "Leg Material bereit, das du selbst gekauft hast, inklusive Verpackung und Anleitung.",
          "Sorg dafür, dass der Handwerker ins Haus kommt: Klingel beschriften, Hinweis zum Hinterhof geben.",
          "Kläre die Parksituation. In Eimsbüttel oder Ottensen dauert die Parkplatzsuche manchmal länger als die Arbeit.",
        ],
      },
      {
        h2: "Wann ist ein Express-Einsatz wirklich nötig?",
        paragraphs: [
          "Nicht jede Reparatur ist ein Notfall. Echte Notfälle sind zum Beispiel ein Rohrbruch, ein Stromausfall in der ganzen Wohnung oder eine Haustür, die nicht mehr schließt. Dann zählt jede Stunde, und ein Notdienst ist richtig, auch wenn er Zuschläge kostet.",
          "Ein tropfender Wasserhahn, eine fehlende Lampe oder ein Regal, das noch an die Wand muss, sind dagegen keine Notfälle. Hier reicht ein kurzfristiger regulärer Termin in den nächsten Tagen, und der ist meist deutlich günstiger als ein Express-Einsatz am Sonntagabend.",
        ],
      },
      {
        h2: "So geht es mit handwerker2go",
        paragraphs: [
          "handwerker2go ist eine Buchungsplattform für Hamburg, die genau diesen Ablauf einfacher macht. Du wählst eine Leistung, zum Beispiel „Lampe anschließen“ oder „Wasserhahn tauschen“, und gibst deine Postleitzahl und deinen Wunschtermin ein. Angezeigt werden nur Betriebe, die zu diesem Zeitpunkt wirklich Zeit haben und deren Einsatzgebiet deine Adresse abdeckt.",
          "Bei vielen Leistungen siehst du vorab einen Festpreis und bezahlst direkt online bei der Buchung. Für größere Arbeiten ohne Festpreis schickst du dem Betrieb eine Anfrage mit Fotos und bekommst ein Angebot im Chat. Alle Betriebe werden vor der Freischaltung geprüft, bewerten können nur Kunden, die über die Plattform gebucht haben, und bis 24 Stunden vor dem Termin kannst du kostenlos stornieren.",
        ],
      },
      {
        h2: "Fazit",
        paragraphs: [
          "Kurzfristig einen Handwerker in Hamburg zu finden, ist kein Glücksspiel. Wenn du die Aufgabe genau beschreibst, das richtige Gewerk wählst und gezielt nach freien Terminen suchst, hast du oft schon in wenigen Tagen Hilfe. Achte auf transparente Preise, am besten einen Festpreis, und auf echte, aktuelle Bewertungen. Den Express-Notdienst hebst du dir für echte Notfälle auf.",
        ],
      },
    ],
    faq: [
      {
        q: "Wie schnell bekomme ich in Hamburg einen Handwerker?",
        a: "Das hängt von Leistung, Stadtteil und Wochentag ab. Wenn du flexibel bist und ein Zeitfenster statt einer festen Uhrzeit wählst, findest du für kleine Aufträge oft schon in den nächsten Tagen einen freien Termin.",
      },
      {
        q: "Was kostet ein Handwerker für kleine Arbeiten?",
        a: "Das hängt von Aufwand, Material und Anfahrt ab. Bei Festpreis-Leistungen siehst du den Preis vor der Buchung. Bei Stundenpreisen frag nach Anfahrtspauschale und Mindestabrechnung.",
      },
      {
        q: "Darf ich eine Lampe selbst anschließen?",
        a: "Arbeiten am Stromnetz sollten Elektrofachkräfte machen. Ein falscher Anschluss kann gefährlich werden und Probleme mit der Versicherung verursachen. Mehr dazu in unserem Ratgeber „Lampe anschließen“.",
      },
      {
        q: "Kann ich Handwerkerkosten von der Steuer absetzen?",
        a: "Ja, 20 Prozent der Arbeitskosten, höchstens 1.200 Euro Steuerermäßigung im Jahr (§ 35a EStG). Voraussetzung sind eine Rechnung und eine unbare Zahlung.",
      },
      {
        q: "Wann brauche ich einen Notdienst?",
        a: "Bei echten Notfällen wie Rohrbruch, Stromausfall in der ganzen Wohnung oder einer Haustür, die nicht mehr schließt. Für alles andere ist ein regulärer Termin günstiger.",
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
