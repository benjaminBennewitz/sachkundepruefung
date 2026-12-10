# Designidentität: Mensch & Hund

Stand: 10. Dezember 2026. Naturweiß, Weiß, Salbei und tiefes Waldgrün tragen das
Erscheinungsbild. Ein warmer Apricot-Ton setzt gezielte redaktionelle Akzente.
Es gibt kein globales Linienmuster und keine Hintergrundtexturen. Redaktionelle
Überschriften erhalten eine Serifenschrift, funktionale Bedienelemente eine
Sans-Serif-Schrift. Semantische Rückmeldefarben bleiben getrennt.

## Gemeinsame Rollen

Die Startseite liegt auf `index.html`, der eigenständige Lernbereich auf
`lernen.html`. Alle Seiten verwenden die semantischen Rollen aus `tokens.css`.
Navigation, Footer, Katalogseitenleiste und portierte Select-Menüs besitzen keine
separate fest eingebaute Dunkelpalette mehr. Light/Dark, hoher Kontrast und
alternative Statusfarben verwenden dieselbe Vererbung.

| Datei | Verantwortung |
| --- | --- |
| `styles/tokens.css` | Farb-, Typografie-, Abstands- und Formrollen |
| `styles/character.css` | Navigation, Controls, Dialoge und Footer |
| `styles/editorial-identity.css` | Einstieg, gemeinsame Inhaltsstile, FAQ |
| `styles/magazine.css` | Redaktionelle Raster, Bildstrecken und Release-Inhalt |
| `styles/learning-identity.css` | Lernkomponenten und ihre Zustände |
| `styles/workspace.css` | Lernhöhe, Werkzeugdialoge und kleine Viewports |
| `styles/accessibility.css` | Textgröße, Kontrast und Statusfarben |
| `styles/learning-overview.css` | Kennzahlen, Katalogkarten und Bildabschnitt |

## Magazin statt Textbox

Alle sechs Informationsseiten haben einen Bild/Text-Auftakt und eigene Kapitel.
Zweispaltige Kapitel stehen neben breiten Vergleichen und Bildstrecken. Quellen
stehen auf großen Bildschirmen in drei, auf mittleren in zwei Spalten. Reiseziele
verwenden ebenfalls ein responsives Raster. Impressum und Datenschutz gliedern
ihre vorhandenen Texte in ruhigere zweispaltige Kapitel.

Die pauschale Begrenzung aller Absätze auf 78ch entfällt. Die konkrete
Spaltenbreite bestimmt die Lesebreite. Tabellen bleiben horizontal erreichbar;
unter 800 px werden Kapitel einspaltig. Im Grundlagen-Dialog bleibt der Text
linear; zusätzliche redaktionelle Fotos werden dort ausgeblendet.

Die Grundlagen wurden als zusammenhängende Sachtexte neu formuliert. Katalogfragen,
Lösungsschlüssel und Bewertungsregeln bleiben unverändert. Bildunterschriften wurden
entfernt; Alternativtexte und der eigenständige Zugang zur Geschichte bleiben erhalten.

## Originalfotos

Alle 15 hochgeladenen Fotos wurden wiederhergestellt. Neun ausgewählte Motive
werden als lokale WebP-Derivate eingesetzt. Die Dateien wurden verkleinert und
anhand ihrer EXIF-Orientierung ausgerichtet; der Hintergrund des Strandmotivs wurde zur Entfernung der Personen retuschiert.
EXIF-Daten werden nicht in die ausgelieferten Derivate übernommen.

| WebP-Datei unter `assets/public/` | Original |
| --- | --- |
| `huendin-sonne.webp` | `20160502_125326.jpg` |
| `huendin-strand.webp` | `20171015_151404.jpg` |
| `huendin-miteinander.webp` | `20171015_150310.jpg` |
| `huendin-pfote.webp` | `20180330_215639.jpg` |
| `huendin-auge.webp` | `IMG-20200124-WA0003.jpg` |
| `huendin-nase.webp` | `IMG-20200124-WA0008.jpg` |
| `huendin-draussen.webp` | `FILE33536.JPG` |
| `huendin-ruhe.webp` | `IMG-20220814-WA0000.jpg` |
| `zwei-hunde.webp` | `FILE36046.JPG` |

Die beiden alten KI-Platzhalter sind nicht mehr verlinkt. Bestehende lokale
Kopien bleiben optional im Deployment zulässig. Das Bild der persönlichen
Entstehungsgeschichte bleibt erhalten.

## Prüfung und Übernahme

