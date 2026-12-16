# Technische Dokumentation

Stand: 11.12.2026 · Benjamin Bennewitz [B²].
Aktuelle Architektur und Pflege, keine Änderungschronik. Einstieg: [README](../README.md).
Veröffentlichung: [Deployment](../deployment/README.md).

## Architektur und Inhaltsquellen

Statische Website ohne Framework, Paketinstallation, Build oder Seitengenerator. Die acht
Root-HTML-Dateien sind die verbindliche Inhaltsquelle. `templates/` enthält gemeinsame Header-
und Footerfragmente. `scripts/ui/include.js` lädt sie über `data-layout-src`; abhängige UI wartet
auf `LHUNDG_LAYOUT_READY`. Relative Links beziehen sich auf die einbindende Seite.
Die Lernseite `lernen.html` enthält die Trainercontrols und lädt die klassischen Browser-Skripte
in der dort verbindlich gepflegten Reihenfolge. `theme.js` läuft früh synchron im Head;
die übrigen abhängigen Skripte werden mit `defer` geladen. Node-Werkzeuge verwenden `.mjs`/`.cjs`.

| Pfad unter `scripts/` | Verantwortung |
| --- | --- |
| `learning/data.js`, `regional-packs.js`, `sources.js` | Gespeicherte Quellenobjekte, Lernfassungen, Alias-IDs, Themen und Herkunft |
| `learning/essen.js`, `profiles.js`, `regional-catalogues.js`, `regional-exams.js` | Auswahl und Regeln der Lern-/Testprofile |
| `learning/core.js`, `session.js`, `progress.js`, `review.js` | Validierung, Ziehung, Zustand, Migration, Sicherung und Fehlerwiederholung |
| `learning/question-view.js`, `question-feedback.js`, `explanations.js` | Fragenkarte, Schaubilder, Bewertung und Erklärungen |
| `learning/learning-view.js`, `filter-view.js`, `exam-navigation.js`, `results.js` | Ansichten, Filter, Fortschritt, Prüfungsnavigation und Ergebnisse |
| `learning/controller.js`, `keyboard.js`, `workspace-tools.js`, `app.js`, `dom.js` | Bedienung, Tastatur, Werkzeuge, Einstieg und DOM-Helfer |
| `learning/foundations.js`, `insights.js` | Grundlagen und Lernkennzahlen |
| `ui/` | Theme, Navigation, Headerwerkzeuge, Dialoge, Toasts, Custom Controls, A11y und Personenprofile |
| `site-config.js`, `config.mjs` | Zentrale Laufzeit- und Prüfkonfiguration einschließlich Origin und Landespfad |
| `quality/`, `quality/run-tests.mjs` | Separater Testlauf und technische Prüfwerkzeuge |
| `prepare-deployment.mjs` | Kurze Daten-, Pfad-, SEO/CSP- und Release-Vorprüfung |

Die Modulregistrierung erfolgt unter `window.LHUNDG_TRAINER`. Fachlogik und Darstellung
bleiben getrennt. Bestehende Services und Komponenten wiederverwenden. Fragenpflege und
Quellenregeln: [EDITORIAL_NOTES.md](EDITORIAL_NOTES.md).

## Lernzustand und UI

Alle Themen verwenden denselben zentralen Lernpool; Themen sind Filter, keine getrennten
Sachkundekataloge. Alte Katalogkennungen und Speicherschlüssel bleiben für die Migration erhalten.
Lernstände liegen in `localStorage`, Prüfungsversuche getrennt in `sessionStorage`. Eine Fragenfolge
bleibt beim Reload stabil; ein neuer Versuch mischt die Fragen. Antwortoptionen erscheinen alphabetisch.
Suche berücksichtigt Texte und exakte numerische IDs (`2007` oder `ID 2007`), einschließlich vorhandener
Alias-IDs. Bei gültiger ID-Suche werden Themen- und Statusfilter aufgehoben. Fokus-, Listen- und TV-Ansicht,
Merkliste und Fehlerwiederholung verwenden die bestehende Session. Direktlinks verwenden
`lernen.html?mode=all&frage=2007#trainer` und ändern nicht allein durch den Aufruf die gespeicherte Position.
Interne Fragenlinks in Erklärungen öffnen einen neuen Tab. Quellenlinks sind dezent; Erfolgsmeldung
und fachlicher Hinweis stehen im selben Feedbackcontainer. Lösungen sind während laufender Tests verborgen.

