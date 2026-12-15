# Prüfungszuordnung und regionale Bedingungen

Stand: 11.12.2026 (Dokumentationspflege). Der Trainer bildet unverbindliche Übungen ab,
keine amtliche Prüfung oder Zusage einer Bestehensentscheidung. Auskünfte beziehen sich auf
den angefragten Sachkundenachweis; meist wurde die Sachkunde nach § 6 für gefährliche Hunde
nach § 3 angefragt. Lerninhalte werden nicht nach Sachkundenachweis getrennt.
Schriftliche Auskünfte, öffentliche Kataloge und eigene Simulationsregeln getrennt halten.
Korrespondenz verbleibt beim Betreiber; keine vollständigen privaten Nachrichten veröffentlichen.
Die tatsächlich ausgeführte Auswahl und Wertung stehen in `scripts/learning/profiles.js`,
`regional-catalogues.js`, `regional-exams.js` und `essen.js`; öffentliche Angaben in
[Gut zu wissen](../gut-zu-wissen.html#testreihen) und [Hundewissen](../hundewissen.html).

Freie Übungstests sind eigenständige, nicht regionale Übungen. Ihre Bedingungen werden im Konfigurator
festgelegt oder für den Zufallstest gezogen; es gibt keine behördliche Zuordnung. Die Bewertungsregeln
und Speicherarchitektur sind in [DEVELOPMENT.md](DEVELOPMENT.md#freie-übungstests) dokumentiert.

## Geltungsbereiche und bestätigte Eckdaten

| Prüfungsprofil | Aktueller Geltungsbereich | Begründung |
| --- | --- | --- |
| Rhein-Erft-Kreis | Für gefährliche Hunde und Hunde bestimmter Rassen (§§ 3, 10) | Das [amtliche PDF](https://portal.rhein-erft-kreis.de/detail/-/vr-bis-detail/dokument/40985/download?_19_WAR_vrportlet_priv_r_p_action=vr-bis-detail-dienstleistung-show#page=1) nennt beide Kategorien und gemeinsam 34 Fragen sowie 24 vollständig richtige Antworten. Die Zufallsauswahl im Trainer ist eine Annahme. |
| Mönchengladbach | Für gefährliche Hunde (§ 3) | Die 119er-Übung beruht auf einer privaten Auskunft für diesen Anwendungsfall. Die [Stadtseite](https://www.moenchengladbach.de/rathaus/buergerinfo-a-z/recht-soziales-jugend-gesundheit-verbraucherschutz-dezernat-v/fachbereich-verbraucherschutz-und-tiergesundheit-39/tiergesundheit/sachkundepruefungen-lhundg-nrw) nennt für den Behördenablauf aktuell 99 Fragen. Das ist kein Beleg für die Übertragung der 119er-Eckdaten. |
| StädteRegion Aachen | Für gefährliche Hunde (§ 3) | Die Auskunft vom 7. Dezember 2026 zu 50 Fragen und 35 richtigen Antworten wird für den angefragten §-3-Fall verwendet. Die [öffentliche Seite](https://www.staedteregion-aachen.de/de/navigation/aemter/amt-fuer-verbraucherschutz-tierschutz-und-veterinaerwesen-a-39/tierschutz/landeshundegesetz-nrw) beschreibt den Nachweis allgemein und verlinkt den Katalog. Sie belegt keine identischen Eckdaten für die anderen Kategorien. |
| Rheinisch-Bergischer Kreis | Für gefährliche Hunde und Hunde bestimmter Rassen (§§ 3, 10) | Die [amtliche Dienstleistungsseite](https://www.rbk-direkt.de/dienstleistung/322/hund---sachkunde-zur-hundehaltung-nachweisen) nennt für beide Kategorien denselben Test mit 38 Fragen und 27 vollständig richtigen Antworten. Sie behandelt große Hunde separat. |
| Kreis Minden-Lübbecke | Für gefährliche Hunde (§ 3) | 50 Fragen und 35 richtige Antworten stammen aus der Auskunft vom 7. Dezember 2026 im §-3-Kontext. Der [veröffentlichte Katalog](https://www.minden-luebbecke.de/unsere-aemter/veterinaer-und-lebensmittelueberwachungsamt/landeshundegesetz/) ist Lernmaterial. Ob die konkreten Bedingungen für § 10 identisch sind, bleibt offen. |
| Kreis Recklinghausen | Für gefährliche Hunde (§ 3) | Für die Übung werden die mitgeteilten 60 Fragen, 60 Minuten und 36 richtigen Antworten dem angefragten §-3-Fall zugeordnet. Die Korrespondenz erwähnt weitere Kategorien. Für sie ist ein identischer Ablauf nicht belegt. |
| Kammer-Übung | Für große Hunde (20/40-Regelung, § 11) | Die [Tierärztekammer Nordrhein](https://www.tieraerztekammer-nordrhein.de/tierhalter/sachkundebescheinigung-lhundg/) ordnet den tierärztlichen Nachweis § 11 zu. Die Übung mit 30 zufälligen Fragen zeigt eine Lernquote. Das Informationsgespräch bleibt Teil des tierärztlichen Ablaufs. |
| Essen · geschätztes Beispiel | Für gefährliche Hunde (§ 3), geschätztes Beispiel | Auskünfte vom 11. November 2026 beziehen sich auf § 3. Die genaue Aufteilung und Bewertung ohne Teilpunkte sind weiterhin Annahmen des Trainers. |

## Weitere regionale Übungen

| Ort | Belegte Grundlage | Regeln und Grenzen des Übungsmodells |
| --- | --- | --- |
| Düsseldorf | Behördenauskunft für § 3, 34 Fragen, 24 vollständig richtig, mehrere richtige Antworten möglich, keine Teilpunkte, kein Zeitlimit, Vorbereitung mit dem Kölner Katalog. | Zufallsauswahl aus bereits überarbeiteten Fragen der veröffentlichten Kölner Fassung. |
| Wesel | Behördenauskunft und Infoschreiben zum D.O.Q.-Test NRW, 46 Single-Choice-Fragen, 45 Minuten, acht Sachgebiete, 75 % insgesamt und 50 % je Gebiet. | Ein Punkt je richtiger Antwort. Widerspruch bzw. Abgrenzung zur Wertung mit Plus- und Minuspunkten für Häkchen offen. |
| Mettmann | Übermittelte Standard-Prüfungsordnung D.O.Q.-Test 2.0 mit 36 Single-Choice-Fragen, 45 Minuten, sieben Sachgebieten, 75 % insgesamt und 50 % je Gebiet. | Standardfassung dient als Orientierung für § 3. Ob im Kreis eine Variante eingesetzt wird, ist offen. |
| Unna | Persönliche schriftliche Behördenauskunft vom Dezember 2026. Bestätigt sind 45 Fragen, 60 Minuten, höchstens zehn falsche Antworten und ein Punkt je richtiger Lösung ohne gesonderte Punktewertung. Laut Auskunft kostet die Prüfung 40,00 €. Der Kreis empfiehlt den offiziellen Kölner Katalog vom Mai 2019. Einzelne Aufgaben können Buchstaben- oder Zahlenzuordnungen enthalten. Eine frühere Auskunft nennt eine einmalige Wiederholung. | 45 Fragen aus dem bestehenden Basispool, mindestens 35 vollständig richtig. Offene oder unvollständige Lösungen zählen in der Übung als falsch. Die konkrete Ausgestaltung der Zuordnungen ist offen. Wiederholungen im Trainer bleiben frei. |
| Münster | Behördenauskunft, 46 Single-Choice-Fragen, acht Kategorien, 75 % insgesamt und 50 % je Kategorie. | Übungsverteilung orientiert sich an den acht dokumentierten Paderborner Sachgebieten. Kein Beleg für übereinstimmende Kategorien, Prüfungssoftware, Fragenpool oder amtliche Dauer. Kein Countdown. |
| Paderborn | Behördenauskunft für § 3, 46 Single-Choice-Fragen, 45 Minuten, acht Sachgebiete, 75 % insgesamt und 50 % je Gebiet. | Bestehende Fragen und eigene Ziehungsquoten. Externer Online-Anbieter; keine öffentlichen Referenzkataloge, keine feste amtliche Anzahl je Gebiet. |
| Borken | Schriftliche Behördenauskunft vom 14.12.2026 (Monika Droppelmann, Kreis Borken) für § 3 / § 6: 46 Fragen, 45 Minuten, acht Sachgebiete, 75 % insgesamt und 50 % je Gebiet. | Eigenes Modell mit acht fachlich passenden Gebieten nach Paderborner Vorbild, 5/5/8/7/7/5/5/4 Fragen, Single Choice, ein Punkt je richtiger Antwort. Weder Gebietsbezeichnungen, Verteilung, Antwortformat noch Prüfungssystem sind amtlich bestätigt. |
| Siegen-Wittgenstein | Ergänzende schriftliche Auskunft vom 14.12.2026 (Mario Faller, Kreis Siegen-Wittgenstein): einheitliche Sachkundeprüfung nach § 6 für §§ 3, 10 und 11, etwa 35 Multiple-Choice-Fragen mit möglichen Mehrfachantworten, 75 %, Präsenz, kein Zeitlimit, 80 €. | Fest 35 Fragen aus dem gemeinsamen Lernpool, einschließlich Schaubildern und Mehrfachantworten, kein Countdown. Eigenes Übungsziel 27 vollständig richtige Lösungen, keine Teilpunkte; amtliche Teilpunktewertung unbekannt. |
| Düren | Behördenauskunft im §-3-Kontext, 25 bis 30 Fragen und maximal zehn Fehler. Schlüsselvergleich mit der übersandten Fassung. | Fix 30, mindestens 20 vollständig richtig. Referenziert überarbeitete, abgeglichene Fragen der älteren Kölner Fassung, ohne die Dürener Vorlage zu übernehmen. Amtliche Dauer offen. |
| Köln | Persönliche schriftliche Auskunft der Stadt vom Dezember 2026. Etwa 34 Fragen, höchstens zehn falsche Antworten und ausdrückliche Empfehlung des offiziellen Kölner Katalogs. Nach damaligem Auskunftsstand war eine Anmeldung frühestens ab Ende Januar 2027 möglich. Die öffentliche Stadtseite stellt den Katalog für § 3 und § 10 bereit. | Fest 34 überarbeitete Fragen aus dem empfohlenen Katalog, mindestens 24 vollständig richtig. Dieselben Prüfungsbedingungen für § 10 sind offen. Die amtliche Dauer ist unbestätigt. |
| Solingen | Schriftliche Auskunft und drei nicht veröffentlichte Prüfungsbögen: 33/36/33 Fragen, kein Zeitlimit, gewichtete Punkte, Gebühr 80 € bzw. 40 € bei nachgewiesener Tierheimübernahme. Grenzen: 56/84, widersprüchlich 67 oder 71/101, 59/88. | Eine Übung, 36 vorhandene Lernfragen, eigenes Ziel 27 richtig, ohne Teilpunkte. Mindestens eine Zuordnung, Bildfrage und Mehrfachantwort. Keine Reproduktion oder Übertragung der Originalwertung. |
| Oberhausen | Schriftliche Korrektur und [amtliche Website](https://www.oberhausen.de/de/index/rathaus/verwaltung/burgerservice-offentliche-ordnung-personal-und-it/oeffentliche-ordnung/veterinaeramt/landeshundegesetz.php): D.O.Q.-Test, 46 Single-Choice-Fragen, 45 Minuten, 75 % insgesamt und 60 % je Sachgebiet; Fachgespräch immer. | Eigene Verteilung 7/6/11/10/12 auf fünf Sachgebiete, 35 insgesamt und 5/4/7/6/8 je Gebiet. Begrenzte Variation aufgrund des kleinen geeigneten Pools. Nur computergestützter Übungsteil. |
| Rhein-Kreis Neuss | Schriftliche Auskunft für § 3 und § 10: 34 Fragen schriftlich, 24 richtig, kein Zeitlimit, 80 € pro Person, offizieller Katalog empfohlen. | 34 aus vorhandenen umformulierten Fragen des Neusser Katalogpools, vollständige Lösungen, keine Zuordnung zu § 11. Kein verpflichtendes Fachgespräch bestätigt. |
| Rhein-Sieg-Kreis | Schriftliche Behördenauskunft vom 10.12.2026: 38 Fragen, mindestens 28 richtig, 60 Minuten, einmalige Wiederholung. | Zufallsauswahl, vollständige Lösungen ohne Teilpunkte, unbegrenzte Übungsversuche. Keine bestätigte Themenquote oder Teilpunkteformel. Nicht mit Rheinisch-Bergischem Kreis (38/27) verwechseln. |

## Sachgebiete und Wertung

Die festen Ziehungsanteile sind Übungsannahmen, keine amtliche Themengewichtung. Wesel,
Münster, Paderborn und Borken verwenden 5/5/8/7/7/5/5/4 Fragen, Mettmann 4/5/6/5/6/5/5.
Oberhausen verwendet die ersten fünf Sachgebiete mit 7/6/11/10/12 Fragen und 60 % je Gebiet.
Die Single-Choice-Pools verwenden vier Optionen und genau einen richtigen Schlüssel aus
kataloggebundenen Fragen. Gesamt- und Teilgrenzen werden auf ganze richtige Antworten aufgerundet.

### Auswahl der Single-Choice-Fragen

Die 531 aktiven Lernfragen wurden auf das bestehende Format (vier Antwortmöglichkeiten,
genau eine richtige Antwort) geprüft. 79 erfüllen dieses Format; die übrigen 452 werden
nicht durch Kürzung oder Änderung ihrer Antworten passend gemacht. Von den 25 noch nicht
im Acht-Gebiete-Pool enthaltenen Kandidaten wurden sieben kataloggebundene Lernfragen
zusätzlich ausgewählt. Die Auswahl steigt bei Borken, Wesel, Münster und Paderborn von
54 auf 61 Fragen, bei Mettmann von 50 auf 57. Ziehungsanteile, Grenzwerte und bestehende
Zuordnungen bleiben unverändert. Oberhausen behält seine eigenständige Fünf-Gebiete-Auswahl.

| Sachgebiet | Zusätzliche IDs und Lerninhalt | Pool / Ziehung (acht Gebiete) |
| --- | --- | ---: |
| Welpenkauf und Aufzucht | 2: Rasseveranlagungen bei der Auswahl eines Hundes | 6 / 5 |
| Lernverhalten | Keine zusätzliche eigenständige Frage | 5 / 5 |
| Hund und Öffentlichkeit | 667063932: Begegnung mit kleinem und großem Hund; sicher ausweichen | 9 / 8 |
| Ausdrucksverhalten | Keine zusätzliche eindeutige Frage | 10 / 7 |
| Haltung, Pflege und Gesundheit | 77: plötzliche Aggression tierärztlich abklären; 1210689515: Tollwutübertragung | 11 / 7 |
| Hund und Recht | Keine zusätzliche eigenständige Frage | 7 / 5 |
| Hund und Mensch | 8: Wirkung von Anschreien im Hundekampf; 3098: Eigenschutz und Sicherung nach einem Kampf; 2016: Hund bei Drohen gegen einen Gegenstand sicher wegführen | 9 / 5 |
| Rechtsfragen zum Landeshundegesetz NRW | Keine zusätzliche eigenständige Frage | 4 / 4 |

Nicht zusätzlich ausgewählt: ähnliche Fassungen zu bereits vertretenen Lerninhalten
(1015, 1083, 1094, 2006, 2012, 2949160077, 1044304107, 2895429607, 3290407303,
4000418423, 4113842073, 3958191982, 1351333889). ID 56 bleibt wegen der beschriebenen
Unsicherheit der Bildinterpretation außerhalb der Erweiterung. IDs 98 und 82077395
sind fachlich noch offen, ID 766967669 hat einen historisch widersprüchlichen Schlüssel,
ID 5001 ist eine eigene Aufgabe. Diese Fragen bleiben im allgemeinen Lernbestand
unverändert. ID 667063932 und die ältere Begegnungsvariante ID 2006 (Oberhausen) werden
nicht gemeinsam im selben Single-Choice-Pool verwendet. ID 8 fragt nach dem Einfluss des
Menschen auf den Kampf, ID 3098 nach sicherem Verhalten – unterschiedliche Lerninhalte.

Die sieben neuen Zuordnungen sind eine redaktionelle Übungsauswahl, kein amtlich
bestätigter Fragenbestand. Die begrenzte Variation bei Lernverhalten und NRW-Recht ist
bewusst akzeptiert; die Prüftiefe wird nicht zugunsten größerer Pools aufgegeben.

### Paderborn: Sachgebiete in der behördlichen Bezeichnung

1. Welpenkauf und Aufzucht
2. Lernverhalten
3. Hund und Öffentlichkeit
4. Ausdrucksverhalten
5. Haltung, Pflege und Gesundheit
6. Hund und Recht
7. Hund und Mensch
8. Rechtsfragen zum Landeshundegesetz NRW

Für Paderborn: schriftliche Auskunft vom 4.12.2026 sowie Ergänzung vom 9./10.12.2026.
Externer Online-Anbieter, nicht namentlich bekannt; keine öffentlichen Referenzkataloge und
keine feste amtliche Zahl je Sachgebiet. 35 von 46 insgesamt und 50 % pro Gebiet.
[Amtliche Seite](https://www.kreis-paderborn.de/kreis_paderborn/buergerservice/lebenslagen/dienstleistungen/39-tierschutz.php).
Münster und Borken nutzen diese Gebiete als Orientierung, ohne Nachweis gleicher Software,
Kategorien oder Fragen. Für Borken ergeben sich aus der eigenen Verteilung die Mindestzahlen
3/3/4/4/4/3/3/2 je Gebiet. 35 richtige Antworten insgesamt genügen nicht, wenn ein Gebiet
unter seiner Mindestquote bleibt. Das Single-Choice-Format ist in Borken eine eigene Annahme.

### Borken: Anmeldung und Vorbereitung

Nach der Auskunft vom 14.12.2026 findet vor der Prüfungsanmeldung ein telefonisches
Informationsgespräch statt. Prüfung nur nach vorheriger Anmeldung und schriftlicher
Terminbestätigung; die konkrete Vorbereitungsempfehlung wird mit der Bestätigung verschickt.
[Örtliche Prüfungsangaben](../hundewissen.html#ort-borken).

### Siegen-Wittgenstein: gemeinsame Sachkunde

Die einheitliche Prüfung nach § 6 umfasst laut ergänzender Auskunft vom 14.12.2026 auch
Hunde nach § 10 und § 11. Die Aussage gilt für die dortige Prüfung; sie belegt keinen
identischen Aufbau anderer, eigenständiger §-11-Prüfungen. Der Kreis empfiehlt den
[offiziellen Kölner Fragenkatalog vom Mai 2019](https://www.stadt-koeln.de/service/produkt/sachkundenachweis-fuer-hundehalterinnen)
und ergänzend [sachkundenachweis-hunde.de](https://sachkundenachweis-hunde.de/).
Die Übung benutzt keine neuen Originalfragen oder -abbildungen. Die beiden neuen regionalen
Auskunftstexte sind vom Betreiber bereitgestellte Zusammenfassungen privater Korrespondenz;
die vollständigen Nachrichten werden nicht veröffentlicht.
[Örtliche Prüfungsangaben](../hundewissen.html#ort-siegen-wittgenstein).

## Essen: bestätigte Angaben und Übungsmodell

Herkunft: vom Betreiber bereitgestellte private E-Mail-Antworten der Stadt Essen vom
11.11.2026. Die Nachrichten werden nicht vollständig veröffentlicht und sind weder
Nutzungserlaubnis für fremde Kataloge noch amtliche Anerkennung dieses Trainers.
Die öffentliche Prüfungsseite empfiehlt Hundewissen und Originalrechtstexte; verbreitete
Internetfragebögen allein reichen nach dieser Einordnung nicht aus.

| Merkmal | Dokumentierte Behördenauskunft | Umsetzung als eigenes Beispiel |
| --- | --- | --- |
| Zuständigkeit | Nach den bereitgestellten Antworten ausschließlich §-3-Prüfungen | Keine allgemeine Prüfungssimulation für andere Zuständigkeiten abgeleitet |
| Umfang | Schriftlich, ca. 50 Fragen | Genau 50 feste Fragen in zufälliger Reihenfolge |
| Zeit | Grundsätzlich kein Zeitlimit | Kein Zeitlimit |
| Teile | Biologie/Gesundheit; Verhalten/Erziehung; Recht | Dieselben drei Themenbereiche |
| Verteilung | Ungefähr gleichmäßig; keine feste Fragenzahl je Teil bestätigt | Eigene Verteilung 17/17/16 |
| Bestehen | 75 % der Punkte insgesamt und in jedem Teil | Eigene Grenzen 13/17, 13/17 und 12/16, mindestens 38/50 insgesamt |
| Teilpunkte | Bei unvollständiger richtiger Auswahl möglich; keine vollständige Formel veröffentlicht | Bewusst keine Teilpunkte: 1 nur bei exakt vollständiger richtiger Auswahl ohne falschen Zusatz, sonst 0 |
| Nachgespräch | Insbesondere bei knapp verfehlter Grenze | Nicht simuliert |
| Legasthenie | Rein mündliche Prüfung unter Umständen als besonderer Einzelfall möglich | Keine Zusage oder Simulation dieses Einzelfalls |

Die Behörde erklärte nach dem übermittelten Stand, weitere Bewertungsdetails seien nicht
zur Veröffentlichung vorgesehen. Deshalb keine Rekonstruktion und keine Behauptung eines
amtlichen Nullpunktwerts bei jeder Falschauswahl oder gleicher Antwortgewichte.
Eine Punktequote ist keine Quote vollständig richtig beantworteter Fragen.

### Daten und Wertung pflegen

Verbindliche Frageobjekte, Lösungstokens, Quellenlinks und Erläuterungen stehen in
`scripts/learning/essen.js`; Profil und Übungsgrenzen in `profiles.js`, Teilwertung in `core.js`.
Die öffentlichen Erklärungen stehen direkt in den Root-Seiten. Diese Datei enthält keine
zweite vollständige Fassung der Fragen und Antworten.

Der Beispielpool enthält ausschließlich 50 kataloggebundene Fragen aus Rhein-Erft 203:
17 zu Biologie/Gesundheit, 17 zu Verhalten/Erziehung und 16 zu Recht. Die Auswahl
und Teilzuordnung sind eigene Übungsregeln. Die gespeicherten Lösungsschlüssel bleiben
unverändert. Die früheren selbst erstellten Rechtsfragen (IDs 4001–4016) sind nicht mehr aktiv.
Die Wertung erlaubt keinen Ausgleich zwischen nicht bestandenen Teilen. Prüfungsstände
bleiben von Kataloglernständen getrennt im Sitzungsspeicher. Auswahl und Themen bilden
weder das vollständige Recht noch den unbekannten Essener Originaltest ab.

Öffentliche Quellen: [Prüfung und Hundehaltung](https://www.essen.de/leben/umwelt/veterinaerwesen/hundehaltung.de.html)
und [Serviceportal](https://service.essen.de/detail/-/vr-bis-detail/dienstleistung/41286/show).

## Ergänzende regionale Nachweise

### Rheinisch-Bergischer Kreis

Quellen sind die schriftliche Auskunft vom 4. Dezember 2026 des Veterinäramtes,
gezeichnet „Im Auftrag Schönfeld“, und die übermittelte 26-seitige Ausgabe
MFB-05-02-00, Fassung 04. Die [amtliche Serviceseite des Kreises](https://www.rbk-direkt.de/dienstleistung/322/hund---sachkunde-zur-hundehaltung-nachweisen)
bestätigt Umfang, Bestehensgrenze, Terminabsprache, Personalausweis, Regelgebühr
und Barzahlung. Die einmalige Wiederholung und mögliche Ermäßigung auf 40,00 €
bei Tierheimübernahme sind nach Angaben der schriftlichen Auskunft erfasst.
Katalogabgleich und sechs ursprüngliche Fassungsabweichungen: [LEGACY.md](LEGACY.md).
Die Übung zieht ohne feste Themenquote; Dauer nicht bestätigt. Quellenangaben beziehen sich auf
38 Fragen und 27 vollständig richtige Antworten.

### Kreis Minden-Lübbecke

- Schriftliche Behördenauskunft von Heinrich Linnemeier, Kreis Minden-Lübbecke, vom 7. Dezember 2026. Sie bestätigt 50 Fragen, 35 richtige Antworten zum Bestehen (70 %), eine übliche Dauer von 30–60 Minuten, die Terminvereinbarung beim Veterinäramt sowie Ernährung, Pflege, Verhalten, Tierschutzrecht und Gefahrenabwehr als Themen.
- [Kreiswebsite](https://www.minden-luebbecke.de/unsere-aemter/veterinaer-und-lebensmittelueberwachungsamt/landeshundegesetz/#accordion-1-3). Sie nennt das Multiple-Choice-Format, einen gültigen Personalausweis und 80 € Gebühr, zu zahlen vor Ort.
- [Amtliche Fragensammlung](https://www.minden-luebbecke.de/medien/dokumente/amt-39/landeshundegesetz/fragenkatalog-landeshundesgesetz.pdf?cid=2m4). Aktuelles Linkziel der Kreiswebsite am 7. Dezember 2026. 15 Seiten, 116 fortlaufend nummerierte Aufgaben mit eigener Lösungsspalte. Der PDF-Metadatensatz nennt 2018, der Bogen weist kein ausdrückliches Fassungsdatum aus. SHA-256: `0b82a48a9162fb168a16144e1edf3cb6e4d5fcd9f6ce7d273c3aa9b4f2921d98`.

Der Bogen erlaubt ausdrücklich mehrere richtige Antworten pro Frage. Offen bleiben die Auswahl im tatsächlichen Test, die Verteilung der Fragetypen, mögliche Teilpunkte, eine feste Themengewichtung und ein verbindliches Zeitlimit. Die Simulation zieht 50 verschiedene Aufgaben aus der ursprünglich abgeglichenen 52er-Auswahl; die aktuelle Poolgröße ergibt sich aus der Aliasauflösung. Sie wertet nur exakt richtige Antworten und Zuordnungen, vergibt keine Teilpunkte und verwendet keinen Timer.
Der dokumentierte Abgleich der 116 Positionen und der Auswahlbasis steht in [LEGACY.md](LEGACY.md).

### Kreis Recklinghausen

Die Angaben stützen sich auf die E-Mail des Veterinäramtes vom 7. Dezember 2026,
die ergänzende Antwort zur Bestehensgrenze und das übermittelte Merkblatt.
Bestätigt sind 60 Fragen, 36 richtige Antworten, 60 Minuten, Mehrfachantworten
und eine Wiederholungsmöglichkeit. Das Merkblatt nennt vier Themenbereiche.
Ein eigener vollständiger Recklinghäuser Katalog, eine Themenquote und eine
behördliche Teilpunktewertung liegen für den Trainer nicht vor.
Die vier Themen sind Biologie, Körpersprache, Sozialverhalten und Rechtsvorschriften.
Die Auswahl reserviert je Thema eine Aufgabe, in Körpersprache eine mit Abbildung;
die übrigen Fragen werden zufällig gezogen. Vollständig richtige Antworten/Zuordnungen,
keine Teilpunkte und keine Mindestquote je Thema. Ursprünglicher 73er-Quellenabgleich:
[LEGACY.md](LEGACY.md). Die aktuelle Poolgröße kann durch zentrale Aliasauflösung abweichen.

### StädteRegion Aachen und Kreis Düren

Die schriftliche Behördenauskunft vom 7. Dezember 2026 bestätigt 50 Fragen
auf einem ausgehändigten Bogen und mindestens 35 vollständig richtige Antworten
(70 %). Das Amt empfiehlt die veröffentlichte Fragensammlung zur Vorbereitung.
Der Katalog enthält 124 Positionen. Die Simulation referenziert die überarbeiteten
Lernfassungen mit erhaltenen Quellenzuordnungen.

Die zufällige Ziehung ohne feste Themenquote und die exakte Wertung ohne
Teilpunkte sind Regeln der unverbindlichen Simulation. Eine amtliche Auswahl
ausschließlich aus dem veröffentlichten Bogen und ein Zeitlimit sind nicht
bestätigt.
Düren: übermittelte 23-seitige Fassung vom 7.12.2026, 115 Lösungen entsprechen der älteren
Kölner Fassung. Die Übung zieht 30 Fragen, mindestens 20 vollständig richtig. Bestätigt sind
25–30 Aufgaben und höchstens zehn Fehler. Rund 15 Minuten sind ein Erfahrungswert, kein Countdown.
Die Vorlage wird weder eingebunden noch zum Download angeboten. Detailabgleich: [LEGACY.md](LEGACY.md).

### Mönchengladbach und weitere Orte

Die 119er-Übung mit Ziel 90 ist von der öffentlich genannten 99er-Prüfung getrennt zu betrachten.

#### Persönlicher Erfahrungsbericht vom 8. Dezember 2026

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

Gelsenkirchen und Mülheim an der Ruhr sind mit den bekannten
Teilinformationen in der [örtlichen Übersicht](../hundewissen.html#sachkunde) aufgeführt.
Die Kreisjägerschaft Essen und Hunde-Uni-Ruhr sind Fundstellen einer älteren Kölner Vorlage,
keine eigenständigen amtlichen Kataloge. Heinsberg ist als Vereinsquelle gekennzeichnet.

## Aktualisierung

Neue Behördenauskünfte mit Datum, Herkunft, Geltungsbereich und offenen Angaben einarbeiten.
Simulationsannahmen nicht nachträglich als bestätigt darstellen. Öffentliche Quellenseiten direkt
verlinken; keine eigenen PDF-Downloads oder fremden Prüfungsbögen bereitstellen.
Die historische Quellenevidenz bleibt in [LEGACY.md](LEGACY.md).
