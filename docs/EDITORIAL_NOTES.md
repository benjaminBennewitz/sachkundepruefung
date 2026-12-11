# Redaktion und Quellenabgleich – 17. November 2026

Die Grundlagen sind redaktionell neu formuliert. Ihre Kapitel verbinden
zusammengehörige Gedanken statt einzelner Katalogmerksätze. Es wurden keine
Originalfragen, Lösungen, eigenen Essen-Fragen oder Bewertungsregeln geändert.
Die detaillierte rechtliche Orientierung bleibt auf Haltung & Recht; diese
Überarbeitung ist keine vollständige erneute Prüfung aller dortigen Rechtsangaben.

## Fachliche Grundlagen

- [§ 2 TierSchHuV](https://www.gesetze-im-internet.de/tierschhuv/__2.html):
  bedarfsgerechter Auslauf und Betreuung; Sozialkontakte mit den vorgesehenen
  individuellen Ausnahmen. Die Neufassung leitet daraus keine pauschale Pflicht
  zu jedem Hundekontakt ab.
- [AVSAB: Position Statements](https://avsab.org/resources/position-statements/):
  aktuelle Bekräftigung belohnungsbasierter Lernmethoden und Abgrenzung aversiver
  Verfahren. Die Grundlagen beschreiben verständliche Alternativen und
  bewältigbare Lernschritte, keine individuelle Verhaltenstherapie.

## Kataloge und Simulationen

Die Daten des aktuellen Projekts zeigen große inhaltliche Überschneidungen
zwischen dem 398er-Basispool und den Kammerfragen. Daraus folgt keine amtliche
Anerkennung eines Nachweises oder Gleichheit der Katalogfassungen. „Basispool“
ist deshalb neutral benannt; die quellenbezogenen Lernbereiche bleiben getrennt.

Alle vier Testprofile sind unverbindliche, geschätzte Prüfungssimulationen.
Veröffentlichte Eckdaten und persönliche Behördenauskünfte werden weiterhin
als Herkunft benannt; die projektseitige Auswahl und Umsetzung bleiben eine
Annäherung. Nicht jede bekannte Eckzahl ist selbst geschätzt. Die einheitliche
Kennzeichnung betrifft die Simulation als Ganzes. Das Essen-Beispiel enthält
weiterhin 34 Katalogfragen und 16 ausdrücklich gekennzeichnete eigene Fragen.

## Fotobearbeitung

Beim Motiv `huendin-strand.webp` wurden die Personen im Hintergrund mit dem
integrierten Bildwerkzeug entfernt (kein API-/CLI-Aufruf). Auftrag: ausschließlich die Hintergrundpersonen durch
passenden Sand, Vegetation, Wasser oder Himmel ersetzen; Motiv, Hund, Halsband,
Licht und Bildaufbau erhalten. Das Ergebnis wurde visuell geprüft und als lokales
WebP im vorhandenen Format 1000 × 1333 übernommen. Die hochgeladenen Originale
bleiben unverändert. Die Verwendung als Website-Asset ist Bestandteil dieses Patches.

## Prüfung

99 Funktionstests, lokale Verweise, Daten und SEO geprüft. Neue Regressionen
betreffen fehlende richtige Antworten, das Unterdrücken von Lösungshinweisen
im laufenden Test, die gemeinsame Simulationseinordnung, FAQ-Gruppen,
Ortsdialoge und Reduced Motion beim Scrollen. Der vorliegende Patch hat keine
abgeschlossene visuelle Browserprüfung; Bildausschnitte, Dialoggrößen und
Umbrüche müssen vor Veröffentlichung im Zielbrowser kontrolliert werden.


## Ergänzung: Kategorien und Haltungserlaubnis – 17. November 2026

Geprüfte Grundlagen der gezielten Ergänzung:

- LHundG NRW, insbesondere §§ 4 bis 7, 10 und 11, aktuelle Fassung 27.09.2016:
  https://recht.nrw.de/lrgv/gesetz/27092016-hundegesetz-fuer-das-land-nordrhein-westfalen-landeshundegesetz-lhundg-nrw/
- VV LHundG NRW, aktuelle Fassung 07.10.2026, insbesondere Nr. 4, 6.2 und 7:
  https://recht.nrw.de/lrmb/verwaltungsvorschrift/07102026-verwaltungsvorschriften-zum-landeshundegesetz-vv-lhundg-nrw/
- Stadt Düsseldorf, Verfahrensbeschreibung Haltung eines gefährlichen Hundes:
  https://service.duesseldorf.de/suche/-/vr-bis-detail/dienstleistung/403/show
- Amt für Wohnen Dortmund, amtlicher Leitfaden Wohnraummietrecht, Abschnitt Tierhaltung:
  https://www.dortmund.de/dortmund/projekte/rathaus/verwaltung/amt-fuer-wohnen/downloads/mietrecht/mietrecht.pdf

Die Darstellung trennt amtliche Nachweiswege, mietrechtliche Klärung und redaktionelle
Lernempfehlungen. Ein allgemeiner Katalog wird nicht als austauschbarer amtlicher
Nachweis bezeichnet. Es gibt keine Behauptung einer festen Zahl exklusiver §-3-Fragen.
Die Zustimmung zur konkreten Hundehaltung wird nicht als überall identische
Antragsunterlage oder pauschaler mietrechtlicher Genehmigungsanspruch dargestellt.
Die Ergänzung ist keine vollständige erneute Prüfung der Reise- und Ortskapitel.


## Vollständige redaktionelle Durchsicht „Antwort verstehen“ – 19. November 2026

Prüfumfang: alle 66 Einträge in `scripts/learning/explanations.js`, einschließlich
Hinweistexten, Vorbehalten und Bildvergleichsbeschriftungen. Jeder Eintrag wurde mit
der zugehörigen Frage, allen Antwortmöglichkeiten und dem hinterlegten Lösungsschlüssel
abgeglichen. Die sieben erläuterten Hundezeichnungen wurden visuell gesichtet.
34 Einträge wurden präzisiert, 32 unverändert übernommen.

Die getrennten 16 Einordnungen eigener Essen-Beispielfragen wurden zusätzlich
mitgelesen, sind aber keine der 66 „Antwort verstehen“-Erklärungen und bleiben unverändert.
Diese Zusatzsichtung ist keine vollständige neue rechtliche Prüfung des Essen-Moduls.

### Redaktionelle Maßstäbe

- Möglichkeiten nicht in Garantien oder Ausschließlichkeiten umformulieren.
- Beispiele müssen alle genannten Voraussetzungen erhalten, besonders die tatsächliche
  Dauer. Ein Tierarztbesuch ist keine Zeitangabe. Auch wenige Minuten sind keine
  garantierte sichere Tragedauer einer Maulschlaufe.
- Fehlende Gewissheit ist kein Beweis für die Unmöglichkeit einer Antwort.
- Eine unklare Originalantwort nicht durch erfundene Absichten des Herausgebers erklären.
- Katalogschlüssel als Bewertungsvorgabe benennen, nicht als Handlungsauftrag.
- Unterschiedliche Situationen oder undefinierte Begriffe nicht ohne Weiteres als
  direkten Katalogwiderspruch bezeichnen.
- Bildbeobachtung und Deutung der Quelle trennen; keine zusätzlichen Bildmerkmale erfinden.
- Warnzeichen, Anzeichen, Diagnose und gesetzliche Einordnung auseinanderhalten.

### Ergebnis je Eintrag

Nummern beziehen sich auf die Originalfragen der jeweiligen Quellenfassung.
Sie sind keine dauerhaften Positionen in einer gefilterten oder gemischten Anzeige.

| Quellenfassung / Originalfrage | Ergebnis | Begründung |
| --- | --- | --- |
| Rhein-Erft · 203 / 2 | Unverändert | „Nur“ und rassetypische Tendenzen sind bereits klar abgegrenzt. |
| Rhein-Erft · 203 / 4 | Präzisiert | Katalogdefinition ausdrücklich von einer allgemeingültigen Altersgrenze getrennt. |
| Rhein-Erft · 203 / 7 | Präzisiert | Beispiel auf die tatsächliche Tragezeit von wenigen Minuten eingegrenzt; Wartezeit und Gesamtbesuch ausdrücklich ausgeschlossen. |
| Rhein-Erft · 203 / 8 | Präzisiert | Stresswirkung als Möglichkeit statt als für jeden Kampf feststehende Reaktion beschrieben. |
| Rhein-Erft · 203 / 11 | Unverändert | Kein Schutzversprechen aus Beschwichtigung oder dem Wort Welpenschutz. |
| Rhein-Erft · 203 / 16 | Präzisiert | Sichtbare Bildmerkmale und Interpretation der Quelle ausdrücklich getrennt. |
| Rhein-Erft · 203 / 30 | Präzisiert | Geltungsbereich NRW und Rückrufbedingung aus C ausdrücklich aufgenommen. |
| Rhein-Erft · 203 / 33 | Präzisiert | Aufsichtspflicht nicht versehentlich auf kleine Kinder beschränkt. |
| Rhein-Erft · 203 / 40 | Präzisiert | Impfvorschriften, konkreter Kontaktfall und pauschale Aussage über das Vorkommen getrennt. |
| Rhein-Erft · 203 / 42 | Unverändert | Keine pauschale Erlaubnis aus Wohnungsgröße oder Achtstundengrenze. |
| Rhein-Erft · 203 / 48 | Präzisiert | Unbelegte Häufigkeit nicht zur eigenen Tatsachenbehauptung gemacht. |
| Rhein-Erft · 203 / 51 | Unverändert | Fixieren und Anspannung werden gemeinsam betrachtet, nicht jeder Blickkontakt. |
| Rhein-Erft · 203 / 53 | Präzisiert | „Zugestürmt“ nicht zu einer bloßen Annäherung abgeschwächt. |
| Rhein-Erft · 203 / 54 | Präzisiert | Warnzeichen nicht als sicheren Beweis für schlechte Herkunft dargestellt. |
| Rhein-Erft · 203 / 56 | Unverändert | Begrenzte Aussagekraft der Zeichnung wird ausdrücklich offengelegt. |
| Rhein-Erft · 203 / 59 | Präzisiert | Das Wort „kann“ nicht zu einer Lerngarantie verschärft; offene Bedeutung von D kenntlich gemacht. |
| Rhein-Erft · 203 / 69 | Unverändert | Grundverbot, jagdliche Ausnahme und medizinischer Einzelfall getrennt. |
| Rhein-Erft · 203 / 72 | Präzisiert | Unterschiedliche Erziehungsaussagen nicht als bewiesenen Widerspruch derselben Situation bezeichnet. |
| Rhein-Erft · 203 / 74 | Präzisiert | Einzelfallabwägung von einer eigenständigen gesetzlichen Erlaubnis getrennt. |
| Rhein-Erft · 203 / 79 | Unverändert | Mitverursachung und automatische Teilschuld ausdrücklich getrennt. |
| Rhein-Erft · 203 / 81 | Präzisiert | Möglichkeit einer Wirkung, hormoneller Zusammenhang und Garantie getrennt; B nicht künstlich eindeutig gemacht. |
| Rhein-Erft · 203 / 92 | Präzisiert | Vermeidung nicht als Verzicht auf Abklärung oder pauschale Nichtbehandlung erscheinen lassen. |
| Rhein-Erft · 203 / 6 | Unverändert | Gesamtbild und Quellenzuordnung statt Einzelmerkmal als Beweis. |
| Rhein-Erft · 203 / 26 | Unverändert | Sichtbare Haltung wird beschrieben und dem Katalog zugeordnet. |
| Rhein-Erft · 203 / 46 | Präzisiert | Stärke der Haltung und Spielabsicht nicht aus der Zeichnung überinterpretiert. |
| Rhein-Erft · 203 / 65 | Unverändert | Beobachtbare Haltung und Quellenzuordnung sind nachvollziehbar getrennt. |
| Rhein-Erft · 203 / 75 | Präzisiert | Nicht eindeutig sichtbares Ohrmerkmal aus der Bildbeschreibung entfernt. |
| Zugesandter 97er-Bogen / 24 | Präzisiert | Vermutete Herausgeberabsicht durch klare Trennung von Schlüssel und fachlicher Einschränkung ersetzt. |
| Zugesandter 97er-Bogen / 29 | Präzisiert | Den undefinierten Begriff „autoritär“ nicht mit schmerzhafter Erziehung gleichgesetzt. |
| Zugesandter 97er-Bogen / 32 | Unverändert | Instrumentabhängige Anwendung, kein pauschales Herausdrehen mit Pinzette. |
| Zugesandter 97er-Bogen / 33 | Präzisiert | Keine nachträgliche sichere Begründung für E erfunden; kein Bedrängen oder Sofaverbot aus Nichtzählung abgeleitet. |
| Zugesandter 97er-Bogen / 37 | Präzisiert | Nicht gefragte Ausnahme entfernt statt eine unvollständige Erlaubnisbedingung zu ergänzen. |
| Zugesandter 97er-Bogen / 40 | Präzisiert | Antwort C ausdrücklich zugeordnet; kleine Rasse nicht mit allgemeiner Befreiung gleichgesetzt. |
| Zugesandter 97er-Bogen / 42 | Unverändert | Achte Lebenswoche und Alter über acht Wochen präzise unterschieden. |
| Zugesandter 97er-Bogen / 46 | Präzisiert | Nicht aus fehlendem Nachweis auf Unmöglichkeit geschlossen; Kann-Frage als offen gekennzeichnet. |
| Zugesandter 97er-Bogen / 55 | Präzisiert | Familiäre Zugehörigkeit von der Formulierung „gleichberechtigt“ getrennt. |
| Zugesandter 97er-Bogen / 58 | Präzisiert | Schlüssel ausdrücklich von Trainingsauftrag, Fachposition und Rechtsfolge getrennt. |
| Rhein-Erft · 203 / 15 | Präzisiert | Grundausrüstung nicht für jede konkrete Anwendung freigegeben; Katalogschlüssel nicht als Auftrag bezeichnet. |
| Rhein-Erft · 203 / 31 | Unverändert | Kombination von Signalen; Wedeln nicht mit Freundlichkeit gleichgesetzt. |
| Rhein-Erft · 203 / 41 | Präzisiert | Lernkatalogzuordnung nicht als verbindliche Prüfungsantwort jedes Herausgebers bezeichnet. |
| Rhein-Erft · 203 / 57 | Präzisiert | Mehrere Rassen und Besuchsruhe nicht einzeln zu Beweisen für Unseriosität gemacht. |
| Rhein-Erft · 203 / 86 | Unverändert | Mögliche Geste nicht mit nachgewiesener Absicht gleichgesetzt. |
| Rhein-Erft · 203 / 108 | Unverändert | Angebrachtsein und gesetzliche Leinenpflicht unterschieden. |
| Rhein-Erft · 203 / 120 | Unverändert | Oder-Verknüpfung und zusätzliche gesetzliche Gruppen berücksichtigt. |
| Rhein-Erft · 203 / 132 | Unverändert | Mögliche Ursachen nicht als Diagnose des einzelnen Hundes ausgegeben. |
| Rhein-Erft · 203 / 135 | Präzisiert | Verlauf und Häufigkeit nicht über den Wortlaut hinaus erklärt; passende Fachquelle statt allgemeiner Zyklusseite. |
| Rhein-Erft · 203 / 137 | Unverändert | Mögliche Anzeichen nicht als sichere Diagnose oder Verhalten jeder Hündin dargestellt. |
| Rhein-Erft · 203 / 140 | Unverändert | Konkrete Verhaltensänderung und Kann-Aussage werden erhalten. |
| Rhein-Erft · 203 / 154 | Unverändert | Anzeichen nicht mit sicherem Befallsnachweis gleichgesetzt. |
| Rhein-Erft · 203 / 159 | Unverändert | Unklare Ursachenzuschreibung in A wird nicht nachträglich gerechtfertigt. |
| Rhein-Erft · 203 / 161 | Unverändert | Rassenunterschiede nicht mit festen Individualeigenschaften gleichgesetzt. |
| Rhein-Erft · 203 / 174 | Präzisiert | Mehrdeutiges „dieser Schlüssel“ und vermeintlicher Auftrag zur Anwendung entfernt. |
| Rhein-Erft · 203 / 181 | Unverändert | Herkunft weder als Diagnose noch als allgemeiner Häufigkeitsbeleg ausgegeben. |
| Rhein-Erft · 203 / 188 | Präzisiert | Regelmäßigen Kontakt nicht pauschal mit Überforderung gleichgesetzt. |
| Rhein-Erft · 203 / 193 | Präzisiert | „Nur kümmern“ auf Aufmerksamkeit bei der Begrüßung eingegrenzt, keine allgemeine Versorgungsregel. |
| Rhein-Erft · 203 / 198 | Unverändert | Verkürzte Antwortmöglichkeiten nicht als vollständige gesetzliche Voraussetzungen dargestellt. |
| Rhein-Erft · 203 / 202 | Unverändert | Gefragte falsche Aussagen werden deutlich von wahren Aussagen getrennt. |
| Zugesandter 97er-Bogen / 2 | Unverändert | Herstellerbezogene Gültigkeit nicht durch ein pauschales Dreijahresintervall ersetzt. |
| Zugesandter 97er-Bogen / 5 | Unverändert | Zusätzliche Altersphase im Schlüssel wird nicht als allgemein gesicherte Phasengrenze behauptet. |
| Zugesandter 97er-Bogen / 7 | Präzisiert | Allgemeine Ursachenfrage nicht als Diagnose eines konkreten Hundes behandelt. |
| Zugesandter 97er-Bogen / 13 | Unverändert | Zuordnungen bleiben quellengebunden; Rute allein wird nicht zur Diagnose. |
| Zugesandter 97er-Bogen / 14 | Unverändert | Bedeutung mehrerer Rechtsgebiete nicht mit gleichzeitiger Anwendbarkeit verwechselt. |
| Zugesandter 97er-Bogen / 17 | Präzisiert | Mögliche Übertragungswege nicht zu sicherer Infektion bei jedem Kotkontakt gemacht. |
| Zugesandter 97er-Bogen / 27 | Unverändert | Zeitfenster nicht als sichere Fruchtbarkeits- oder Verhütungskalenderregel dargestellt. |
| Zugesandter 97er-Bogen / 43 | Unverändert | Größenstaffel und offene Haltungsumstände statt pauschaler Rassenregel. |
| Zugesandter 97er-Bogen / 57 | Unverändert | Hauptsächliche und ausschließliche Sinneswahrnehmung getrennt. |

### Gezielt herangezogene Grundlagen

- [Bundestierärztekammer: Gefahr durch falschen Maulkorb](https://www.bundestieraerztekammer.de/presse/archiv/16/2016/gefahr-durch-falschen-maulkorb/1245): kurzzeitiger Einsatz, Hecheln und Grenzen enger Maulschlaufen.
- [TVT: Merkblatt 145 Maulkorbtraining](https://www.gtvmt.de/wp-content/uploads/2023/03/TVT_MB_145_Maulkorbtraining.pdf): Maulschlaufe nicht als Trainings- oder Alltagsmaulkorb.
- [AVSAB: Position Statements](https://avsab.org/resources/position-statements/): belohnungsbasiertes Training und Abgrenzung aversiver Verfahren.
- [WSAVA: Reproduktionsleitlinie](https://onlinelibrary.wiley.com/doi/full/10.1111/jsap.13724): keine pauschale Verhaltensgarantie durch Kastration.
- [LGL: Alleinfuttermittel](https://www.lgl.bayern.de/tiergesundheit/futtermittel/ueberwachung/ue_2025_alleinfuttermittel.htm): Fertigfutterbegriff und Bedarfsdeckung.
- [LGL: Zecken entfernen](https://www.lgl.bayern.de/gesundheit/infektionsschutz/infektionskrankheiten_a_z/borreliose/zecken_entfernen.htm): Grenzen der pauschalen Drehanweisung.
- [Merck Veterinary Manual: Verhaltensmodifikation](https://www.merckvetmanual.com/dog-owners/behavior-of-dogs/behavior-modification-in-dogs): behutsame Annäherung statt Überforderung.
- [Merck Veterinary Manual: Scheinträchtigkeit](https://www.merckvetmanual.com/reproductive-system/reproductive-diseases-of-the-female-small-animal/pseudopregnancy-in-small-animals): unterschiedliche klinische Ausprägungen; keine Behandlungsschemata übernommen.
- [ESCCAP: Würmer bei Hunden](https://www.esccap.de/parasiten/wuermer/wuermer-bei-hunden/): mögliche Übertragungswege statt Infektionsgarantie.
- [AVA: Sozialisation und Gewöhnung](https://www.ava.com.au/policy/puppy-and-kitten-socialisation-and-habituation): frühe sensible Entwicklung und individuell angepasste Erfahrungen.
- [Landesforstgesetz NRW](https://recht.nrw.de/lrgv/gesetz/30102026-landesforstgesetz-lfog/): allgemeine Waldregel, § 2 Absatz 3.
- [LHundG NRW](https://recht.nrw.de/lrgv/gesetz/27092016-hundegesetz-fuer-das-land-nordrhein-westfalen-landeshundegesetz-lhundg-nrw/): insbesondere §§ 3 bis 5, 8, 10 und 11.
- [TierSchG § 6](https://www.gesetze-im-internet.de/tierschg/__6.html): gesetzliche Ausnahmen von Eingriffsverboten.
- [TierSchHuV § 2](https://www.gesetze-im-internet.de/tierschhuv/__2.html): Altersgrenze und schmerzhafte Mittel.
- [TierSchHuV § 6](https://www.gesetze-im-internet.de/tierschhuv/__6.html): größenabhängige Zwingerflächen und zusätzliche Voraussetzungen.
- [TollwV § 9](https://www.gesetze-im-internet.de/tollwv_1991/__9.html): Unterscheidung von Impfschutz und Maßnahmen nach möglichem Kontakt.
- [BGB § 254](https://www.gesetze-im-internet.de/bgb/__254.html): ursächlicher Beitrag statt automatischer Teilschuld.

### Grenzen und technische Erhaltung

Dies ist eine redaktionelle Prüfung auf Widersprüche und Interpretationsrisiken,
keine Garantie, dass jede Originalfrage eindeutig oder fachlich aktuell ist.
Unklare Originale bleiben als solche erkennbar. Original-PDFs wurden nicht vollständig
neu abgeglichen; die aktuelle Prüfungsverwendung zugesandter Fassungen wird nicht bestätigt.
Die übrigen Fragen ohne Erklärung wurden durch diesen Auftrag nicht vollständig geprüft.

Originalfragen, Antworttexte, Schlüssel, Reihenfolge, Bewertung und Speicherzustände
bleiben unverändert. Die Versionskennung des Erklärungsskripts auf `lernen.html`
wurde erhöht, damit Browser die überarbeiteten Texte laden.


## Fehlende Zuordnungsbegriffe – 19. November 2026

Der bereitgestellte 97er-Originalbogen „Übungsfragen Sachkunde §6 LHundG NRW
Rhein-Erft-Kreis.pdf“ wurde gezielt auf PDF-Seiten 13, 14 und 17 visuell geprüft.
Die vorhandenen Bildausschnitte enthalten die Bilder und ihre Buchstaben, nicht
aber die daneben beziehungsweise darüber gedruckten Begriffe. Im Datenimport
fehlten diese Beschriftungen bei zwei Aufgaben:

| Stabile Original-UID | Originalfrage | Positionen im Original | Bestehender Schlüssel |
| --- | --- | --- | --- |
| r97-88 | 88 | 1 Spielaufforderung; 2 Aufmerksamkeit; 3 Drohung | 1:C, 2:A, 3:B |
| r97-92 | 92 | 1 Angst, Demut; 2 Ruhe, Entspannung; 3 Unterwürfigkeit | 1:C, 2:B, 3:A |

Im aktuellen Gesamtpool sind dies die Anzeigeplätze 291 und 295. Maßgeblich
bleiben Quelle und Originalnummer, nicht diese abgeleiteten Anzeigeplätze.
`mappingLabels` wurde aus der Originalvorlage ergänzt. Bilder, Fragetexte,
Antworttokens und Lösungen bleiben unverändert. Sämtliche Zuordnungsaufgaben
wurden anschließend auf vorhandene Zeilenbeschriftungen geprüft. Die Datenprüfung
verlangt diese Beschriftungen künftig ausdrücklich, statt nur Bilder und
Lösungspaare zu prüfen. Daraus folgt keine vollständige neue inhaltliche Prüfung
aller Originalkataloge. Der zugesandte Bogen wird nicht als öffentlicher
PDF-Download eingebunden.


## Kölner Bild- und Situationsfragen – 19. November 2026

Abgleich mit der bereitgestellten Datei „Übungsfragen Sachkunde §6 LHundG NRW
Stadt Köln.pdf“: Fragen A7–A10 auf PDF-Seite 3, A26 auf Seite 6 und der
Lösungsschlüssel auf Seite 21. Die Bilder A7/A8 und die Schlüsselseite wurden
zusätzlich visuell geprüft. Keine Änderung der Antworten oder Lösungsschlüssel.

- Gesamtfrage 302 (A2): Übersicht in beiden Größenstufen um 30 % vergrößert
  (260 auf 338 px bzw. 160 auf 208 px Höhe bei ausreichender Breite).
  Seitenverhältnis bleibt 505:318; schmale Viewports begrenzen die Breite.
- 306/307 (A7/A8): Schlüssel A+B bzw. A+C bestätigt. Gegenseitiger Bildvergleich.
  Die Erklärung nennt die Ohrenstellung, behauptet aber keine sichere Diagnose
  und rechtfertigt den Ausschluss von Drohen bei Angst nicht als Verhaltensregel.
- 308 (A9): „mehr fachem“ steht tatsächlich in der Vorlage. Im Trainer rein
  orthografisch zu „mehrfachem“ berichtigt. D bleibt alleinige Kataloglösung;
  ihre fehlenden Sicherheitsbedingungen werden ausdrücklich offengelegt.
- 309 (A10): Schlüssel D bestätigt. Eigengefährdung beim körperlichen Eingreifen
  erläutert; weder gleiche Größe noch Maulkorb als Sicherheitsgarantie behandelt.
  Keine Trenntechnik empfohlen, kein allgemeiner Aufruf zur Untätigkeit.
- 319 (A26): Schlüssel C bestätigt. Anleinen als Wortlautunterschied zu B benannt;
  keine Verpflichtung der anderen Person zum Absetzen ihres Hundes behauptet.
  Kooperationsbereitschaft und Sicherheit am Boden bleiben ausdrücklich offen.

Ergänzende Fachquellen (abgerufen am 19. November 2026):

- Dogs Trust, „Body language“: ganze Körpersprache und Kontext berücksichtigen;
  entblößte Zähne können Warnsignale sein, Angst kann mit Aggression einhergehen.
  https://www.dogstrust.org.uk/dog-advice/understanding-your-dog/body-language
- Dogs Trust, „Recall training“: gesichert üben; Zurückkommen nicht bestrafen.
  Nur Trainingshinweise übernommen, keine britischen Rechtsangaben.
  https://www.dogstrust.org.uk/dog-advice/training/basics/recall-training
- RSPCA, „First aid for your dog“, Abschnitt „Dog fights“: Bissrisiko für
  Eingreifende und mögliche zusätzliche Verletzungen durch Auseinanderziehen.
  https://www.rspca.org.uk/adviceandwelfare/pets/dogs/health/firstaid

Alle fünf neuen Erklärungen tragen einen gesonderten Quellenhinweis. Sie bleiben
bis zur Antwortprüfung verborgen; im laufenden Test bis zur Auswertung.

Die vorhandene Vergleichskomponente gibt die bereits hinterlegte Beschriftung
jetzt auch sichtbar als figcaption aus; zuvor stand sie nur im Alternativtext.


## Ergänzende Rechtserklärungen 388, 396 und 398 – 20. November 2026

Wortlaut und Schlüssel der bereitgestellten Kölner Vorlage geprüft:
B48 auf PDF-Seite 18, C8 und C10 auf Seite 20, Schlüssel auf Seite 23.
Bestätigte Lösungen: B48 = B, C8 = B+C, C10 = A+C+D+E.
Originalfragen, Antworttexte und Lösungsschlüssel bleiben unverändert.

- 388 / B48: § 9 Satz 2 LHundG NRW und VV Nummern 9.1–9.3 grenzen
  das Verpaarungsverbot auf gefährliche Hunde nach § 3 ein. Kein solches
  Verbot für §-10-Hunde. Die Behandlungsvorgabe „spätestens am nächsten Tag“
  ist keine Frist aus § 9. Weder Behandlungsart noch pauschale Pflicht zum
  Trächtigkeitsabbruch werden aus der Norm abgeleitet. Keine medizinische
  Behandlungsempfehlung oder Erfolgsgarantie ergänzt. Die Einschläferung folgt
  nicht aus dem Deckakt; ergänzend § 17 Nummer 1 TierSchG verlinkt.
- 396 / C8: Bullterrier und American Staffordshire Terrier unter § 3 Absatz 2;
  besonderes Haltungsinteresse nach § 4 Absatz 2. Rottweiler unter § 10:
  ebenfalls Erlaubnis, aber ausdrücklich ohne § 4 Absatz 2. „Listenhund“ wird
  nicht als einheitliche rechtliche Kategorie mit identischen Voraussetzungen behandelt.
- 398 / C10: Chippflicht nach § 4 Absatz 1 Nummer 6 und Absatz 7 für
  §-3-Hunde, entsprechend § 10 Absatz 1; für große Hunde nach § 11 Absatz 2.
  Größenmerkmale: ausgewachsen mindestens 40 cm Widerristhöhe ODER 20 kg.
  Rassebeispiele ersetzen keine Einzelfallprüfung. B wird nicht als pauschal
  von jeder Chippflicht befreit dargestellt. Unpräzise Rassenbezeichnungen der
  Vorlage bleiben in den Originalantworten erhalten.

Amtliche Quellen, abgerufen am 20. November 2026:

- LHundG NRW, geltende Fassung ab 27. September 2016:
  https://recht.nrw.de/lrgv/gesetz/27092016-hundegesetz-fuer-das-land-nordrhein-westfalen-landeshundegesetz-lhundg-nrw/
- VV LHundG NRW, Fassung ab 7. Oktober 2026, insbesondere Nummern 9 und 10:
  https://recht.nrw.de/lrmb/verwaltungsvorschrift/07102026-verwaltungsvorschriften-zum-landeshundegesetz-vv-lhundg-nrw/
- § 17 TierSchG:
  https://www.gesetze-im-internet.de/tierschg/__17.html

Die Erklärung zu 388 trägt den sichtbaren Hinweis „Quelle beachten“.
Vorhandene Freigabe nach Antwortprüfung beziehungsweise Testabschluss bleibt erhalten.


## Individuelles Wortlautaudit aller 400 Fragen – 20. November 2026

Basis: dogtest--201126--1132.zip. Alle 400 Fragen des Gesamtpools wurden samt
Antworten und hinterlegtem Schlüssel einzeln gelesen. Suchwörter dienten nur
als Index; keine automatische Regel „absolutes Wort = falsche Antwort“ wurde
zur Bewertung oder Textgenerierung verwendet. Auch richtige Einschränkungen,
Kann-Aussagen, zusammengesetzte Aussagen und negative Fragestellungen wurden
berücksichtigt. Die Prüfung ist kein vollständiges neues medizinisches oder
rechtliches Gutachten über sämtliche Aussagen der Quellen.

Ergebnis: 141 zusätzliche Erklärungen, eine bestehende Erklärung (Frage 2)
präzisiert, 73 bestehende Erklärungen berücksichtigt und unverändert gelassen;
185 Fragen benötigen für diesen Prüfumfang keinen zusätzlichen Text. Insgesamt
sind jetzt 215 optionale Erklärungen vorhanden. Der maschinenlesbare Nachweis
WORDING_AUDIT.json dokumentiert alle 400 UIDs, Reihenfolge, Entscheidung und
Hinweise. Der SHA-256-Wert bindet ihn an den unveränderten Datenbestand.

Beispiele bewusster Grenzen:

- 2/280: „nur“ beschränkt Rasseunterschiede unzutreffend auf das Aussehen.
- 35: „immer“ bei Halterzuordnung ist keine Garantie fehlender aktueller Daten;
  „über“ 20 kg/40 cm ist nicht identisch mit der gesetzlichen Mindestgrenze.
- 134/266: „nur lernen ohne Angst“ ist keine Aussage, dass Angst jegliches
  Lernen ausschaltet. Der geeignete Trainingsrahmen ist zu unterscheiden.
- 178: „nur“ Hecheln/Pfoten verkürzt die physiologischen Wege der Wärmeabgabe.
- 209: „alle Hunde immer“ ist zu weit für eine allgemeine Anleinpflicht.
- 244: „alles zusammen“ verpflichtet nicht zu Körperkontakt bei jedem Signal.
- 278/392: wirksamer Impfschutz UND Begleitung durch eine Person, der der Hund
  gehorcht; Ausnahme aus § 8 TollwV ist keine Befreiung von anderen Anleinpflichten.
- 279/394: C verkürzt § 25 Absatz 4 Nummer 2 LJG-NRW; zusätzliche Bedingungen
  und fehlende mildere Maßnahmen werden erklärt, keine pauschale Abschussbefugnis.
- 328: „gar nicht“ bei Kastration und Aggression ist keine verlässliche Prognose.
- 345: „immer gleiche Ausdrücke“ ist gerade eine richtige eingeschränkte Aussage.
- 375: FSME-Ausschluss in Köln kollidiert mit Frage 176 und ESCCAP.
- 389: „nur in Ihrer Gemeinde geltend“ ist sprachlich mehrdeutig; örtliche
  Vorschriften sind nach § 15 Absatz 2 LHundG NRW nicht irrelevant.

Verwendete Varianten wurden einzeln gelesen. Übernommene Erklärungen wurden
insbesondere bei abweichenden Buchstaben (286, 290, 297) und Formulierungen
(339, 360, 387) eigens angepasst. Keine Originalfrage oder Lösung verändert.
Die vorhandene Sperre bis zur ausdrücklichen Prüfung/Testauswertung bleibt
unverändert. Vor der Prüfung werden keine Signalwörter hervorgehoben.

Zusätzlich abgeglichene Primärquellen (Abruf 20. November 2026):

- LHundG NRW, insbesondere §§ 2, 4, 5, 11 und 15:
  https://recht.nrw.de/lrgv/gesetz/27092016-hundegesetz-fuer-das-land-nordrhein-westfalen-landeshundegesetz-lhundg-nrw/
- TierSchHuV §§ 2 und 8:
  https://www.gesetze-im-internet.de/tierschhuv/BJNR083800001.html
- TollwV § 8 Absatz 3:
  https://www.gesetze-im-internet.de/tollwv_1991/__8.html
- LJG-NRW § 25 Absatz 4 Nummer 2, Fassung ab 1. April 2025:
  https://recht.nrw.de/lrgv/gesetz/01042025-landesjagdgesetz-nordrhein-westfalen/
- AVSAB: Humane Dog Training / Stellungnahmen:
  https://avsab.org/resources/position-statements/
- Dogs Trust: ganze Körpersprache und Kontext:
  https://www.dogstrust.org.uk/dog-advice/understanding-your-dog/body-language
- BVA/BSAVA: Neutering policy, Auswirkungen auf Verhalten:
  https://www.bva.co.uk/media/6882/final-bva-bsava-policy-position-on-neutering-dogs-and-cats.pdf
- ESCCAP: Wurmbefall und Zecken:
  https://www.esccap.de/parasiten/wuermer/wuermer-bei-hunden/
  https://www.esccap.de/parasiten/zecken/zecken-beim-hund/
- Joint Trauma System, K9 Heat Injury CPG, 29. März 2025:
  https://jts.health.mil/assets/docs/cpgs/K9_Heat_Injury_MWD_CPG_c9_29_Mar_2025_v1.1.pdf
- TASSO: Kennzeichnung und aktuelle Halterdaten:
  https://www.tasso.net/Service/Fragen-und-Antworten

Die Quelle zu Raufereien (98) wurde bereits für 309 abgeglichen:
https://www.rspca.org.uk/adviceandwelfare/pets/dogs/health/firstaid

## Mönchengladbach, persönlicher Erfahrungsbericht vom 8. Dezember 2026

- Die Bedingungen beim besuchten §-3-Termin entsprachen der vorherigen Auskunft zum 119er-Bogen. Die öffentlich
  erreichbare Stadtseite nannte beim erneuten Abruf 99 Fragen. Der Erfahrungsbericht bezieht sich auf einen
  einzelnen Termin.
- Der Rhein-Sieg-Katalog und die Kölner Fragen waren für die Vorbereitung hilfreich. Einige Aufgaben wirkten
  deutlich umformuliert oder boten andere Antwortmöglichkeiten. Aus der Beobachtung folgt keine Zuordnung
  ganzer Kataloge zum amtlichen Fragenbestand.
- Zusätzlich erinnert wurden die historische Verwendung von Dobermann und Rottweiler und Merkmale einer
  Schutzhütte. Redaktionelle Selbsttestfragen zu diesen Themen stehen auf der Wissensseite. Der Fragenpool
  und das MG-Testprofil werden dafür nicht erweitert.
- Eine weitere Aufgabe zeigte nur den Kopf eines drohenden Hundes im Profil. Die erinnerte Formulierung
  „droht sicher / fühlt sich stark“ ist als ungefähre Erinnerung dokumentiert. Originalabbildung, Wortlaut
  und amtlicher Schlüssel sind offen. Die Körpersprache-Erklärung verwendet sichtbare Merkmale und ordnet
  die Lehrbuchbezeichnung „sicheres Drohen“ ein.


## Schaubildprüfung vom 11. Dezember 2026

- ID 2648817247: Die gemeinsame Merkmalliste zur Kopfmimik beschreibt die Ohrenstellung präziser.
- ID 16 und ID 3016: Defensives Drohen mit deutlichen Angstsignalen; die Bezeichnung der Quelle
  (Drohen aus Unsicherheit) und der Lösungsschlüssel B bleiben erhalten.
- ID 1088: Merkmalliste zu allen drei Zeichnungen vervollständigt. Lernhinweis erklärt die Absichten
  und das Zusammenspiel der Signale; Zuordnung 1 → C, 2 → A, 3 → B unverändert.
- ID 46 und ID 3046: Spielverbeugung und Beschwichtigung von offensivem Drohen abgegrenzt.
  Angelegte Ohren schließen defensives Drohen nicht aus; Lösung D unverändert.
- ID 2807774208: Neutrale Fragestellung ohne vorweggenommene Signale; Erklärung für A und B ergänzt.
  Die Einschränkung in Antwort C (bloße Drohung ohne weitere emotionale Signale) ist für die Wertung
  entscheidend. Andere A7-Quellenfassungen mit uneingeschränkter Antwort „droht“ bleiben gesondert
  zu prüfen; ihre Schlüssel wurden nicht verändert.
- ID 56 und ID 3056: Die erhobene Rute ist kein isoliertes Unsicherheitssignal. ID 6 und ID 16
  werden im Vergleich über stabile IDs bezeichnet. Die Unterscheidung ID 6 / ID 56 ist anhand der
  statischen Zeichnungen nicht eindeutig belegbar; Lösung C bleibt die dokumentierte Quellenwertung.

Fachlicher Abgleich: TASSO – Körpersprache bei Hunden
(https://www.tasso.net/Tierschutz/verantwortungsvolle-tierhaltung/leben-mit-hund/koerpersprache-beim-hund),
San Francisco SPCA – Body Language (Dogs) (https://www.sfspca.org/resource/body-language/).
Im Lernbereich wird die deutschsprachige Quelle verlinkt. Keine Schlüssel-, Pool- oder ID-Änderung.


## Gesichtsausdruck und Direktverweise

- ID 2007: zentrale Lernfassung für 2807774208 und 3425863156, Originalschlüssel A/B unverändert. C in Lernfassung präzisiert, da angstbedingtes Drohen ebenfalls Drohen ist.
- ID 46 und 1088: verständliche Begriffe und zusätzliche Körperhaltungsmarkierung bei ID 46.
- Fragen-ID-Suche und Direktlinks `lernen.html?mode=all&frage=2007#trainer`; frühere IDs werden aufgelöst.


## Weitere Schaubildvarianten

- ID 1021 → ID 2007: identische Zeichnung, abweichender Originalschlüssel bleibt dokumentiert.
- ID 1268405881 → ID 2002: fünf gemeinsame Figuren, die sechste Figur (Rückenlage) bleibt erhalten.
- ID 2002: sechs Einzelmerkmale in beiden Bildformaten; ab 1000 px einreihig, darunter zwei Reihen. Nummern und Zuordnungsschlüssel der Sechserfassung unverändert.

## Schaubild A2 und Fixierung

- ID 2002 einschließlich Aachen A2 (4233976654) und Rhein-Sieg A2 (115440899): sechs Beschreibungen mit je vier Teilmarkierungen für Ohren, Maul, Körper und Rute. Beide SVG-Anordnungen verwenden dieselben Texte.
- Der Bildbereich bleibt auch bei geöffneten Merkmalen innerhalb der Fragenkarte fixiert; bei Platzmangel ist die Merkmalliste scrollbar. Bei sehr niedrigen Viewports bleibt die Fragenkarte frei scrollbar.


## Schaubildprüfung: ID 1092 und Kopfmimik

- ID 1092: drei Merkmalsgruppen mit jeweils vier Teilmarkierungen; Erklärung zur Bedeutung, zum Kontext und zum Umgang mit Angstsignalen. Schlüssel unverändert.
- ID 2008: zentrale Lernfassung für ID 380925582, ID 790371873 und ID 2648817247. ID 2543630663: eigenständige Fünf-Antworten-Variante, neutrale Frage ohne vorweggenommene Signale; gegenseitige ID-Verweise. Keine gemeinsame Ziehung in Tests.
- Katalognamen aus den sichtbaren Erklärungstexten und Bildunterschriften entfernt, Quellenzuordnung in den Daten bleibt erhalten. Antwortbuchstaben nur in der einleitenden Lösungsangabe fett.
- Fachlicher Abgleich: TASSO – Körpersprache bei Hunden; Dogs Trust – How to Understand Your Dog’s Body Language.


## Schaubildprüfung: Rutenhaltung

- ID 1013 und ID 3935932129 (mit bisheriger Alias-ID 1964381782) → ID 2005. SVG-Pfadvergleich bestätigt identische Zeichnungen; Kurzfassung ohne körpernah getragene Rute. Vollständige Fünferaufgabe mit vorhandenem responsivem Layout und fünf Rutenmarkierungen bleibt aktiv.
- Erklärung ID 2005: Bedeutung und angemessene Reaktion statt Wiederholung der Merkmalsliste. Waagerechte Rute allein beweist kein Drohen. Fachlicher Abgleich: VIER PFOTEN – Die Sprache des Hundes; TASSO – Körpersprache bei Hunden.

## Rückenlage: ID 75 und ID 2055

- ID 75 (einschließlich ID 3075): Lösung A bleibt unverändert. Erklärung unterscheidet beschwichtigende Rückenlage von einer möglichen Einladung zur Berührung am Bauch; Direktverweise auf ID 2055, ID 1092 und ID 2002.
- ID 1249469114 → ID 2055: gleiche allgemeine Wissensfrage, gleichwertige Antwortoptionen, Schlüssel A/B. Originalreferenzen und Schaubilder bleiben erhalten. Erklärung der Textfrage mit Rückverweis auf ID 75.


## Recht – redaktionelle Vorprüfung 11. Dezember 2026

- 124 aktive Rechtsfragen einschließlich der Antwortoptionen, Erklärungstexte und Rechtsverweise verglichen; 37 redundante Lernfassungen in 23 Gruppen zusammengeführt (siehe QUESTION_GROUP_AUDIT.md).
- Fehlende Erklärungen ergänzt. ID 104 bleibt bewusst ohne pauschale Quelle zur örtlichen Kotbeseitigungspflicht; die Vorschriften unterscheiden sich nach Kommune. ID-Verweise in Erklärungen verwenden die vorhandene Direktlinkfunktion.
- ID 2592664377: historische Lernfassung enthält jetzt beide Rassepaare aus Anlage 1 der LHV NRW von 2000. Der fehlerhafte historische Schlüssel von ID 766967669 (nur Bullterrier, obwohl auch Dogo Argentino in Anlage 1 genannt wird) bleibt im Originalobjekt dokumentiert. Die heutige Regelung nach § 9 LHundG NRW wird klar davon getrennt.
- ID 1285984317: inhaltlich neu formulierte Lernfassung statt unbelegter pauschaler biologischer Aussagen zur gesetzlichen Gefährlichkeitsvermutung. Originalfrage und Originalschlüssel bleiben als Quellenobjekt unverändert. Die korrekten Antwortbuchstaben der Lernfassung bleiben A/B/C.
- Wesentlich geänderte Lerntexte bei gleicher zentraler ID (insbesondere ID 1285984317 und ID 2592664377) sollten erneut bearbeitet werden; bisherige Bewertungen derselben ID werden durch die vorhandene Speicherlogik nicht automatisch verworfen.
- Amtlicher Abgleich: LHundG NRW §§ 2–11, TierSchG §§ 1–3 und 6, TierSchHuV §§ 2, 6 und 8, StVO § 28, TollwV §§ 1 und 8, BGB §§ 833/834, historische LHV NRW § 4 Abs. 5 und Anlage 1. Keine vollständige rechtliche Neubegutachtung aller Fragen, keine amtliche Prüfungsfreigabe.


## Recht – Vorrang der dokumentierten Prüfungsantwort

- Für quellenbezogene Aufgaben bleibt die dokumentierte erwartete Antwort maßgeblich. Redaktionelle Umformulierungen dürfen Frageinhalt, Aussagegehalt der Antworten und Bewertung nicht verändern. Auch belegbare fachliche oder rechtliche Fehler der Quelle werden nicht durch eine neue Frage oder einen neuen Schlüssel ersetzt, sondern als Zusatzwissen nach der Prüfung eingeordnet. Eigene ausdrücklich gekennzeichnete Übungsfragen sind davon zu unterscheiden.
- Die vorangegangene Änderung an IDs 104, 120, 1010, 2106, 2164614368, 1285984317, 2592664377 wurde zurückgenommen. ID 1285984317 behält A/B/C und die gespeicherten Antworttexte. ID 766967669 ist wieder eigenständig mit C als dokumentierter Lösung; die historische Anlage 1 belegt zusätzlich B. Die Varianten ID 2592664377 und ID 822134745 behalten ihre jeweiligen Auswahlmöglichkeiten und Schlüssel.
- Weitere Aufgabenvarianten mit eigenständigen Antwortmöglichkeiten und eigene Essen-Übungen werden nicht als Ersatz für die Quellenfragen verwendet. Gruppen dürfen innerhalb einer Simulation nicht doppelt auftreten.
- Bestehende Antworten zu den wiederhergestellten IDs bitte erneut prüfen. Die bestehende Speicherung vergleicht Antwortbuchstaben, nicht sämtliche früher sichtbaren Texte; eine automatische Migration kann nicht zuverlässig zwischen den beiden ausgelieferten Fassungen unterscheiden.
- Die Prüfung bezieht sich auf den im ZIP gespeicherten Datenbestand. Ein erneuter vollständiger Abgleich mit den nicht beigefügten Original-PDFs ist nicht belegt.

- Zusätzlich wurden ältere inhaltliche Korrekturen anhand öffentlich abrufbarer Vorlagen und des historischen WORDING_AUDIT überprüft: ID 35 (Rhein-Erft 203, S. 9), ID 1037 (dokumentierte Formulierung zur beantragten Erlaubnis, vgl. Köln Mai 2019 S. 16, B47), ID 1043 (Rottweiler ohne vorgegebene Größe, vgl. Köln Mai 2019 S. 11, B11) und ID 2060 (Köln Mai 2019 S. 10, B3). Ihre ursprüngliche Bedeutung ist wieder trainierbar; die Rechtspräzisierung steht in der Erklärung. ID 2060 bleibt eine Variante zu ID 1042. Alle vier Schlüssel bleiben unverändert.
- Weitere ältere Umformulierungen mit dokumentierter Mehrdeutigkeit (insbesondere ID 1006 und ID 2106) wurden in den Erklärungen transparent gemacht. Ohne vollständige Originalfassung wird ihr früherer Wortlaut nicht rekonstruiert.
- Originalbelege: https://portal.rhein-erft-kreis.de/detail/-/vr-bis-detail/dokument/40985/download und https://www.stadt-koeln.de/mediaasset/content/pdf57/sachkundenachweis_pruefungsfragenkatalog_gefaehrliche_hunde052019_.pdf; Rechtsvergleich anhand der verlinkten amtlichen Normen.


### 11.12.2026 – Quellenbindung Recht

Eigene Rechtsfragen ohne direkte Originalfrage (4001–4016, 5003, 5004) werden nicht
als Lern- oder Prüfungsaufgaben angeboten. Stattdessen gilt: weiterführendes Wissen
unter Antwort verstehen, unveränderte dokumentierte Quellenlösungen. Siehe
QUESTION_GROUP_AUDIT.md und ESSEN_EXAMPLE.md.

### 11.12.2026 – Tollwut: einfache Sprache und Originalabgleich

- ID 3963574175: Original StädteRegion Aachen, C4 (S. 20), Lösung A/D (S. 26). Die konkrete Spaziergangssituation und die Abgrenzung zum LHundG NRW sind wieder Teil der Frage. Antwort B enthält keine hinzugefügte hypothetische Situation mehr. Die Erklärung trennt allgemeine Regel und Ausnahme und erläutert den weiterhin geltenden Leinenzwang nach anderen Vorschriften. Quelle: https://www.staedteregion-aachen.de/fileadmin/user_upload/A_39/Dateien/Tierschutz/LHG-Sachkundefragen-2015.pdf
- ID 1050478809: Original Rhein-Sieg, MFB-05-02-00, Fassung 04, C4 (S. 23), Lösung D (S. 28). Die Frage bezieht sich wieder auf die Gültigkeitsdauer in Deutschland; die Antworttexte bleiben kurz. Alltagssprachlich Impfpass (EU-Heimtierausweis); der Unterschied zwischen den Dokumenten steht in der Erklärung.
- Beide Lösungsschlüssel, IDs, Quellenzuordnungen und Testreferenzen bleiben unverändert. Rechtsgrundlagen und Zusatzwissen gehören in die Erklärungen; Fragen und Antwortmöglichkeiten sollen einfach, realitätsnah und sinngleich zur Vorlage bleiben. Keine allgemeine Vereinheitlichung der Begriffe Impfpass und EU-Heimtierausweis in Reisefragen.

### 11.12.2026 – ID 35: verständliche Begriffswahl

- In der zentralen Lernfassung „Transponder“ durch „Chip“ ersetzt und die Frage sowie Antwort D vereinfacht. Die Aussagen, Antwortbuchstaben A/B/C, Quellenreferenzen und die rechtliche Einordnung unter Antwort verstehen bleiben unverändert. Gespeicherte Quellenobjekte bleiben unverändert. Gängige Begriffe aus Vorlagen müssen nicht zwanghaft durch Synonyme ersetzt werden.

### 11.12.2026 – ID 35: widerspruchsfreie Lernfassung

- Die Antwort A benennt die aktuelle Registrierung als Voraussetzung der Halterzuordnung. Die Größen- und Gewichtsschwellen entsprechen § 11 LHundG NRW (ausgewachsen mindestens 40 cm oder 20 kg). B und C sind ebenfalls in verständlicher, präziser Sprache formuliert. D und der dokumentierte Schlüssel A/B/C bleiben erhalten.
- Die Erklärung ergänzt die Antworten, ohne deren Richtigkeit nachträglich einzuschränken. Der bisherige Warnhinweis zur pauschalen Aussage A entfällt. Der historische Audit und die Quellenzuordnungen bleiben erhalten. Originalvergleich: Tierärztekammer Nordrhein, Sachkundefragen ab 01.01.2025, S. 41; amtliche Rechtsgrundlage § 11 LHundG NRW.
- Redaktioneller Maßstab: Antwortmöglichkeiten, Bewertung und Erklärung stets gemeinsam prüfen. Fachlich begründete Präzisierungen innerhalb derselben Aussage sind zulässig; dokumentierte abweichende Quellenschlüssel und echte inhaltliche Widersprüche werden weiterhin transparent eingeordnet, nicht eigenmächtig umbewertet.

### 11.12.2026 – ID 60: prüfungsrelevante Rechtsbegriffe

- Original Rhein-Erft 203, Frage 60 (S. 13–14), Lösung A/B/C (S. 46–47) visuell geprüft. Die zentrale Lernfassung nennt wieder Strafrecht, Zivilrecht, Ordnungswidrigkeitenrecht, Tierschutzrecht, Landeshundegesetze, kommunale Vorschriften und die Tierschutz-Hundeverordnung. Die Erklärung erläutert die Begriffe anhand einfacher Beispiele. Quellenobjekte und Bewertung bleiben unverändert. ID 2106 bleibt eine separate Aufgabenvariante.
- Redaktioneller Maßstab: etablierte und prüfungsrelevante Fachbegriffe erhalten; vereinfachen durch verständlichen Satzbau und Erklärungen statt durch Verlust der Fachterminologie.