Schaubilder liegen zentral unter `assets/svgs/`, unabhängig vom Herkunftskatalog, und verwenden zentrale Merkmalsdefinitionen. Mehrfigurige Aufgaben teilen
pro Motivgruppe eine SVG-Datei: Die Zeichnungen stehen einmal in `defs`, die Ansichten verwenden
`use`. Die Standardansicht ist einreihig, `#compact` zeigt mehrere Reihen auf schmalen Displays,
`#short` erhält die Nummerierung verkürzter Quellenfassungen. Bildmaße und Merkmale werden je
Ansicht gepflegt. Der Validator prüft sowohl die physische Datei als auch die benannte SVG-Ansicht.
Markierungen müssen in jeder Variante dieselben Körpermerkmale treffen. Die Schaubildgruppe bleibt
auch bei geöffneten Merkmalen unterhalb des Headers fixiert; bei Platzmangel scrollt die Merkmalliste.
Unter 480 px Viewporthöhe hat die Erreichbarkeit der Antworten Vorrang. Vergrößerung und Detailzoom
nutzen einen Dialog mit Escape, Fokus-Rückgabe und erreichbaren Controls. Globale UI-Änderungen an
allen Schaubildtypen, geöffneten und geschlossenen Zuständen sowie relevanten Viewports prüfen.

Bei zusammengeführten IDs Merker migrieren; Antworten nur bei eindeutig gleicher Antwortsignatur und
Bewertung übernehmen. Nicht übertragbare Antworten müssen neu bearbeitet werden. Import vollständig
validieren, bevor Speicher verändert wird; inkompatible Sicherungen nicht stillschweigend umdeuten.
Export umfasst Lernstände, abgeschlossene Testergebnisse und persönliche Testvorlagen, nicht laufende Prüfungsversuche. Speicherfehler lassen den aktiven
Arbeitsspeicher nutzbar und erzeugen eine Warnung. Keine unbeabsichtigte Änderung vorhandener Schlüssel.

### Katalogabschluss

Am Ende des vollständigen aktuellen Themenfilters oder des ungefilterten Katalogs bietet
„Lernstand ansehen“ den Abschluss im vorhandenen Ergebnisbereich an. Suchtreffer, Merklisten,
Statusfilter, Fehlerübungsrunden und Prüfungen behalten ihre eigene Navigation. Der Abschluss
unterscheidet geprüfte richtige und falsche, vollständige ungeprüfte sowie offene oder unvollständige
Antworten. Er verändert den Lernstand nicht. Die angebotene Auswertung prüft ausschließlich die
vollständigen ungeprüften Antworten des aktuellen Themas. Der Sprung zu offenen Fragen und die
frische Fehlerrunde behalten das Thema bei. Der freie Testkonfigurator übernimmt das Thema als
Startauswahl, ohne dadurch eine Testvorlage oder ein Testergebnis anzulegen. Navigation und
Änderungen an Antworten schließen den Abschluss, damit keine veralteten Kennzahlen sichtbar bleiben.

### Freie Übungstests

`learning/free-exam.js` validiert die Konfiguration, nutzt die Vereinigungsmenge der ausgewählten
Lernthemen und entfernt bestätigte Frage- und Aufgabenvarianten je Versuch. Zufallstest: 30–50 Fragen,
90 Sekunden je Frage, 75 %, mindestens ein Schaubild. Eigener Test: 5–100 Fragen (durch die
verfügbaren Fragengruppen begrenzt), 50–100 % Bestehensgrenze in 5-Prozent-Schritten, optional
5–150 Minuten in Fünf-Minuten-Schritten, frei wählbarer Name bis 60 Zeichen. Alle Fragen zählen
bei vollständig richtiger Antwort genau einen Punkt. Themenquoten dienen nur der Auswertung.

