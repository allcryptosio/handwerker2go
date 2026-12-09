import assert from "node:assert/strict";
import { test } from "node:test";
import { MASK, maskContactData } from "../src/lib/chat/mask";

const hidden = [
  "Ruf mich an: 0177 8879538",
  "Tel. 040/123 456 78",
  "+49 177 8879538",
  "0049 40 1234567",
  "meine nummer 0 1 7 7 8 8 7 9 5 3 8",
  "null eins sieben sieben acht acht sieben neun",
  "schreib an max.mustermann@gmail.com",
  "max (at) firma (punkt) de",
  "max at firma punkt de",
  "mehr auf www.meinbetrieb.de",
  "https://example.org/x",
  "schau auf meinbetrieb.de",
  "schreib mir auf WhatsApp",
  "insta @maler.max",
];
for (const t of hidden) {
  test(`blendet aus: ${t}`, () => {
    const r = maskContactData(t);
    assert.equal(r.masked, true, r.text);
    assert.ok(r.text.includes(MASK));
    assert.ok(!/\d{6,}/.test(r.text.replace(/\s/g, "")), r.text);
  });
}

const kept = [
  "Der Keller ist ca. 12 qm groß, 3 Räume, 2. Stock ohne Aufzug.",
  "Preis 1.250,00 € inkl. MwSt.",
  "Am 12.03.2027 um 10:30 Uhr passt es mir.",
  "PLZ 22525 Hamburg, Hausnummer 14a",
  "Fliesen 30x60 cm, etwa 25 m²",
  "Zwischen 8 und 12 Uhr bin ich da.",
];
for (const t of kept) {
  test(`lässt stehen: ${t}`, () => assert.deepEqual(maskContactData(t), { text: t, masked: false }));
}
