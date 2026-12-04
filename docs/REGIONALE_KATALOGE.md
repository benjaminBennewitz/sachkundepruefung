# Regionale Lernkataloge

Die Seite „Quellen & Originalunterlagen“ enthält die öffentlichen Quellen für Rhein-Sieg,
StädteRegion Aachen, Leverkusen, Köln (Mai 2019), Rhein-Kreis Neuss und Bonn sowie die
Heinsberger Vereinsfassung. Die frühere Köln-Fassung bleibt einschließlich Lernstand
erhalten. Sechs freigegebene Fassungen sind im Lernmodus direkt auswählbar.

## Abgleich vom 3. Dezember 2026

Der Abgleich erfasst Frage- und Lösungsnummern in den über die Quellenübersicht verlinkten Vorlagen.
Die Lösungsbuchstaben der getrennten Schlüssel passen zu den jeweils angebotenen Optionen. In
Leverkusen stehen die Lösungen unmittelbar bei den Fragen. Im Rhein-Sieg-Kreis ist die Option C
bei B16 in der Vorlage leer. Der Trainer zeigt A, B und D mit ursprünglichen Buchstaben und
übernimmt den hinterlegten Schlüssel A/B.

| Katalog | Vorlage und Geltungsbereich | Aktive Fragen | Lösungen |
| --- | --- | ---: | --- |
| Köln | Mai 2019, § 3 und § 10 | 123 | PDF-Seiten 19–20 |
| Bonn | Historischer Bogen, PDF-Metadaten 2003, § 3 und § 10 | 116 | Drei separate PDF-Dateien A, B und C auf der städtischen Seite |
| StädteRegion Aachen | PDF von 2015 laut Dateiname und Metadaten, § 3 und § 10 | 124 | PDF-Seiten 23–26, danach Material zum Verhaltenstest |
| Leverkusen | PDF-Metadaten August 2018, § 3 über das Kommunalportal belegt | 116 | Markierungen und Zuordnungslösungen direkt im Fragebogen |
| Rhein-Sieg-Kreis | MFB-05-02-00, Fassung 04, § 3 laut Kreisveterinäramt | 114 | PDF-Seiten 26–28 |
| Rhein-Kreis Neuss | 16. Dezember 2014, § 3 und § 10 | 115 | PDF-Seiten 22–24, A11 entfällt |

Der Betreiber hat den Erhalt der E-Mail-Freigaben bestätigt. Die Nachweise verbleiben beim Betreiber.
Gleiche Fragen verwenden eine gemeinsame Referenz. Jede Katalogposition behält ihre eigene
Originalnummer und Seitenangabe. Bildaufgaben mit gleichen Motiven und gleicher Zuordnung
verwenden dieselbe Abbildung.

| Katalog | Eigene Fragen | Geteilte Fragen |
| --- | ---: | ---: |
| Köln · Mai 2019 | 79 | 44 |
| Bonn | 78 | 38 |
| StädteRegion Aachen | 40 | 84 |
| Leverkusen | 33 | 83 |
| Rhein-Sieg-Kreis | 92 | 22 |
| Rhein-Kreis Neuss | 6 | 109 |

Eine Frage zählt als geteilt, wenn dieselbe ID bereits im bisherigen Bestand liegt oder
in mehreren der sechs regionalen Kataloge vorkommt. Die 708 Katalogpositionen
verwenden 348 neu gespeicherte Fragen sowie Referenzen auf den bisherigen Bestand.

„Alle Quellen“ zeigt 750 Fragen. Der Import ergänzt den bisherigen 400er-Pool um
350 Fragen oder Varianten anhand derselben Signatur wie beim Katalogvergleich. Darunter
sind zwei Fragen aus dem vorhandenen Datenbestand, die zuvor nur in Einzelkatalogen
lagen. Die bisherigen 400 Positionen und ihre IDs bleiben für gespeicherte Lernstände
erhalten. Prüfungsprofile erhalten weiterhin ihre bestehenden Fragenpools.

Die Kreisjägerschaft Essen und die Hunde-Uni-Ruhr in Mülheim sind Fundstellen für die frühere,
bereits im Trainer abgebildete Kölner Fragenfassung. Die Fundstellen sind keine Belege für
einen eigenen amtlichen Essen- oder Mülheim-Katalog. Heinsberg bleibt eine Vereinsquelle.
Düren bleibt bis zur Klärung von Fassung und Lösungsschlüssel zurückgestellt.

## Vollständigen Fragenstand gesammelt importieren

Die Eingabe ist eine oder mehrere lokal vorbereitete JSON-Dateien mit je einem Katalogobjekt
oder einem Array solcher Objekte. Alle gewünschten regionalen Kataloge zusammen übergeben;
der Schreibmodus ersetzt das regionale Datenmodul als Ganzes. Die JSON-Dateien mit privater
Freigabedokumentation außerhalb des öffentlich ausgelieferten Ordners halten. Öffentlich
ausgeliefert werden ausschließlich die benötigten Frageobjekte und Katalogreferenzen.

```cmd
node scripts\import-regional-catalogues.mjs daten\kataloge.json --check-only
node scripts\import-regional-catalogues.mjs daten\kataloge.json
node scripts\prepare-deployment.mjs --check-only
```

Der Import liest keine PDF-Dateien und lädt keine Daten aus dem Internet. Er verlangt eine
dokumentierte Nutzungsgrundlage je Katalog und prüft Daten und vorhandene Bilder, nicht
deren Rechtsstatus oder die sachliche Aktualität. Die vorhandenen Übungstests, der
Basispool und die bisherigen Lernstände bleiben unverändert.

| Katalog-ID | Aktive Fragen |
| --- | ---: |
| `rhein-sieg` | 114 |
| `aachen` | 124 |
| `leverkusen` | 116 |
| `koeln-2019` | 123 |
| `rhein-kreis-neuss` | 115 |
| `bonn-historisch` | 116 |

### Eingabeformat

Felder auf Katalogebene: `id`, `permission` (interner Nachweistext),
`entries` (vollständige Liste in Originalreihenfolge) und, sofern erforderlich,
`expectedCount`. Nicht aktive Originalnummern, etwa „entfällt“, bleiben aus der
Liste entfernt; die übrigen Originalnummern werden nicht neu nummeriert.

Eine Position enthält `sourceId`, optional `sourcePage`, sowie genau eines der
Felder `ref` (bestehende Fragen-UID, nur bei fachlich identischem Inhalt) oder
`question`. Eine neue Multiple-Choice-Frage enthält `type: "multi"`, `prompt`,
`category`, `options` (z. B. `["A","B"]`), `answers` (Antworttexte je Option),
`correct` (Lösungstokens), `requiresVisual` und `images`. Für `type: "mapping"`
zusätzlich `mappingKeys`, `mappingChoices` und `mappingLabels` angeben; Lösungen
haben dann das Format `A:1`. Neue freigegebene Bilder liegen unter
`assets/questions/regional/`. Vorhandene identische Aufgabenbilder können mit
ihrem bestehenden Pfad wiederverwendet werden.

Der Import teilt nur gleiche Fragen. Inhaltlich andere Formulierungen,
Antwortoptionen, Lösungsschlüssel oder Bilder ergeben eine eigene Frage.
Unterschiede in der Reihenfolge von Lösungen ändern die Frage nicht. Ein
gemeinsam gespeicherter Inhalt zeigt beim Lernen trotzdem die Originalnummer
und Quelle des gerade ausgewählten Katalogs.