`ui/free-exam.js` nutzt das gemeinsame Modal und profilbezogene Testvorlagen. Kein neuer
Eintrag in der statischen Liste regionaler Prüfungsprofile. Jeder freie Versuch erhält eine
Sitzungskennung, auch ohne Timer. Name und Konfiguration liegen im Sitzungsspeicher, nicht in der URL.
Abgeschlossene Ergebnisse enthalten eine Kopie der Bedingungen; Wiederholen zieht neue Fragen mit
identischen Bedingungen. Freiwillige Vorlagen und zuletzt genutzte Konfiguration liegen im LocalStorage.
Der Import ergänzt validierte Vorlagen, ohne vorhandene Kennungen zu überschreiben. Löschaktionen
in `ui/exam-history-actions.js` betreffen nur Ergebnisse bzw. den Prüfungsverlauf, nicht Lernstände oder
Vorlagen. Die Startseite hält ältere Ergebnisse und weitere Testreihen eingeklappt. Freie Tests sind
keine amtlichen Prüfungsprofile und bleiben von der Indexierung ausgeschlossen.

Freie Tests werden in der Testauswahl als eigener Funktionsbereich vor den vorgefertigten Profilen
hervorgehoben. Die Auswertung zeigt ausschließlich den aktuellen Versuch; Lernkurven und alte
Versuche bleiben unter `index.html#testergebnisse`. Wiederholen und Löschen nutzen kompakte
Icon-Aktionen mit zugänglicher Beschriftung. Jeder laufende Test kann über die eigene Abbruchaktion
mit der gemeinsamen Abbruchbestätigung verworfen werden. Dabei wird der Timer gestoppt; es
entsteht kein Testergebnis. Die Testauswahl ist anschließend der Rücksprungpunkt.

### Personenprofile

`ui/learner-state.js` verwaltet ausschließlich Personen und Schlüssel.
`ui/learner-panel.js` verwendet den vorhandenen gemeinsamen Dialog. Die konfigurierte
Eigenschaft `LHUNDG_TRAINER.profiles` bezeichnet weiterhin Katalog- und Testprofile.
Die Personen heißen im Code deshalb ausdrücklich `LHUNDG_LEARNERS`.

`Session` bindet die Personenkennung beim Start fest und kapselt die Schlüsselbildung
in `storageKey()`. Import, Export und Metadaten verwenden weiterhin diese Session;
Kennzahlen und Startseitenvergleich greifen auf dieselbe Schlüsselbildung zu.
Standard behält die alten Schlüssel ohne destruktive oder duplizierende Migration.
Eine globale Profilwahl aus einem anderen Tab wechselt niemals eine laufende Session.

Der Trainer wartet auf `LHUNDG_LEARNERS_READY`, bevor er Lernstände liest oder den
Grundlagenhinweis öffnet. Dadurch bleibt die Reihenfolge Update, erste Profilwahl,
Grundlagen erhalten. Beim späteren Profilwechsel wird der bisherige Zustand gesichert;
eine laufende Prüfungsfolge wird nicht an die neue Person weitergereicht.


#### Profilverwaltung ohne vorgegebene Person

`list()` liefert nur selbst benannte Personen. Ein früherer Eintrag mit Kennung
`standard` und Name `Standard` bleibt für die Datenübernahme unsichtbar. Ohne benannte
Person funktioniert der alte Lernstand weiter. Die historische Kennung bleibt ein
internes Detail und wird nicht als zusätzliches Vergleichsprofil gezählt.

`remove()` sichert betroffene Werte vor der Mutation und versucht bei Fehlern die
Wiederherstellung. Der UI-Aufruf erfolgt erst nach zwei unabhängigen Bestätigungen.
Beim Löschen anderer Personen bleiben aktive Lernstände unverändert. Gegenüber anderen
Tabs verhindern Profilkennung und interne Instanzkennung erneute Schreibzugriffe
veralteter Sessions. Der Vergleich verwendet ausschließlich die benannten Personen.

