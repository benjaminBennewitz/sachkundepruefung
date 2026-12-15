# Hundeatlas – Phase 1 / visueller Prototyp

Stand: 15.12.2026. Grundlage: übergebenes Projektarchiv `dogtest--151226--1437.zip`.

## Architektur und Arbeitsweise

- Eigenständige Übersicht `/nrw/hundeatlas.html`; pro verfügbarem Profil eine eigenständig indexierbare Root-Seite, z. B. `hundeatlas-rottweiler.html`. Kein JavaScript-Routing, keine externen APIs und kein neues Buildsystem.
- `phase-1.json` ist die redaktionelle Arbeitsliste (35 Rassen plus vier Begriffe); nur vollständig ausgearbeitete JSON-Profile werden als Seiten erzeugt. Stammdaten, Anatomie, Haltung, Gesundheit, Recht, Quellen, Bildreferenzen und Fragen-IDs sind als getrennte Datenbereiche strukturiert. Unbekannte Werte bleiben `null`.
- `rottweiler.json` ist die Quelle des Musterprofils; `page.html` enthält die gemeinsame Seitenhülle. Die statischen HTML-Dateien sind versionierte öffentliche Dateien. `node scripts/generate-atlas.mjs` wird ausschließlich bei redaktionellen Änderungen bewusst ausgeführt, nicht beim Deployment. `node scripts/generate-atlas.mjs --check` prüft ohne Schreibzugriff.
- Die Laufzeitskripte `scripts/atlas/` nutzen die generierten semantischen Elemente und Datenattribute. Es wird kein Fragenpool auf Atlas-Seiten geladen; Links greifen auf die vorhandene `frage`-URL des Trainers zu. Der Lernzustand bleibt unverändert. Keine neuen Storage-Schlüssel.
- Header, Footer, Theme, A11Y, Modale und globale Design-Tokens bleiben gemeinsame Projektbausteine. `styles/atlas.css` ist ausschließlich für den Atlas zuständig. Die CSP bleibt ohne zusätzliche Inline-Script-Freigaben; strukturierte Profildaten nutzen Microdata.
- Bilder: drei lokale transparente WebP-Ansichten in je zwei Größen; KI-Entwurf, kein Foto eines realen Hundes. Keine Freigabe zur fachlichen Nutzung ohne Sichtkontrolle. Die anatomischen Markierungen beziehen sich auf das dargestellte Motiv; Positionsangaben sind redaktionell zu prüfen. Die universelle Vergleichsgrafik verwendet keine Rasseanatomie.
- Bei weiteren Profilen: JSON und Bilder ergänzen, Daten und Bildserie fachlich prüfen, HTML erzeugen, Sitemap und Deployment-Allowlist erweitern. Mehrere Profile sind Voraussetzung für den sinnvollen Vergleich. Der Rassefinder bleibt bis zu einer ausgewogenen Datenbasis deaktiviert.

## Audit des Fragenbestands

Der aktuelle öffentliche Lernpool umfasst 531 kanonische Fragen, nicht 747. Für die Auswahl wurden die 968 eigenständigen Quell-/Regional-/Beispielfragen aus den vorhandenen Daten sowie der kanonische Pool einschließlich Lern-Overrides und strukturierter Erklärungen auf Namensvarianten durchsucht. `phase-1.json` hält aktive Treffer-IDs und Quelltreffer (jeweils mit kanonischer Zuordnung) fest. Das ist ein lexikalischer Kandidatenabgleich; Treffer in falschen Antwortmöglichkeiten und historischen Fragen sind keine Bestätigung der dort genannten Tatsachen. Quellenvarianten werden nicht als zusätzliche aktive Fragen gezählt. Nicht alle Treffer sind eindeutige Rassenreferenzen (insbesondere Mastiff/Bullterrier und alternative Schreibweisen); die Einzelprüfung folgt beim jeweiligen Profil.

