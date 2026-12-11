# Gemeinsamer Lernpool – 11. Dezember 2026

## Aktiver Bestand

Alle 986 gespeicherten Quellenobjekte einschließlich der 16 Essen-Beispiele sind genau einer von 587 zentralen Lernfragen zugeordnet. 399 bestätigte Varianten erscheinen nicht mehr als eigenständige Lernfragen. Die Originaldaten bleiben als Herkunftsnachweis erhalten; sämtliche Laufzeitpools beziehen ihre Fragen über die zentrale ID. `learningQuestionIds` in `regional-packs.js` definiert die aktive Auswahl, `LHUNDG_QUESTION_GROUPS` in `data.js` die direkten Aliasreferenzen ohne Verkettungen. `sourceReferences` enthält Original-ID, UID, Quellenkennung, Originalnummer und vorhandene Seitenangaben.

Die 197 Kammerfragen besitzen Gegenstücke (193 identische Texte/Antworten, vier redaktionelle Abweichungen). Drei Kammerfassungen werden als zentrale Lernfassung verwendet. Von den zuvor insgesamt 219 nicht sichtbaren Quellenobjekten bleiben fünf zentrale IDs: drei redaktionell gewählte Kammerfassungen und zwei eigenständige Lernfragen (2089: Flohernährung, 1500506066: Aggressionsverhalten und professionelle Hilfe). Alle 16 Essen-Beispiele gehören nun zum Lernpool. Die Mehrfachzuordnung zu den fünf bestehenden Themen bleibt möglich; ein zusätzliches Thema oder eine Trennung nach Sachkundenachweis ist nicht erforderlich.

| Themenfilter | Fragen |
| --- | ---: |
| Verhalten | 220 |
| Erziehung | 152 |
| Haltung und Pflege | 161 |
| Gesundheit | 139 |
| Recht | 124 |
| Schaubilder | 26 |

## Zusammenführung und Prüfung

Nur übereinstimmende konkrete Situationen und Lerninhalte wurden zusammengeführt. Jogger (1003) und ängstliche Fußgänger (1020) sind weiterhin getrennte Lernfragen. Die geprüften Zuordnungen bestätigen noch keine fachliche oder rechtliche Richtigkeit. Abweichende Schlüssel, nicht eindeutig vergleichbare Antworten und Schaubilder bleiben Gegenstand der redaktionellen Einzelprüfung. Die 20 Testprofile behalten ihre Fragenanzahl, feste Teilquoten und Pflichtgruppen. In laufenden Tests mit nicht mehr aktiven IDs kann ein neuer Versuch erforderlich sein.

Bei vorhandenen Lernständen werden Merker umgeschrieben. Eine Antwort einschließlich Bewertung wird nur übertragen, wenn alle Antworttexte und Lösungsschlüssel eindeutig zugeordnet werden können. Nicht eindeutig übertragbare Antworten müssen neu beantwortet werden; inkompatible Sicherungsimporte werden abgelehnt, statt Antworten stillschweigend umzudeuten. Bereits gültige zentrale Antworten haben Vorrang. Die Quellobjekte sind keine zusätzlichen aktiven Lernfragen.

## Historischer Stand vom 10. Dezember 2026


## Technischer Bestand

- 970 Fragenobjekte (612 Basisfragen, 354 regionale Fragen, vier eigene Lernfragen) mit eindeutiger ID und UID. Hinzu kommen 16 eigenständige Essen-Rechtsbeispiele.
- 751 IDs im aktiven gemeinsamen Themenpool. Die fünf Themenfilter greifen auf dieselbe Fragenfolge zu; Mehrfachzuordnungen sind erwünscht.
- 219 Objekte außerhalb des Themenpools: 197 Kammerfragen (eigene Übungsfassung, §-11-Test und Recklinghausen), 15 Fragen der älteren Kölner Fassung, sechs ausschließlich für die Rhein-Berg-Fassung geführte Varianten, eine Rhein-Sieg-Bildaufgabe A4 (1964381782; im Themenpool durch 3935932129 abgedeckt). Sie bleiben in ihren Quell- bzw. Prüfungsreferenzen erhalten. Nicht pauschal in den gemeinsamen Pool übernehmen.
- Die 16 Essen-Beispiele sind zusätzlich und nicht Teil der 219.