## Gemeinsame UI-Schnittstellen

`window.LHUNDG_UI` ist eingefroren. Inhalte werden über Textknoten ausgegeben.
Vorhandene Styles und Zustandsklassen liegen in `styles/interface.css`.

```js
const accepted = await window.LHUNDG_UI.confirm({
  title: 'Lernbereich zurücksetzen?',
  message: 'Antworten und Merkliste werden gelöscht.',
  confirmLabel: 'Ja, zurücksetzen',
  cancelLabel: 'Weiterlernen',
  danger: true
});

// Erst eine ausdrücklich bestätigte Entscheidung darf die nachfolgende Änderung auslösen.
if (!accepted) return;
```

`confirm(options)` liefert `Promise<boolean>`; Escape und Abbrechen liefern `false`.
`modal(options)` liefert `Promise<string>`, beim Abbrechen `cancel`. Optionen:
`title`, `message`, `actions`, optional `eyebrow`, `note`, `returnFocus`.
Aktionen besitzen `label` und entweder einen schließenden `value` oder ein externes `href`;
optional `primary`, `danger`, `autofocus`, `paypal`. Links schließen den Dialog nicht.
Die vollständigen Typen stehen in `modal.js`.

Ein wiederverwendetes natives `dialog` übernimmt die modale Browserbedienung.
Aufrufe warten nacheinander. Abbruch erhält bei Bestätigungen den Anfangsfokus;
nach Schließen geht der Fokus ohne Scrollsprung zum noch vorhandenen Auslöser zurück.
Auch die freiwillige Unterstützung verwendet diese Warteschlange.

```js
window.LHUNDG_UI.toast('Lernstand geladen.', { type: 'success' });
window.LHUNDG_UI.toast('Speicherung blockiert.', {
  type: 'warning', key: 'storage-failed', duration: 0
});
```

Toast-Typen: `info`, `success`, `warning`, `error`. Infos/Erfolge verschwinden standardmäßig
nach 8 Sekunden, Warnungen/Fehler erst nach Schließen. `duration: 0` bleibt unbegrenzt;
`key` verhindert sichtbare und wartende Duplikate. Höchstens drei Meldungen sind sichtbar,
weitere warten in Eingangsreihenfolge. Maus-, Tastaturkontakt und verdeckter Tab pausieren
die Restzeit. Infos werden höflich, Warnungen/Fehler dringlich und gebündelt angekündigt.
Toasts übernehmen beim Erscheinen keinen Fokus und verschieben den Lernbereich nicht.

`openSupportDialog({ automatic, returnFocus })` liefert `Promise<void>`. Automatische
Anzeige höchstens einmal je Sitzung; manuelle Aufrufe bleiben möglich. Nur bekannte
HTTPS-PayPal-Ziele werden sichtbar. Fehlender Zahlungslink oder gesperrter Speicher
sperrt keine Lernfunktion. `refreshCustomControls()` synchronisiert programmatisch geänderte
Select-Werte/Sperren und den Suchfeld-Löschbutton. Pfeile ändern zunächst nur die aktive
Option; Enter/Leertaste übernehmen sie. Escape verwirft die vorläufige Auswahl, Tab lässt
den regulären Fokuswechsel zu. Gesperrte Optionen werden übersprungen. Die normalisierte
Anfangsbuchstabensuche wird nach 700 ms zurückgesetzt.

## Gestaltung und Barrierefreiheit

Das Design nutzt Waldgrün, Naturweiß, Salbei und warme Apricot-Akzente. Redaktionelle Titel
verwenden Fraunces, funktionale Texte Inter; beide lokal als variable WOFF2-Schriften mit
`font-display: swap`. Die bestehenden semantischen Tokens sind für Light/Dark, Kontrast, Typografie,
Abstände, Status und Interaktionszustände verbindlich. Keine parallelen Farbpaletten einführen.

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
Weitere vorhandene Styles wie `interface.css`, `navigation.css`, `foundations.css`,
`page-tools.css` und `learner-profiles.css` im jeweiligen Aufgabenbereich pflegen.
Responsive ab 320 px, erreichbare Antworten, natürliche Umbrüche, sichtbarer Tastaturfokus,
semantische Controls und Reduced Motion. Desktop-Kernbedienung möglichst in Bildschirmhöhe;
Mobile Menüs bündeln die Headerwerkzeuge, Tabellen und Tabs bleiben erreichbar.
Die tatsächlich verwendeten Breakpoints und Regeln stehen in den Styles, nicht in einer zweiten Spezifikation.