Die geplante Auswahl bleibt bei 35 Rassen. Alle 14 expliziten gesetzlichen Rassebezeichnungen sind unabhängig von der Anzahl ihrer aktuellen Lernfragen relevant. Mastiff, Mastín Español und Fila Brasileiro sind im Quellbestand erfasst, im aktiven Wortlaut/Erklärung aber nicht als eindeutige Treffer gefunden. Die Gruppe E (Border Collie, Kangal, Beagle) ist anhand der strukturierten Erklärung zu Frage 161 belegt. Frage 2078909495 enthält die vier gesonderten Bezeichnungen. Für Rottweiler sind zwölf aktive Kandidaten vorhanden, davon auch historische Zuchtverbotsfragen und Nennungen als Distraktor. Das Musterprofil verlinkt nur vier eindeutig aktuelle Rechtsfragen (1096, 1039, 3749454492, 1990014422); die Zwingerfrage 1043 wird wegen ihrer ungenauen rassebezogenen Formulierung nicht verlinkt. Historische Bezüge sind nicht als heutiges Recht darzustellen.

## Gesonderte Begriffe (redaktionelle Vorprüfung, keine Veröffentlichung als Rasseprofile)

- **American Bully:** UKC führt einen eigenen Standard und beschreibt die Herkunft aus American Pit Bull Terrier sowie weiteren Bulldog-Züchtungen. Die NRW-Verwaltungsvorschriften unterscheiden die kynologische Bezeichnung von der gesetzlichen Einordnung; keine eigenständige Rasse im Sinne des LHundG NRW. Eine Einordnung als Kreuzung nach § 3 Abs. 2 oder § 10 ist anhand des Einzelfalls zu prüfen; der UKC-Standard oder eine Ahnentafel schließen diese nicht aus. Keine pauschale Zuordnung sämtlicher American Bullys anhand eines Bildes. Quellen: https://www.ukcdogs.com/breed-standards/american-bully und https://recht.nrw.de/lrmb/verwaltungsvorschrift/28112026-verwaltungsvorschriften-zum-landeshundegesetz-vv-lhundg-nrw/.
- **Old English Bulldog / Olde English Bulldogge:** Der UKC kennt die Bezeichnung Olde English Bulldogge mit eigenem Standard; die NRW-Verwaltungsvorschriften behandeln Old English Bulldog als jüngere Züchtung, nicht als eigenständige Rasse im gesetzlichen Sinn. Kreuzungsprüfung im Einzelfall erforderlich. Schreibweisen können sich auf unterschiedliche Zuchtlinien beziehen, daher keine Gleichsetzung ohne Herkunftsnachweis. Quelle: https://www.ukcdogs.com/breed-standards/olde-english-bulldogge und obige VV.
- **Alaunt Bull:** In Verwaltungsgerichtsverfahren als Zuchtbezeichnung belegt; aus den verfügbaren Gerichtsentscheidungen ergibt sich kein allgemeingültiger Standard. VG Köln, 29.01.2015 – 20 L 2587/14; VG Düsseldorf, 09.11.2011 – 18 K 2679/11. Keine pauschale Rechtsklassifikation; Zuchtgeschichte nicht hinreichend belegt.
- **Alba Bull:** Als Bezeichnung in einer Ahnentafel gerichtlich dokumentiert; dort keine FCI-Anerkennung festgestellt. VG Gelsenkirchen, 08.03.2016 – 19 K 4476/14. Keine verlässlich belegte allgemeine Zuchtgeschichte, kein belastbarer allgemeiner Standard; keine schematische Einordnung anhand des Namens.

Alle vier Begriffe bleiben bis zur vertieften Quellen- und Rechtsprüfung separate Arbeitslisteneinträge ohne eigene Bilder.

## Grenzen dieses Prototyps

Fünf Musterprofile im aktuellen Projektstand, keine übrigen 30 Detailprofile, keine Filtermatrix oder Mehr-Rassen-Vergleich (Schritt 3), kein Rassefinder, kein Quiz. Die Filter- und Vergleichsdaten der weiteren Rassen sind noch zu erheben; keine erfundenen Werte. Die medizinische Darstellung ist eine redaktionelle Einführung, keine tierärztliche Endfreigabe. Die visuelle Browserprüfung war durch die Testumgebung blockiert. Ein Test am lokalen Entwicklungsserver und die Live-Serverkontrolle stehen aus. Die bisherige Rechts-/Rechtefreigabe des Gesamtprojekts bleibt unverändert erforderlich.

## Vergleichsprofil – Skala Version 1