## Bestätigte Dublettengruppen im gemeinsamen Pool

Identische Aussagen, Antwortinhalte, Schlüssel und gegebenenfalls Bildpfade; geringfügige Typografie und Antwortbuchstaben dürfen abweichen. Die Gruppenzuordnung bestätigt keine fachliche Richtigkeit der bisherigen Aufgaben.

| Gruppen-ID | Varianten-IDs | Gegenstand |
| --- | --- | --- |
| 1003 | 2023 | Begegnung mit Jogger |
| 1020 | 2026 | Begegnung mit ängstlichem Fußgänger |
| 1033 | 2833064740, 3237365045, 4213661888 | Dominanz (fachlich zu prüfen) |
| 1058 | 4124133269 | Tadel (fachlich zu prüfen) |
| 2007 | 478018673 | Ausdrucksbild |
| 2094 | 2638588132, 3976634873 | Entropium (fachlich zu prüfen) |
| 2081432715 | 1231538521 | Beißerei (fachlich zu prüfen) |

Die sieben Gruppen umfassen 17 aktive Fragen-IDs. Zehn Positionen sind in diesen Gruppen redundant. Die Zuordnung in `data.js` belässt alle Quelldatensätze unverändert und verbindet sie für die Testauswahl. Ein Vergleich der normalisierten Fragetexte (Kleinschreibung, Worttrennung) ergab insgesamt 20 Gruppen mit 57 Fragen-IDs, einschließlich obiger bestätigter Gruppen. Ähnliche Sachverhalte mit unterschiedlicher Formulierung werden dadurch nicht vollständig erfasst.

## Testschutz

`questionGroupId` und `uniqueQuestionGroups` bündeln bestätigte Varianten in der Testziehung. Auch aus URLs wiederhergestellte Folgen müssen eindeutige Gruppen enthalten. In den tatsächlichen Pools Mönchengladbach und Unna waren zuvor zwei wortgleiche Paare gleichzeitig ziehbar. Die 20 aktuellen Profile werden auf Testumfang und Eindeutigkeit der bestätigten Gruppen geprüft; die Pools mit festen Teilquoten oder Pflichtgruppen müssen darüber hinaus gruppenkonfliktfrei sein. Weitere Zuordnungen erfordern die erneute Prüfung aller Profile.

## Offener redaktioneller Auftrag

1. Je Sachverhalt eine fachlich geprüfte Lernfassung erarbeiten; Antwortoptionen, Schlüssel, Erklärung, Abbildungen und Quellen gemeinsam prüfen. Fragen über dasselbe Thema sind nicht automatisch Dubletten. Geänderte Antwortschlüssel oder rechtliche Randbedingungen gesondert untersuchen.
2. Varianten in der zentralen Gruppenzuordnung erfassen. Herkunft, Originalnummer, bisherige IDs und ggf. abweichende Schlüssel erhalten. Keine ungeprüfte Zusammenlegung per Textähnlichkeit.
3. Gemeinsamen Themenpool auf jeweils eine Lernfassung pro bestätigter Fragengruppe reduzieren, Themenzuordnungen zusammenführen und sichtbare Zahlen aktualisieren. Vorher Auswirkungen auf bisherige Lernstände und Antworttokens prüfen und ggf. eine sichere Migration vorsehen.
4. Testreferenzen und Teilquoten auf die geprüften Gruppen abstimmen. Vor Freigabe müssen Testumfang, Pflichtgruppen und Eindeutigkeit gemeinsam nachgewiesen sein.

Der vorliegende Patch führt die ersten sieben Gruppen technisch ein; er löscht keine Fragen und ändert keinen Wortlaut oder Lösungsschlüssel. Die themenweite semantische Prüfung und Bereinigung sind noch offen. Der SHA-256-Wert im bestehenden Wortlautaudit wurde ausschließlich wegen der neuen Gruppenmetadaten aktualisiert.
