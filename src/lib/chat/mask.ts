/**
 * Kontaktdaten im Chat automatisch ausblenden (AGB für Betriebe § 7 Abs. 3, AGB für Kunden § 3a).
 * Ausgeblendet werden E-Mail-Adressen (auch „at“/„punkt“-Schreibweisen), Telefonnummern (auch mit Leerzeichen zwischen den
 * Ziffern oder als Zahlwörter), Webadressen, @-Namen und Messenger-Namen. Preise, Daten, Uhrzeiten und PLZ bleiben stehen.
 */
export const MASK = "[Kontaktdaten ausgeblendet]";

const digitWord = "(?:null|eins|ein|zwei|zwo|drei|vier|f(?:ü|ue)nf|sechs|sieben|acht|neun)";
const rules: RegExp[] = [
  // E-Mail, auch verschleiert: name (at) firma (punkt) de
  /[\w.+-]+\s*(?:@|\(at\)|\[at\]|\{at\}|\s(?:at|ät)\s)\s*[\w-]+(?:\s*(?:\.|\(dot\)|\[dot\]|\(punkt\)|\[punkt\]|\s(?:dot|punkt)\s)\s*[\w-]+)*\s*(?:\.|\(dot\)|\[dot\]|\(punkt\)|\[punkt\]|\s(?:dot|punkt)\s)\s*[a-z]{2,}\b/gi,
  // Webadressen und Domains
  /(?:https?:\/\/|www\.)\S+/gi,
  /\b[\w-]+\.(?:de|com|net|org|info|eu|biz|io|me|hamburg|app|shop|online|site|page|link|ly|gl|to)\b(?:\/\S*)?/gi,
  // Telefonnummern mit +49/0049 oder führender 0
  /(?:\+|\b00)\s?\d{1,3}[\s\-/().]*\d{2,}[\d\s\-/().]{4,}\d/g,
  /\b0\d{2,5}[\s\-/()]*\d[\d\s\-/()]{4,}\d/g,
  // Ziffernfolgen ab 9 Ziffern, auch auseinandergeschrieben (1 7 7 8 8 ...)
  /(?:\d[\s\-/()_]*){9,}/g,
  // Zahlwörter: null eins sieben sieben ...
  new RegExp(`(?:\\b${digitWord}\\b[\\s,.-]*){6,}`, "gi"),
  // @-Namen und Messenger
  /(?<![\w.])@[\w.]{3,}/g,
  /\b(?:whats\s?app|whatsapp|telegram|threema|instagram|insta|facebook|messenger|tiktok|snapchat|kleinanzeigen|wa\.me)\b/gi,
];

/** Ersetzt Kontaktdaten durch einen Hinweis. masked = true, wenn etwas ersetzt wurde. */
export function maskContactData(input: string): { text: string; masked: boolean } {
  let text = input;
  for (const re of rules) text = text.replace(re, MASK);
  // Mehrere Hinweise direkt hintereinander zusammenfassen
  const esc = MASK.replace(/[[\]]/g, "\\$&");
  text = text.replace(new RegExp(`${esc}(?:[\\s,.;:/-]*${esc})+`, "g"), MASK);
  // Leerzeichen erhalten, wenn die Regel es mit verschluckt hat
  text = text.replace(new RegExp(`${esc}(?=[\\p{L}\\d])`, "gu"), `${MASK} `);
  return { text, masked: text !== input };
}