99 Tests sowie Daten-, lokale Verweis- und SEO-Prüfung bestehen mit der aktuellen
Projekt-ZIP. Die vorhandenen Informationsabsätze, Listen und Überschriften sowie
alle bisherigen IDs wurden mit dem Ausgangsstand abgeglichen. Die geprüften
normalen Text-/Flächenpaare erreichen mindestens 5,44:1.

Eine visuelle Browser- und Tastaturprüfung konnte in dieser Umgebung nicht
abgeschlossen werden: Der lokale Chromium-Start scheitert an gesperrten
System-Sockets; der separate Vorschaubrowser erreicht den lokalen Server nicht.
Die tatsächlichen Bildausschnitte und Umbrüche deshalb vor Veröffentlichung
prüfen, besonders bei 320 px, Textvergrößerung und im Lernbereich.

Das angepasste Serverskript muss vor einem späteren Deployment erneut installiert
werden. Es berücksichtigt auch die bereits verwendeten Überblicksmodule.

## Verfeinerung des Lernbereichs und der Bildgrößen

Alle Seiten verlinken dieselben sechs Hauptziele einschließlich Startseite.
Suche und Filter stehen direkt im Lernbereich; der doppelte Katalogtitel bleibt
nur für assistive Technologien erhalten. Der Grundlagenzugang liegt in der
Seitenleiste. Dialoge für Lernwerkzeuge besitzen oben einen Schließen-Button.

Die Grundlagenbilder behalten breite, gleichwertige Bild-/Textspalten. Die
Bildhöhe folgt auf Desktop dem zugehörigen Textblock. Mobil erhält der Bildrahmen 220–320 px Höhe. Die schmalen
Bildspalten und zusätzlich aufgeteilten Textabsätze der vorherigen Fassung
entfallen; schmale Ansichten bleiben einspaltig. Der Seitenauftakt besitzt
wieder seine breite Bildspalte und einen kompakteren Textbereich. Der letzte Bildabschnitt
in „Gut zu wissen“ entfällt. Der breite Bildmoment in „Haltung & Recht“ zeigt
statt des Strandfotos die ruhende Hündin zu Hause.

Blau/Orange betrifft die semantischen Richtig-/Falsch-Rollen. Das A11y-Menü zeigt
dieselben Rollen sofort als Beispiel und erläutert den begrenzten Geltungsbereich.

### Bildhöhe und intrinsische Abmessungen

Bei redaktionellen Bildern setzt `magazine.css` ausdrücklich `height: auto`,
damit die im HTML hinterlegte intrinsische Höhe die CSS-Seitenverhältnisse
nicht übersteuert. Auf der Grundlagenseite liegen die Fotos in eigenen Rahmen; die Bilder sind
darin absolut positioniert. Deshalb bestimmen die Textblöcke die gemeinsame
Zeilenhöhe, nicht die intrinsischen Bildhöhen. `object-fit: cover` beschneidet den
Ausschnitt innerhalb des breiten Rahmens, ohne das Foto zu verzerren. Die
HTML-Abmessungen bleiben als Angaben zum Originalformat erhalten.

### Einheitliche Bild-Titelbereiche und Update-Zugang

Alle sechs Informationsseiten verwenden denselben Bild-Titelbereich mit
`height: clamp(300px, 22vw, 340px)`. Die bisherige Quellen-Darstellung hatte
bereits eine Bild-Mindesthöhe von 300 px; 200 px war daher keine feste
Desktophöhe. Titelgröße, Innenabstände und Bildrahmen sind nun gemeinsam
definiert. Die Sonderregeln des Grundlagen-Titelbereichs entfallen.

Mobil wächst der Textbereich nach Inhalt, während die Bildhöhe 160–200 px
beträgt. Bei vergrößerten A11y-Texten entfällt auch auf Desktop die feste Höhe,
damit Inhalte erreichbar bleiben. Die Bilder im Grundlagen-Haupttext folgen der jeweiligen Textblockhöhe und
bleiben unabhängig vom gemeinsamen Titelbereich.

„Was ist neu?“ öffnet im Footer das aktuelle Update erneut. Im Lernbereich
liegt derselbe Zugang bei den kompakten Informationslinks der Seitenleiste.
Die bereits gesehene Version verhindert ausschließlich das automatische Öffnen.

### Letzte Bild- und Bedienkorrekturen

Die drei Fotos im Grundlagen-Haupttext besitzen einen eigenen Rahmen. Das
zweispaltige Kapitel streckt die Bildspalte auf die Höhe der Textspalte; das
Foto füllt den gesamten zugehörigen Rahmen ohne Bildunterschrift. Die absolut positionierten Fotos vergrößern die Kapitel nicht selbst.
Der Sonnen-Ausschnitt im Titel und der Pfoten-Ausschnitt sitzen tiefer im Rahmen.
„Haltung & Recht“ zeigt im Kopf das Originalfoto mit beiden Hunden.