`ratings.json` definiert die stabilen Kriterien-IDs, fünf ordinale Stufen und deren kriterienspezifische Bedeutung. Jedes Profil speichert unter `ratings.values` pro Kriterium einen ganzzahligen Wert von 1–5, eine eigene Begründung und die Schlüssel der verwendeten Quellen. Fehlende Werte werden als „Nicht erfasst“ dargestellt (nicht als 0). Die Darstellung entsteht statisch beim bestehenden Generatorschritt, ohne zusätzliches Laufzeitskript oder neue Abhängigkeit.

Die Skala ist eine redaktionelle Orientierung, keine validierte Messmethode. Sie bewertet weder Gefährlichkeit, Gesundheit, Kinderverträglichkeit noch Rechtsstatus; es gibt keine Gesamtpunktzahl und keine Eignungsprozentwerte. Gleiche Skalenwerte sollen bei späteren Profilen anhand derselben Anker vergeben werden. Die hier gewählten Werte und Anker sind ein erster fachlich zu überprüfender Entwurf. Die verwendeten Quellen geben beschreibende Hinweise, keine identischen Punktzahlen vor.

Die neutrale Mensch-Hund-Grafik verwendet zwei lokale, transparente monochrome WebP-Silhouetten auf Basis der KI-Motive in einer gemeinsamen SVG-Maßstabsbühne. Die menschliche Figur ist 180 SVG-Einheiten hoch; beim Hund wurde der sichtbare Widerrist redaktionell auf −100 und die Bodenlinie auf 0 kalibriert. Die Laufzeit skaliert beide mit 1,08 SVG-Einheiten pro Zentimeter. Die Motive sind nicht rassespezifisch und die Markierung ist eine visuelle Annäherung. Die Voreinstellung orientiert sich an der Rasse; der manuelle Regler ermöglicht einen freien Größenvergleich von 15 bis 110 cm (bei Bedarf anhand der Rassedaten erweiterbar). Die Grenzen sind keine Rassestandards.

Die Profilabschnitte nutzen die gemeinsame Registerlogik aus `scripts/ui/page-tools.js` und die Registergestaltung aus `styles/magazine.css`. Ohne JavaScript bleiben sämtliche Abschnitte lesbar, ebenso im Druck.

## Öffentliche Darstellung

Der Hundeatlas ist ein allgemeiner Wissensbereich, unabhängig vom regionalen Prüfungsangebot. NRW-Rechtsinformationen bleiben ausdrücklich regional gekennzeichnet und stehen im Steckbrief sowie im separaten Rechtsabschnitt. Die bestehende Route unter `/nrw/` bleibt unverändert. Quellen, Begründungen und Skalenanker bleiben intern in den redaktionellen JSON-Daten dokumentiert; sie werden nicht in die öffentlichen Atlas-Seiten übernommen. Die öffentliche Skala zeigt ausschließlich Kriterien, Stufen und eine gemeinsame kurze Einordnung als redaktionelle Orientierung. Die Originalquellen-Seite des Sachkundetrainers bleibt unberührt.

Prototyp 05 ergänzt American Staffordshire Terrier und Dogo Argentino. Die Bildserien und redaktionellen Skalen bleiben Entwürfe. Der Chihuahua ist nur ein Beispiel für den freien Größenbereich und kein neues Profil.

Prototyp 06 ergänzt Staffordshire Bullterrier und Bullmastiff. Die FCI-Größenspanne des Staffordshire Bullterriers gilt für beide Geschlechter; die Gewichtsbereiche unterscheiden sich. Bildserien und Skalen bleiben redaktionelle Entwürfe. Der neue Release-Eintrag erhält eine eigene Version, die bisherige Historie bleibt erhalten.


## Alltag & Ausstattung

Die optionalen `everyday`-Daten verwenden für alle Rassen die Schlüssel `coat`, `cold`, `heat` und `equipment`. Jeder Eintrag enthält einen öffentlichen Text sowie interne Quellenschlüssel. Die Darstellung erfolgt im bestehenden Haltungsregister; keine neue Laufzeitlogik. Fellaufbau wird beschreibend statt als scheinbar exakter Messwert dokumentiert. Die Temperatur um 5 °C ist eine redaktionelle Alltagshilfe, keine wissenschaftlich bestätigte Grenze. Individuelle Fellstruktur, Wind, Nässe, Aktivität und Gesundheit entscheiden über den Bedarf. Die Ausrüstungshinweise sind keine rechtliche Befreiung und kein Ersatz für Training. Quellen bleiben intern.
