# Regionale Lernkataloge

Die Seite „Quellen & Originalunterlagen“ enthält die öffentlichen Quellen für Rhein-Sieg,
StädteRegion Aachen, Leverkusen, Köln (Mai 2019), Rhein-Kreis Neuss und Bonn sowie die
Heinsberger Vereinsfassung. Die frühere Köln-Fassung bleibt einschließlich Lernstand
erhalten. Sechs freigegebene Fassungen sind im Lernmodus direkt auswählbar.

## Themenkataloge des Trainers

Die Startseite bietet „Alle Fragen“, Verhalten, Erziehung, Haltung und Pflege,
Gesundheit, Recht und Schaubilder an. Alle Themen greifen auf denselben Lernstand zu.
Eine Frage kann mehreren Themen zugeordnet sein. Die Schaubilder sind zusätzlich
nach ihrem fachlichen Inhalt einsortiert.

Die Einteilung greift Begriffe aus den dokumentierten
[Paderborner Sachgebieten](PADERBORN_PRUEFUNG.md#sachgebiete-in-der-beh%C3%B6rdlichen-bezeichnung)
und den [Recklinghäuser Themen](RECKLINGHAUSEN.md#auswahl-und-bewertung-im-trainer) auf.
Körpersprache und Sozialverhalten erscheinen unter Verhalten, Lernverhalten unter
Erziehung. Welpenkauf und Aufzucht gehören zu Haltung und Pflege. Fragen zur
Öffentlichkeit oder zu Hund und Mensch sind ihrem konkreten Inhalt zugeordnet.
Allgemeines Recht und Fragen zum LHundG NRW sind gemeinsam unter Recht auffindbar.
Die Startseitenkataloge bilden die Themen des Trainers ab. Die in den
Prüfungsprofilen hinterlegte Auswahl und Wertung richtet sich weiterhin nach
dem jeweiligen dokumentierten Stand.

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

Beim damaligen Import wuchs „Alle Quellen“ auf 750 Fragen. Der Import ergänzte den damaligen 400er-Pool um
350 Fragen oder Varianten anhand derselben Signatur wie beim Katalogvergleich. Darunter
sind zwei Fragen aus dem vorhandenen Datenbestand, die zuvor nur in Einzelkatalogen
lagen. Die bisherigen 400 Positionen und ihre IDs bleiben für gespeicherte Lernstände
erhalten. Prüfungsprofile behalten ihre bestehenden Fragenpools. Der aktuelle
Gesamtpool umfasst 747 Fragen. Die [neu formulierten Kammerfragen](PRUEFUNGSZUORDNUNG.md#frühere-pause-und-redaktionelle-wiedereinbindung) bilden einen eigenen Katalog mit 197 Positionen.

Die Kreisjägerschaft Essen und die Hunde-Uni-Ruhr in Mülheim sind Fundstellen für die frühere,
bereits im Trainer abgebildete Kölner Fragenfassung. Die Fundstellen sind keine Belege für
einen eigenen amtlichen Essen- oder Mülheim-Katalog. Heinsberg bleibt eine Vereinsquelle.
Dürens übersandte Fassung und Lösungsschlüssel sind abgeglichen. Die Veröffentlichung
und eine Simulation bleiben bis zur Freigabe und fachlichen Einordnung zurückgestellt.
Siehe den Abschnitt „Kreis Düren“.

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

## Prüfungssimulation Rheinisch-Bergischer Kreis

Quellen sind die schriftliche Auskunft vom 4. Dezember 2026 des Veterinäramtes,
gezeichnet „Im Auftrag Schönfeld“, und die übermittelte 26-seitige Ausgabe
MFB-05-02-00, Fassung 04. Die [amtliche Serviceseite des Kreises](https://www.rbk-direkt.de/dienstleistung/322/hund---sachkunde-zur-hundehaltung-nachweisen)
bestätigt Umfang, Bestehensgrenze, Terminabsprache, Personalausweis, Regelgebühr
und Barzahlung. Die einmalige Wiederholung und mögliche Ermäßigung auf 40,00 €
bei Tierheimübernahme sind nach Angaben der schriftlichen Auskunft erfasst.

Abgeglichen wurden Verhalten (A1–A66), Gesundheit (B1–B36), Rechtliches (C1–C12)
und alle 114 Lösungen. Die Lösungsbuchstaben und Zuordnungspaare stimmen mit
Rhein-Sieg überein. A2, A3, A4 und A6 zeigen dieselben Aufgabenbilder und
Bildnummern. Layout-, Satz- und Grammatikunterschiede ohne fachliche Auswirkung
verwenden dieselben Fragenreferenzen. Das betrifft insbesondere A42, A48 und B19
(Grammatik), A9 und B27 (Groß- und Kleinschreibung) sowie A2, A20, A34, A38, B7,
B36, C9 und C10 (Leerzeichen, Bindestriche oder Punktierung). Insgesamt werden
108 Referenzen wiederverwendet.

| Originalnummer | Unterschied zum vorhandenen Trainerbestand |
| --- | --- |
| A47 | Antwort C vollständig übernommen. Der Rhein-Sieg-Datensatz enthält einen gekürzten Mittelsatz. |
| A54 | Rheinisch-Bergischer Wortlaut der Antwort C mit „seinen/ihren“ übernommen. |
| B16 | „Er soll nüchtern sein“ ist C in Rhein-Berg und D in Rhein-Sieg. Beide Schlüssel lauten A/B. |
| B21 | Der Satz zur tierärztlichen Verschreibung in Antwort B steht in beiden PDFs und fehlte im Rhein-Sieg-Datensatz. |
| C8 | Antwort D wurde einschließlich Sachkundenachweis und Nachweis der Unterbringung übernommen. Der bisherige Rhein-Sieg-Datensatz enthält den Text gekürzt. |
| C11 | Antwort C nennt vollständig, wer die Verhaltensprüfung durchführen kann. Der bisherige Rhein-Sieg-Datensatz enthält den Text gekürzt. |

Die sechs Varianten werden für die Prüfungssimulation referenziert. Der
Lernbereich „Alle Quellen“ führt diese sechs prüfungsspezifischen Varianten nicht. Die Simulation
verwendet die bestehende Zufallsauswahl ohne festes Themenkontingent und wertet
27 vollständig richtige von 38 Fragen als bestanden. Die Dauer und eine feste
Themenverteilung sind in der schriftlichen Auskunft nicht angegeben.

## StädteRegion Aachen

Die schriftliche Behördenauskunft vom 7. Dezember 2026 bestätigt 50 Fragen
auf einem ausgehändigten Bogen und mindestens 35 vollständig richtige Antworten
(70 %). Das Amt empfiehlt die veröffentlichte Fragensammlung zur Vorbereitung.
Sie ist bereits als 124er-Lernkatalog eingebunden. Die neue Simulation
referenziert dieselben Fragen, Nummern, Abbildungen und Lösungsschlüssel.

Die zufällige Ziehung ohne feste Themenquote und die exakte Wertung ohne
Teilpunkte sind Regeln der unverbindlichen Simulation. Eine amtliche Auswahl
ausschließlich aus dem veröffentlichten Bogen und ein Zeitlimit sind nicht
bestätigt.

## Kreis Düren

Verglichen wurde die per schriftlicher Behördenauskunft vom 7. Dezember 2026
übermittelte 23-seitige Fassung. Ihr Deckblatt nennt § 3 und § 10 LHundG NRW.
Der Lösungsteil auf Seiten 21 bis 23 deckt 115 Aufgaben ab (A: 57, B: 48, C: 10).
A11 entfällt. Alle 115 Lösungen entsprechen dem älteren eingebundenen
Kölner Bogen, einschließlich aller Zuordnungspaare. Der Textabgleich erfasste
109 Fragen mit Antwortoptionen, darunter B4 mit den beim PDF-Export separat
erfassten Optionen G und H sowie die beiden bildgebundenen Einzelfragen
A7 und A8. A2, A3 und A5 wurden anhand der Bildnummern und sichtbaren Motive
verglichen. Die textbasierten Zuordnungen A4, A38 und A41 stimmen in Begriffen,
Zielen und Schlüsseln überein. A7 und A8 haben denselben Fragetext und dieselben
Optionen, aber verschiedene Bilder und unterschiedliche Lösungen (A/B bzw. A/C).

Die Übung verwendet den Abgleich als Beleg für die Fragenbasis. Sie zieht
bereits überarbeitete Fragen aus dem älteren Kölner Lernkatalog. Die Dürener
Vorlage wird weder eingebunden noch zum Download angeboten. Die folgende
Liste nennt die für die Übung ausgenommenen fachlich offenen Positionen:

| Frage | Befund und amtliche Grundlage |
| --- | --- |
| A38, A41, A49, A52 | Ältere Aussagen zu Aggression, Dominanz und Rangordnung brauchen eine verhaltensfachliche Einordnung. |
| C1 | Kommunale Regelungen können relevant sein. § 15 LHundG NRW lässt örtliche Regelungen mit weitergehenden Vorschriften unberührt. |
| C2–C3 | Die aktuelle Tierschutz-Hundeverordnung und § 9 LHundG NRW sind maßgeblich. Die Zuchtfrage nennt aus mehreren betroffenen Rassen nur die passende unter den angebotenen Optionen. |
| C4–C5 | §§ 1 und 8 Tollwut-Verordnung differenzieren nach nachgewiesenem wirksamem Impfschutz, Herstellerangaben und Begleitumständen. Die Antwortoptionen sind verkürzt. |
| C6 | § 25 Abs. 4 Nr. 2 LJG-NRW stellt zusätzliche Voraussetzungen auf. Der Schlüssel allein gibt den Tatbestand nicht vollständig wieder. |
| C7–C10 | §§ 3–5, 10 und 11 LHundG NRW regeln Erlaubnis, Befreiung und Kennzeichnung. C8 verkürzt das besondere private bzw. öffentliche Interesse, C10 arbeitet mit Rassebeispielen; bei § 11 zählt die gesetzliche Größen- oder Gewichtsgrenze des ausgewachsenen Hundes. |

Amtliche Normen für den Abgleich:

- [LHundG NRW](https://recht.nrw.de/lrgv/gesetz/27092016-hundegesetz-fuer-das-land-nordrhein-westfalen-landeshundegesetz-lhundg-nrw/)
- [Tierschutz-Hundeverordnung](https://www.gesetze-im-internet.de/tierschhuv/)
- [Tollwut-Verordnung](https://www.gesetze-im-internet.de/tollwv_1991/)
- [Landesjagdgesetz NRW](https://recht.nrw.de/lrgv/gesetz/01042025-landesjagdgesetz-nordrhein-westfalen/)

Das Übungsmodell zieht 30 Fragen und verlangt mindestens 20 vollständig
richtige Antworten. Bestätigt sind 25 bis 30 Aufgaben und höchstens zehn
Fehler. Fester Umfang und exakte Übungswertung sind eigene Annahmen. Rund
15 Minuten sind ein Erfahrungswert. Die Übung läuft ohne Countdown.

## Münster und Paderborn

Münster hat ergänzend zur Auskunft vom 7. Dezember 2026 ausschließlich
Single-Choice bestätigt. Prüfungsdauer, genaue Kategorien und Fragenpool
bleiben offen. Die Stadt empfiehlt die Kölner Fragen zur Vorbereitung.

Beide Übungen ziehen aus den nach Inhalt zugeordneten Fragen der Lernhilfe
und prüfen zusätzlich zur Gesamtquote die Mindestquote je Sachgebiet.
Ein gemeinsamer amtlicher Fragenpool oder die gemeinsame Verwendung
derselben Software ist nicht belegt. Zur Ziehung und Wertung siehe
[Prüfungszuordnung](PRUEFUNGSZUORDNUNG.md) und
[Paderborn](PADERBORN_PRUEFUNG.md).

## Ergänzungen vom 9./10. Dezember 2026

Solingen, Oberhausen und Rhein-Kreis Neuss nutzen vorhandene Lernfragen, ohne neue Originalfragen oder Bilder zu importieren. Paderborn nutzt einen externen, nicht namentlich bekannten Anbieter ohne öffentliche Referenzkataloge; die eigene Fragenverteilung bleibt bestehen. Siehe [Prüfungszuordnung](PRUEFUNGSZUORDNUNG.md).