| Einstellung | Verhalten |
| --- | --- |
| Textgröße | 100 %, 125 % oder 150 %; bei Vergrößerung freier Seitenfluss |
| Kontrast | Zusätzliche Kontrastrollen für helles und dunkles Schema |
| Statusfarben | Standard oder Blau/Orange für Richtig/Falsch, mit direkter Vorschau; keine medizinische Farbsehkorrektur behauptet |
| Vorlesen | Sichtbare Frage samt Antworten oder redaktionelle Hauptinhalte |
| Zurücksetzen | Nur A11y-Präferenzen zurücksetzen, Lernstände bleiben erhalten |

Die Einstellungen werden unter `lhundg-accessibility-v1` gespeichert. Gesperrter
Speicher verhindert die aktuelle Anwendung nicht. Fremde oder ungültige
Speicherwerte werden verworfen. Bewegung folgt automatisch der Systempräferenz; zusätzliche Bewegungs- und
Oberflächenoptionen sind nicht mehr im Menü. Alte Werte werden nicht mehr angewendet.

Vorlesen startet nur auf ausdrücklichen Klick und ausschließlich mit einer
vom Browser als lokal gemeldeten deutschen Stimme. Fehlt diese, wird dies
angezeigt und die Vorleseaktion deaktiviert. Es wird kein externer Sprachdienst
eingebunden. Versteckte Lösungen und Feedbackbereiche werden nicht vorgelesen.
Ein Fragenwechsel beendet die Ausgabe und verwirft wartende Sprachabschnitte.
Vorlesen lässt sich pausieren, fortsetzen oder stoppen.

Die Datenschutzseite beschreibt Speicherung und lokale Sprachausgabe.
`connect-src 'self'` ermöglicht das bereits vorhandene lokale Nachladen der
Grundlagen; externe Verbindungen werden dadurch nicht freigegeben.

## Prüfungstimer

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

## Katalogimport

Die Eingabe ist eine oder mehrere lokal vorbereitete JSON-Dateien mit je einem Katalogobjekt
oder einem Array solcher Objekte. Alle gewünschten regionalen Kataloge zusammen übergeben;
der Schreibmodus ersetzt das regionale Datenmodul als Ganzes. Die JSON-Dateien mit privater
Freigabedokumentation außerhalb des öffentlich ausgelieferten Ordners halten. Öffentlich
ausgeliefert werden ausschließlich die benötigten Frageobjekte und Katalogreferenzen.

```cmd
node scripts\import-regional-catalogues.mjs daten\kataloge.json --check-only
node scripts\import-regional-catalogues.mjs daten\kataloge.json
node scripts\quality\run-tests.mjs
```

Der Import liest keine PDF-Dateien und lädt keine Daten aus dem Internet. Er verlangt eine
dokumentierte Nutzungsgrundlage je Katalog und prüft Daten und vorhandene Bilder, nicht
deren Rechtsstatus oder die sachliche Aktualität. Die Auswirkungen eines Schreibimports auf
den bestehenden gemeinsamen Pool und die Testreferenzen müssen gesondert geprüft werden.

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
`assets/svgs/`. Vorhandene identische Aufgabenbilder können mit
ihrem bestehenden Pfad wiederverwendet werden.

Der Import teilt nur gleiche Fragen. Inhaltlich andere Formulierungen,
Antwortoptionen, Lösungsschlüssel oder Bilder ergeben eine eigene Frage.
Unterschiede in der Reihenfolge von Lösungen ändern die Frage nicht. Originalnummern und Quellen bleiben in den gespeicherten Referenzen erhalten.