Die dauerhafte Aktionsleiste des Lernbereichs zeigt Sofort-Feedback,
Zwischenergebnis und Katalog-Auswertung neben der Fragennavigation. Der
Auswertungsdialog und sein Auslöser entfallen. Die vorhandenen Aktionen wurden
verschoben, ihre IDs, Ereignisbindungen und Bewertungsregeln bleiben erhalten.
Prüfungssimulationen behalten ihre bisherigen Sperren bis zur Auswertung.

## Redaktioneller Stand und Bedienkorrekturen

Die Grundlagen erzählen die Themen Einzug, Lernen, Begegnungen, Sicherheit und
Versorgung in zusammenhängenden Absätzen. Die fachlichen Grundlagen für
belohnungsbasiertes Lernen und bedarfsgerechte Haltung wurden am 17. November
2026 mit AVSAB und § 2 TierSchHuV abgeglichen; siehe `EDITORIAL_NOTES.md`.

Der Basispool ist neutral benannt. Die sechs Kataloge und getrennten Lernstände
bleiben erhalten. Alle vier Testreihen sind als unverbindliche, geschätzte
Prüfungssimulationen eingeordnet, auch im sichtbaren Hinweis vor ihren Fragen.
Die MG-Sondereinordnung auf der Quellenseite ist durch einen allgemeinen
Weiterverweis zu den Simulationsannahmen ersetzt.

FAQ-Gruppen schließen jeweils den anderen Eintrag. Ortsangaben stehen in einem
breiten Kartenraster und öffnen ihre unveränderten Inhalte im gemeinsamen
Dialog. Ohne JavaScript bleiben native Aufklappbereiche nutzbar. Ein dezenter
Button führt nach längerem Scrollen zum Seitenanfang; Reduced Motion gilt auch
dabei. Die aktive Navigation behält auf Hover und Tastaturfokus passende Farben.


## Modern Editorial Learning – erste Ausbaustufe (10. Dezember 2026)

- `tokens.css`: Tiefes Waldgrün (`#234536`), Naturweiß (`#f6f5ee`), Weiß,
  Salbei (`#dce8d3`) und warmer Apricot-Akzent (`#edc9a9`). Die Rollen für
  Fehler, richtige Antworten und fehlende Antworten bleiben unverändert.
  Redaktionelle Kontrastflächen verwenden `--feature-bg`, `--feature-ink`,
  `--feature-accent` und `--feature-accent-ink`. Der hohe Kontrast überschreibt
  auch diese Rollen.
- Typografie: Fraunces für Hero, redaktionelle Seitenauftakte und ausgewählte
  Abschnittstitel; Inter für funktionale Texte. Beide Familien werden lokal
  als variable WOFF2-Schriften in normalen und kursiven Schnitten eingebunden.
  Die Konvertierung der bereitgestellten TTF-Dateien erfolgt einmalig lokal
  mit `scripts/prepare-fonts.py`; Achsen, Zeichensatz und OFL-Lizenzen bleiben
  erhalten. `font-display: swap` und die System-Fallbacks verhindern unsichtbare
  Texte während des Ladens. Keine externen Font-Requests.
- Einstieg: Zwei Hauptaktionen führen direkt zur Katalog- und Testauswahl.
  Persönliches Foto, Geschichte und Fortsetzung eines laufenden Tests bleiben
  erhalten. Auf kleinen Bildschirmen wird das Bild kompakter zugeschnitten.
- Kataloge: Vollbreiter Gesamtkatalog und sechs Themenkarten mit einheitlichen
  dekorativen SVG-Linienicons; Fragenzahlen sind sekundäre Metadaten.
- Prüfungsauswahl: Kompakte zweispaltige Einträge, auf kleinen Bildschirmen
  einspaltig. Die ersten zwei Reihen sind direkt sichtbar; weitere Profile
  bleiben über die bestehende aufklappbare Liste erreichbar.
- Lernüberblick: Bei fehlendem gültigem Lernstand werden keine leeren
  Kennzahlen angezeigt. Gespeicherte Fortschritte, Profile, Prüfergebnisse und
  Fortsetzungslinks behalten ihre bisherige Funktion.

Die erste Ausbaustufe verändert weder den Fragenbestand noch die Bewertung,
Prüfungsbedingungen, Navigationsstruktur oder Speicherformate. Weitere
redaktionelle Kapitel- und Lernworkspace-Layouts werden erst nach Beurteilung
der visuellen Richtung weiterentwickelt.
