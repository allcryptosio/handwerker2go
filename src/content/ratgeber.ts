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

const allArticles: Article[] = [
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
  {
    slug: "handwerker-hamburg",
    title: "Handwerker in Hamburg: Der große Überblick über Gewerke, Kosten und gute Betriebe",
    metaTitle: "Handwerker Hamburg: Gewerke, Kosten und Tipps",
    description:
      "Handwerker in Hamburg finden: welches Gewerk du brauchst, wann ein Meisterbetrieb Pflicht ist, wovon die Kosten abhängen und wie du in jedem Stadtteil schnell einen Termin bekommst.",
    kicker: "Hamburg",
    categorySlug: "",
    service: { slug: "", label: "Freien Handwerker finden" },
    image: "handwerker-hamburg.webp",
    imageAlt: "Handwerker winkt vor einem Hamburger Rotklinker-Altbau mit Kopfsteinpflaster",
    readingMinutes: 8,
    published: "2026-12-14",
    updated: "2026-12-14",
    intro: [
      "Hamburg hat fast zwei Millionen Einwohner, tausende Altbauwohnungen, Neubauviertel wie die HafenCity und Reihenhaussiedlungen am Stadtrand. Entsprechend groß ist der Bedarf an Handwerkern: Irgendwo tropft immer ein Wasserhahn, hängt eine Lampe nicht oder wartet ein Kleiderschrank im Karton auf seinen Aufbau.",
      "Trotzdem ist es oft mühsam, in Hamburg einen Handwerker zu finden, der zeitnah Zeit hat und einen fairen Preis nennt. In diesem Überblick erfährst du, welches Gewerk für welche Aufgabe zuständig ist, wann ein eingetragener Meisterbetrieb Pflicht ist, wovon die Kosten abhängen und wie du ohne lange Telefonate einen passenden Betrieb in deinem Stadtteil buchst.",
    ],
    takeaways: [
      "Für Arbeiten an Strom, Gas und Wasser brauchst du einen Fachbetrieb, der in der Handwerksrolle eingetragen ist.",
      "Kleine Standardaufgaben wie Lampe anschließen oder Möbel aufbauen gibt es oft zum Festpreis.",
      "Die Kosten hängen vor allem von Aufwand, Material, Anfahrt und Zugang ab, nicht vom Stadtteil allein.",
      "Handwerkerlohn kannst du von der Steuer absetzen: 20 Prozent, höchstens 1.200 Euro im Jahr (§ 35a EStG).",
      "Mit Online-Buchung siehst du sofort, welcher Betrieb zu deinem Wunschtermin wirklich Zeit hat.",
    ],
    sections: [
      {
        h2: "Warum es in Hamburg schwierig sein kann, einen Handwerker zu finden",
        paragraphs: [
          "Viele Hamburger Handwerksbetriebe sind gut ausgelastet. Große Aufträge wie Sanierungen und Neubauten planen sie Wochen im Voraus, kleine Aufgaben passen oft nur in Lücken zwischen zwei Baustellen. Wer anruft, landet deshalb häufig auf der Mailbox oder bekommt einen Termin in mehreren Wochen.",
          "Dazu kommt der Verkehr: Ein Betrieb aus Bergedorf fährt nicht gern für eine halbe Stunde Arbeit nach Blankenese. Für dich heißt das: Ein Betrieb in deiner Nähe hat bessere Chancen, kurzfristig Zeit zu haben, und die Anfahrt kostet weniger.",
          "Der wichtigste Hebel ist deshalb nicht, möglichst viele Betriebe anzurufen, sondern gezielt die zu finden, die in deinem Gebiet arbeiten und zu deinem Wunschtermin wirklich frei sind.",
        ],
      },
      {
        h2: "Welcher Handwerker für welche Aufgabe?",
        paragraphs: ["Bevor du suchst, kläre, welches Gewerk zuständig ist. Das spart Zeit und verhindert, dass der falsche Betrieb anrückt. Die häufigsten Aufgaben in Hamburger Haushalten:"],
        list: [
          "Elektriker: Lampen anschließen, Steckdosen und Schalter versetzen oder tauschen, Herd anschließen, Fehler im Stromkreis suchen. Mehr unter [Elektriker in Hamburg](/hamburg/elektriker).",
          "Sanitär (Installateur): Wasserhahn tauschen, WC-Spülung reparieren, Siphon wechseln, Waschmaschine anschließen. Mehr unter [Sanitär in Hamburg](/hamburg/sanitaer).",
          "Rohrreinigung: Verstopfte Abflüsse, WC-Verstopfungen und Leitungen mit Spirale, Hochdruck oder Kamera reinigen. Mehr unter [Rohrreinigung in Hamburg](/hamburg/rohrreinigung).",
          "Maler: Wände und Decken streichen, Tapezieren, Renovierung beim Auszug. Mehr unter [Maler in Hamburg](/hamburg/maler).",
          "Möbelmontage: Kleiderschrank, Bett, Küche oder Regal aufbauen. Mehr unter [Möbelmontage in Hamburg](/hamburg/moebelmontage).",
          "Wandmontage: Fernseher, Regale, Spiegel, Vorhangstangen sicher an der Wand befestigen. Mehr unter [Wandmontage in Hamburg](/hamburg/wandmontage).",
          "Entrümpelung: Keller, Dachboden oder ganze Wohnung räumen, Sperrmüll abholen. Mehr unter [Entrümpelung in Hamburg](/hamburg/entruempelung).",
          "Umzugshilfe: Tragen, Möbel ab- und aufbauen, Transporter beladen. Mehr unter [Umzugshilfe in Hamburg](/hamburg/umzugshilfe).",
          "Gartenpflege: Hecke schneiden, Rasen mähen, Laub und Grünschnitt entfernen. Mehr unter [Gartenpflege in Hamburg](/hamburg/gartenpflege).",
        ],
        tip: "Mach ein, zwei Fotos von der Stelle, bevor du suchst. Damit kann der Betrieb den Aufwand besser einschätzen, und du bekommst schneller einen verlässlichen Preis.",
      },
      {
        h2: "Meisterbetrieb oder nicht: Wann ist eine Eintragung Pflicht?",
        paragraphs: [
          "In Deutschland regelt die Handwerksordnung, welche Gewerke nur Betriebe ausüben dürfen, die in der Handwerksrolle der Handwerkskammer eingetragen sind. Dazu gehören unter anderem Elektrotechniker, Installateure und Heizungsbauer sowie Maler und Lackierer. Für Hamburg führt die Handwerkskammer Hamburg diese Rolle.",
          "Für dich ist das vor allem bei Strom, Gas und Wasser wichtig. Arbeiten an der Elektroinstallation oder an Wasser- und Gasleitungen gehören immer in die Hände eines eingetragenen Fachbetriebs. Bei Fehlern drohen nicht nur Schäden, sondern auch Probleme mit der Versicherung.",
          "Für Aufgaben wie Möbelmontage, Umzugshilfe, Entrümpelung oder einfache Gartenarbeiten gibt es keine Meisterpflicht. Hier kommt es auf Erfahrung, Zuverlässigkeit und eine Betriebshaftpflichtversicherung an. Auf handwerker2go weist jeder Betrieb vor der Freischaltung einen Gewerbenachweis und eine Betriebshaftpflicht nach, Betriebe in zulassungspflichtigen Gewerken zusätzlich die Eintragung in die Handwerksrolle.",
        ],
      },
      {
        h2: "Was kostet ein Handwerker in Hamburg?",
        paragraphs: [
          "Eine pauschale Antwort gibt es nicht, und Vorsicht bei Seiten, die dir einen festen Durchschnittspreis für ganz Hamburg nennen. Was du am Ende zahlst, hängt von wenigen Faktoren ab, die du gut einschätzen kannst:",
        ],
        list: [
          "Aufwand und Dauer: Eine Lampe anschließen dauert deutlich kürzer als eine Wohnung streichen.",
          "Material: Wer stellt Farbe, Kabel, Dübel oder Ersatzteile, und in welcher Qualität?",
          "Anfahrt: Betriebe aus deiner Nähe berechnen weniger Anfahrt. Auf handwerker2go siehst du die Anfahrtskosten vor der Buchung.",
          "Zugang: Altbau im vierten Stock ohne Aufzug, Parkplatzsuche in Eimsbüttel oder ein enger Keller erhöhen den Aufwand.",
          "Zeitpunkt: Abend-, Wochenend- und Notdiensteinsätze kosten in der Regel Zuschläge.",
        ],
        tip: "Bei kleinen Standardaufgaben ist ein Festpreis am entspanntesten: Du weißt vorher, was es kostet, und es gibt keine Diskussion über die Stunden. Bei größeren Projekten lohnt sich ein schriftliches Angebot nach Fotos oder Besichtigung.",
      },
      {
        h2: "Handwerkerkosten von der Steuer absetzen",
        paragraphs: [
          "Ein Punkt, den viele vergessen: Den Arbeitslohn von Handwerkern in deinem Haushalt kannst du in der Steuererklärung geltend machen. Nach § 35a EStG ziehst du 20 Prozent der Arbeits-, Anfahrts- und Maschinenkosten direkt von deiner Steuerschuld ab, höchstens 1.200 Euro im Jahr. Das gilt auch für Mieterinnen und Mieter.",
          "Wichtig sind zwei Dinge: eine Rechnung, auf der Arbeitslohn und Material getrennt ausgewiesen sind, und die Zahlung per Überweisung oder Karte, nicht in bar. Bei einer Online-Buchung mit Kartenzahlung ist beides automatisch erfüllt.",
        ],
      },
      {
        h2: "Handwerker in deinem Stadtteil finden",
        paragraphs: [
          "Hamburg besteht aus sieben Bezirken: Hamburg-Mitte, Altona, Eimsbüttel, Hamburg-Nord, Wandsbek, Bergedorf und Harburg. Viele Betriebe haben ein festes Einsatzgebiet rund um ihren Standort und fahren nicht durch die ganze Stadt. Deshalb ist es sinnvoll, bei der Suche deine Postleitzahl anzugeben.",
          "Auf handwerker2go rechnen wir für jede Suche aus, welche Betriebe deine Adresse abdecken, wie lange die Anfahrt dauert und ob sie zu deinem Wunschtermin inklusive Anfahrt und Pufferzeit wirklich frei sind. Du siehst also nur Betriebe, die tatsächlich zu dir kommen können, egal ob du in Altona, Barmbek, Wilhelmsburg oder Rahlstedt wohnst. Eine Übersicht aller Leistungen findest du unter [Handwerker in Hamburg](/hamburg).",
        ],
      },
      {
        h2: "So erkennst du einen guten Handwerksbetrieb",
        list: [
          "Klare Preise: Festpreis oder schriftliches Angebot vor Beginn, keine vagen Schätzungen am Telefon.",
          "Echte Bewertungen: Achte darauf, ob Bewertungen an echte Aufträge geknüpft sind. Auf handwerker2go kann nur bewerten, wer gebucht hat und dessen Auftrag abgeschlossen ist.",
          "Nachweise: Gewerbeanmeldung, Betriebshaftpflicht und bei Strom und Wasser die Eintragung in die Handwerksrolle.",
          "Erreichbarkeit: Bestätigt der Betrieb den Termin verbindlich, und gibt es einen klaren Ansprechpartner?",
          "Ordentliche Rechnung: mit getrennt ausgewiesenem Arbeitslohn, damit du die Steuerermäßigung nutzen kannst.",
        ],
      },
      {
        h2: "Kurzfristig oder geplant: Was ist realistisch?",
        paragraphs: [
          "Für kleine Aufgaben findest du in Hamburg oft schon in den nächsten Tagen einen Termin, wenn du flexibel bei der Uhrzeit bist. Wähle statt einer festen Uhrzeit lieber ein Zeitfenster, dann passen mehr Betriebe. Größere Arbeiten wie eine komplette Wohnung streichen oder eine Haushaltsauflösung solltest du eine bis zwei Wochen im Voraus planen.",
          "Einen teuren Notdienst brauchst du nur bei echten Notfällen, etwa einem Rohrbruch oder einem Stromausfall in der ganzen Wohnung. Für alles andere reicht ein regulärer Termin. Mehr Tipps dazu stehen in unserem Artikel [Kurzfristig Handwerker in Hamburg buchen](/ratgeber/handwerker-hamburg-kurzfristig-buchen).",
        ],
      },
      {
        h2: "So buchst du einen Handwerker in Hamburg mit handwerker2go",
        list: [
          "Leistung wählen, zum Beispiel Lampe anschließen oder Kleiderschrank aufbauen.",
          "Postleitzahl, Tag und Uhrzeit oder Zeitfenster eingeben.",
          "Betriebe vergleichen, die dann wirklich Zeit haben, mit Festpreis, Anfahrtskosten und echten Bewertungen.",
          "Direkt online buchen und sicher bezahlen, die Bestätigung kommt sofort per E-Mail.",
          "Bei größeren Aufträgen beschreibst du das Projekt im Chat, schickst Fotos und bekommst ein verbindliches Angebot.",
        ],
        ordered: true,
      },
      {
        h2: "Fazit",
        paragraphs: [
          "Einen guten Handwerker in Hamburg zu finden, muss kein Geduldsspiel sein. Kläre zuerst, welches Gewerk du brauchst, achte bei Strom und Wasser auf einen eingetragenen Fachbetrieb und vergleiche Preise über Festpreise oder schriftliche Angebote. Mit einer Online-Buchung siehst du sofort, wer in deinem Stadtteil zu deinem Wunschtermin Zeit hat, und sparst dir die Telefonate. Und vergiss nicht, die Rechnung für die Steuererklärung aufzuheben.",
        ],
      },
    ],
    faq: [
      { q: "Wie finde ich schnell einen Handwerker in Hamburg?", a: "Gib Leistung, Postleitzahl und Wunschtermin auf handwerker2go ein. Du siehst nur Betriebe, die zu dir kommen und zu diesem Zeitpunkt frei sind, und kannst direkt buchen." },
      { q: "Brauche ich für eine Lampe einen Elektriker?", a: "Ja. Arbeiten an der Elektroinstallation, auch das Anschließen einer Lampe, sollten nur Elektrofachkräfte ausführen. Das schützt dich und deinen Versicherungsschutz." },
      { q: "Was kostet ein Handwerker in Hamburg pro Stunde?", a: "Das hängt vom Gewerk, vom Betrieb und vom Zeitpunkt ab. Bei kleinen Aufgaben ist ein Festpreis oft die bessere Wahl, weil du den Gesamtpreis vorher kennst." },
      { q: "Kann ich Handwerkerkosten von der Steuer absetzen?", a: "Ja, 20 Prozent der Arbeits-, Anfahrts- und Maschinenkosten, höchstens 1.200 Euro im Jahr (§ 35a EStG). Du brauchst eine Rechnung und musst unbar bezahlen." },
      { q: "Kommen die Handwerker in jeden Hamburger Stadtteil?", a: "Jeder Betrieb hat ein eigenes Einsatzgebiet. Über deine Postleitzahl zeigen wir dir nur Betriebe, die deine Adresse abdecken." },
    ],
  },
];

// "Über handwerker2go" bleibt oben, danach die neuesten Artikel zuerst.
const PINNED = "ueber-handwerker2go";
export const articles: Article[] = allArticles
  .map((a, i) => ({ a, i }))
  .sort((x, y) => {
    if (x.a.slug === PINNED) return -1;
    if (y.a.slug === PINNED) return 1;
    return y.a.published.localeCompare(x.a.published) || y.i - x.i;
  })
  .map(({ a }) => a);

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
