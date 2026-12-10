# Kreis Paderborn und Prüfungstimer

## Bestätigte Angaben

Quelle für die Prüfungsdaten ist eine private schriftliche Auskunft des Kreises
Paderborn, Bereich Tierschutz, vom 4. Dezember 2026. Die Angaben beziehen sich
auf die dortige Prüfung. Die [amtliche Seite des Kreises zum Tierschutz](https://www.kreis-paderborn.de/kreis_paderborn/buergerservice/lebenslagen/dienstleistungen/39-tierschutz.php)
nennt die Prüfung der Sachkunde für gefährliche Hunde als Aufgabe des Veterinäramts.

| Merkmal | Angabe |
| --- | --- |
| Umfang | 46 Fragen |
| Antwortformat | Single-Choice mit vier Optionen und genau einer richtigen Antwort |
| Auswahl | Zufällig aus dem aktuellen Fragenkatalog |
| Zeitlimit | Maximal 45 Minuten |
| Gesamtwertung | Mindestens 75 %, also 35 von 46 richtigen Antworten |
| Sachgebietswertung | Mindestens 50 % richtige Antworten in jedem Sachgebiet |

## Sachgebiete in der behördlichen Bezeichnung

1. Welpenkauf und Aufzucht
2. Lernverhalten
3. Hund und Öffentlichkeit
4. Ausdrucksverhalten
5. Haltung, Pflege und Gesundheit
6. Hund und Recht
7. Hund und Mensch
8. Rechtsfragen zum Landeshundegesetz NRW

## Orientierungssimulation

Die ergänzende schriftliche Auskunft vom 9./10. Dezember 2026 bestätigt einen externen Online-Anbieter ohne namentliche Zuordnung. Der Fragenbestand orientiert sich nicht an öffentlichen Fragenkatalogen. Eine feste Anzahl je Sachgebiet gibt es nicht. Die Übung zieht 46 bestehende Single-Choice-Aufgaben
mit jeweils vier Optionen und genau einem richtigen Schlüssel. Die Zuordnung
der Aufgaben und die Verteilung 5 / 5 / 7 / 6 / 7 / 5 / 5 / 6 sind eigene
Übungsannahmen in der obigen Sachgebietsreihenfolge.

Die Auswertung prüft beide Grenzen, mindestens 35 von 46 insgesamt und je
Sachgebiet mindestens `Math.ceil(Anzahl * 0.5)`. Bei sieben Fragen sind
das vier richtige Antworten. Die bestehende Essen-Wertung verwendet weiterhin
die eigene Teilgrenze von 75 Prozent.

## Technische Regeln des zentralen Timers

Ein Prüfungsprofil aktiviert den Countdown mit einem positiven Zahlenwert in
`durationMinutes`. Der Timer startet nach dem Start-Overlay mit „Start!“. Der absolute Endzeitpunkt liegt zusammen mit den übrigen
Metadaten im bestehenden Sitzungsspeicher. Eine URL-Kennung trennt zeitbegrenzte
Versuche auch bei identischer Fragenfolge. Beim normalen Neuladen und beim
Zurückkehren in einen Hintergrund-Tab gilt der gespeicherte Endzeitpunkt.

Die Uhr nutzt die lokale Browserzeit. In einem pausierten Tab oder bei
geschlossenem Browser wird die Frist beim nächsten ausführbaren Ereignis
ausgewertet. Neuladen setzt verfügbaren Sitzungsspeicher voraus. Bei blockiertem
Speicher greift die vorhandene Speicherwarnung, der Versuch läuft im aktuellen
Dokument weiter. Ein manueller Abschluss beendet die Uhr. Der explizite
Neustart erzeugt einen neuen Versuch mit voller Zeit.

Die Anzeige steht mittig zwischen den Blätteraktionen. In der letzten Minute hebt sie
die Restzeit farblich hervor. Die Live-Region meldet den Ablauf einmalig.
Die automatische Auswertung lässt Fokus und Scrollposition in Ruhe und bietet
einen direkten Sprung zum Ergebnis. Antworten werden bei Fristende gesichert,
offene Fragen zählen als falsch und der Versuch kann danach gelesen werden.