**Wichtig:** Der Sammelimport ersetzt `regional-packs.js`. Die historische Importfunktion ist
kein automatischer Migrationsweg für die inzwischen gepflegten Lernfassungen und Gruppenzuordnungen.
Vor einem Schreibimport den Bestand sichern, den Check-only-Modus ausführen und die erzeugten
Daten einschließlich Lernfassungen, Alias-IDs, Erklärungen und Testpools gegen den aktuellen Stand
prüfen. Keine unkontrollierte Neuübernahme aus PDF oder Internet.

## Konventionen und Prüfungen

- KISS/DRY, sprechende Namen, vorhandene Architektur fortführen. Skripte unter `scripts/`,
  Styles unter `styles/`; Skript-Unterordner nur für mindestens drei zusammengehörige Dateien.
- Funktionsdateien höchstens 400 Zeilen einschließlich Kommentaren; betroffene Altdateien
  kontrolliert aufteilen. Datenmodule sind davon getrennt. Neue JS-Dateien mit Pfadkommentar,
  deutschem JSDoc-Kopf und Autor Benjamin Bennewitz [B²]. Kommentare erklären Zusammenhänge.
- CSS-Autorenblock, Inhaltsverzeichnis und Abschnittsschema erhalten, keine Inline-Kommentare.
  HTML-Blöcke eindeutig abgrenzen. Projekttexte und Patches CRLF, Linux-Serverskript vor Ausführung LF.
- Automatisierte Struktur- und Funktionstests sind keine visuelle Prüfung oder Rechtsfreigabe.
  Bei UI-Änderungen zusätzlich Chromium und Tastatur, Light/Dark, kleine Viewports sowie
  Textvergrößerung prüfen. Bei Datenänderungen Testumfang, Pflichtgruppen, Teilquoten,
  Quellenschlüssel, Migration und eindeutige Fragengruppen prüfen.
- `docs/WORDING_AUDIT.json` ist Testgrundlage; Prüfsummen und Nachweise bei legitimen
  Datenänderungen gezielt aktualisieren, nicht pauschal neu erzeugen. `QUESTION_AUDIT.json`
  und `validation.json` sind historische bzw. technische Nachweise, keine aktuelle Gesamtpoolstatistik.
  Den Prüfbericht nur bewusst mit `--write-report` erneuern. Siehe [README](../README.md).

## SEO und Deployment

Metadaten, Canonical, OpenGraph und JSON-LD direkt im HTML pflegen; Sitemap, robots.txt und
`site-config.js` bei URL-Änderungen abgleichen. Prüfungsvarianten bleiben noindex.
`prepare-deployment.mjs` prüft die tatsächlich auszuliefernden Dateien und passt im Produktionslauf
nur den erforderlichen CSP-Hash an, nicht die HTML-Formatierung. Ohne Optionen startet das
Deployment nur diese technische Vorprüfung; die vollständigen Regressionstests einschließlich
HTML-Erhaltung werden separat über `node scripts/quality/run-tests.mjs` ausgeführt.
`--check-only` ist die kurze schreibfreie Vorprüfung; `--verbose` zeigt Prüfschritte im Detail.
Keine Minifizierung, kein dist-Ordner.
Die serverseitige Archiv-Positivliste bei neuen öffentlichen Dateien pflegen. Die Dokumentation
und Qualitätswerkzeuge werden nicht veröffentlicht. Einzelheiten in der [Deployment-Anleitung](../deployment/README.md).

## Hundeatlas – redaktionelle Profildaten

Der Atlas verwendet `docs/atlas/` als redaktionelle Datenquelle und statische, eigenständig indexierbare Root-HTML-Seiten. Änderungen an den Profilen werden bewusst mit `node scripts/generate-atlas.mjs` übernommen. Die reine Kontrolle erfolgt über `node scripts/generate-atlas.mjs --check` und die Atlas-Tests im separaten Testlauf. Das Deployment generiert oder formatiert keine HTML-Dateien. Architektur, Quellabgleich und offene Prüfungen sind in `docs/atlas/README.md` dokumentiert.
