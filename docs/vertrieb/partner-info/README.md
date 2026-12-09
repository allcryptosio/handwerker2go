Quelle des Ein-Seiten-PDFs public/vertrieb/handwerker2go-partner-info.pdf.
Neu bauen: qr-partner.svg (= public/vertrieb/partner-qr-code.svg) und icon.png (= public/stripe/icon.png) neben index.html legen,
dann `node pdf.cjs <ordner> <ziel.pdf>` (Playwright). Danach preview.png als handwerker2go-partner-info-vorschau.png kopieren.
`node measure2.cjs <ordner>` prüft, dass alles auf eine A4-Seite passt (fussEnde <= 1123).
