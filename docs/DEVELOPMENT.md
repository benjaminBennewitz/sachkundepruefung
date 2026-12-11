# Technische Dokumentation

Pflegestand: 11.11.2026, Codebasis V40 · Benjamin Bennewitz [B²].
Diese Datei beschreibt Architektur, Schnittstellen und Pflege. Einstieg und lokale Befehle:
[README](../README.md). Serverinstallation und Veröffentlichung:
[Deployment-Anleitung](../deployment/README.md).

## Inhaltsquellen und Aufbau

Seiteninhalte und Metadaten werden in den acht Root-HTML-Dateien gepflegt. Gemeinsame
Navigation und Footer werden am jeweiligen Landmark über `data-layout-src` eingebunden.
Der Browser lädt den Header früh vor und verarbeitet die Fragmente in `ui/include.js`.
Navigation und gemeinsame UI-Bindungen warten auf `LHUNDG_LAYOUT_READY`. Der Lerntrainer
startet wie bisher nach der Profilwahl. Die Pfadprüfung wertet die Links der Fragmente
relativ zur jeweiligen Seite aus.

Fragen und Lösungsschlüssel stehen in den Lernskripten. Dynamisch erzeugte Fragenkarten,
Modale und Controls sind Anwendungselemente; sie ersetzen keine Root-Inhaltsseiten.

Browsercode sind klassische Scripts mit ausdrücklich gepflegter Reihenfolge und `defer`.
Nur `scripts/ui/theme.js` läuft früh und synchron im Head, damit die gespeicherte Farbwahl
vor dem ersten Zeichnen angewendet wird. Lokale Werkzeuge verwenden `.mjs` für ES-Module
und `.cjs` für CommonJS. Node.js ab Version 20 genügt; kein Framework, Bundler oder Build.

### Lernmodule

| Datei unter `scripts/learning/` | Verantwortung |
| --- | --- |
| `data.js`, `essen.js`, `sources.js` | Quellfragen, eigener Essen-Beispielpool und Quellenmetadaten |
| `core.js` | DOM-unabhängige Antwortvalidierung, Auswahl und Teilbewertung |
| `profiles.js` | Pools, Testumfänge, Grenzen und historische Speicherschlüssel |
| `dom.js` | Sichere DOM-Helfer und gemeinsame Typverweise |
| `session.js` | Fragenfolge, Zustand, Wiederherstellung und Speicherzugriff |
| `question-view.js` | Fragenkarte, Abbildungen, Herkunft und Lösungsfeedback |
| `learning-view.js` | Ansichten, Fortschritt, Navigation und Fokus |
| `filter-view.js` | Suchtreffer, direkte Merkliste, Status-/Themenfilter und gefilterte Fragenverweise |
| `results.js` | Abschlussbestätigung, Übungswertung und Ergebnisdarstellung |
| `progress.js` | Vollständige Importvalidierung, Zusammenführung und Katalogexport |
| `keyboard.js` | TV-Steuerung und Bewegung im Fragenraster |
| `controller.js` | Controls und Bedienaktionen verbinden |
| `app.js` | Session, Lernansicht und Controller erzeugen und starten |

Registrierung unter `window.LHUNDG_TRAINER`, zuerst durch `profiles.js`. Der kleine
`app.js`-Einstieg bleibt sinnvoll: Module definieren ihre Aufgaben, erst der Einstieg
erzeugt die laufende Anwendung. Zustände werden über Konstruktorparameter weitergegeben.
`QuestionView` meldet Änderungen an die Lernansicht über einen Callback.

Die verbindliche Reihenfolge steht in `index.html`: zentrale Konfiguration, gemeinsame UI,
Daten, Essen-Erweiterung, Quellen, Core, Profile, DOM, Session, Fragenansicht, Lernansicht,
Ergebnisse, Sicherungen, Tastatur, Controller, App und anschließend Custom Controls.
`filter-view.js` wird vor `learning-view.js` eingebunden; die Lernansicht erzeugt genau eine
Filtersteuerung mit demselben Session-Zustand.

### UI und zentrale Skripte

| Datei unter `scripts/ui/` | Verantwortung |
| --- | --- |
| `include.js` | Lädt gemeinsame HTML-Fragmente und kennzeichnet den aktiven Menülink |
| `theme.js` | Frühe gespeicherte Farbwahl ohne Modulabhängigkeiten |
| `shared.js` | Sichere Text-/DOM-Helfer, PayPal-Icon, Farbwahlschalter und native Details-Animation |
| `modal.js` | Nativer Dialog, Aktionen, Warteschlange und Fokus-Rückgabe |
| `toast-item.js` | Einzelne Meldung mit pausierbarer Laufzeit und Schließen |
| `toasts.js` | Warteschlange, Duplikatschutz und getrennte Live-Ankündigungen |
| `support.js` | Freiwillige Unterstützung, PayPal-Ziel und Sitzungsbegrenzung |
| `common.js` | Bestehende öffentliche UI-Schnittstelle und Initialisierung |
| `select-view.js` | Darstellung, Beschriftung, Optionen und Viewport-Position |
| `select-keyboard.js` | Tastatur und Anfangsbuchstabensuche |
| `select.js` | Natives Auswahlmodell und Bedienzustand |
| `controls.js` | Initialisierung, Außenereignisse, Aktualisierung und Suchfeld |

Gemeinsame Reihenfolge: `shared`, `modal`, `toast-item`, `toasts`, `support`, `common`.
Die Lernseite lädt anschließend vor `controls` die Module `select-view`, `select-keyboard`
und `select`. Informationsseiten benötigen diese drei Select-Fachmodule nicht.
Bei neuen Selects auf weiteren Seiten deren Abhängigkeiten ebenfalls ausdrücklich einbinden.
`controls.js` erhält `refreshCustomControls()` auf allen Seiten.

`SelectView` bündelt die Darstellung; `CustomSelect` erweitert sie um Bedienung und
Modelländerungen. `SelectKeyboard` hält den eigenen Suchzustand je Instanz.
`window.LHUNDG_UI_PARTS` verbindet interne Bausteine, ist aber keine Anwendungsschnittstelle.

Direkt unter `scripts/`: `site-config.js` enthält zentrale Laufzeitwerte, `config.mjs` liest
und normalisiert diese einschließlich `LHUNDG_ORIGIN`/`LHUNDG_BASE_PATH`.
`prepare-deployment.mjs` koordiniert Prüfungen und den begrenzten CSP-Hash-Abgleich.

## UI-Schnittstellen und Zustandsregeln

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

Kataloge verwenden `localStorage`, konkrete Prüfungsfolgen getrennt `sessionStorage`.
IDs, UIDs, Antwort-/Metadaten-Schlüssel und historische Fallbacks nicht beiläufig ändern.
Bewertungen gelten nur für dieselbe Antwortsignatur; laufende Tests zeigen Lösungen erst
nach Abschluss. Import wird vollständig validiert, bevor Speicheränderungen erfolgen.
Export enthält Katalogstände, keine Prüfungssitzungen. Speicherfehler lassen den aktiven
Arbeitsspeicher nutzbar und erzeugen höchstens einen bleibenden Warnhinweis.

## Such-/Merklistenführung und Bewegung

Die Merkliste war bereits im Lernstatusfilter vorhanden und besitzt jetzt einen direkten,
auch im leeren Zustand bedienbaren Zugang mit Anzahl. Er öffnet ausschließlich die Merker
des aktuellen Lernbereichs als Achter-Liste und hebt vorherige Text-/Themenfilter auf.
Die Überschrift kennzeichnet die Merkliste; `Alle Fragen anzeigen` führt zurück zum Katalog.
Eine danach gewählte Suche oder ein Thema darf die Merkliste weiter eingrenzen. Leere
Merklisten und nur durch Filter verborgene Merker erhalten unterschiedliche Erklärungen.
Die gespeicherten Antwort-, Merker- und Bewertungsschlüssel ändern sich nicht.

Suche bleibt eine wörtliche, deutsch kleingeschriebene Suche im Fragetext
und sämtlichen Antworttexten. Der sichtbare Hinweis nennt diesen Umfang. Treffer-Navigation
und Fragenraster zeigen dieselbe Folge; Raster-Direktsprünge erhalten die Filter. Andere
Direktsprünge, etwa Fehlernavigation oder Filterlöschen, verwenden weiterhin den vollständigen
Katalog. Nach Entfernen letzter Merker bleibt eine existierende Achterseite erreichbar.
`Treffer als Liste anzeigen` synchronisiert auch das native Ansichts-Control und dessen
sichtbare Combobox. Es entsteht kein zweiter Lernstand und keine neue Ergebnisseite.

`DetailsMotion` in `shared.js` verbindet jeweils nur den direkten Summary-Auslöser mit
seinem nativen Details-Element. Beide Höhen werden tatsächlich aus dem vorhandenen Layout
gemessen; keine feste Maximalhöhe. 240-ms-Animationen lassen sich am Zwischenstand umkehren.
Programmatische Offen-Zustände, verschachtelte Bereiche und Summary-Links bleiben unabhängig.
Bei `prefers-reduced-motion: reduce` oder fehlendem `Element.animate` wird unmittelbar
umgeschaltet. Select-Menüs nutzen ergänzend CSS-Übergänge für Browser mit diskreten
Display-Transitionen; ohne diese Unterstützung bleibt die bisherige unmittelbare Bedienung.

Runde Icon-Buttons erhalten explizite Innenabstände und mittige SVG-Zellen. Bookmark-Buttons
behalten quadratische Maße auch im mobilen Layout; der Such-Löschbutton verwendet eine
explizite Zeilenhöhe. Farben und Zustände verwenden ausschließlich vorhandene Design-Tokens.
Die CSS-Datei wurde syntaktisch geparst; der bestehende Autorenblock blieb unverändert.
Der lokale Chromium-Start war wegen gesperrter Socket-Erzeugung nicht möglich. Pixelgenaue
Zentrierung, tatsächliche Animationswirkung und native Tastatur-/Dialogdetails benötigen
deshalb weiterhin die Sichtprüfung im realen Browser; die DOM-Tests simulieren Geometrie
und Animationsabschluss.

## Qualitätsprüfung und Nachweise

| Werkzeug unter `scripts/quality/` | Prüfumfang |
| --- | --- |
| `validate-data.mjs`, `data-rules.mjs` | Identitäten, Antworten, Abbildungen, Referenzschlüssel, Poolkopien und Essen-Metadaten |
| `check-paths.mjs`, `markup.mjs` | Lokale Verweise, Paketgrenzen, echte IDs, Sprungziele und statisches Markup |
| `check-seo.mjs` | Titel, Beschreibungen, H1, Canonical, OpenGraph, Indexierung, Sitemap, robots.txt und JSON-LD/CSP |
| `check-release.mjs` | Konfigurationsangaben, optionales PayPal-Ziel und manuelle Rechtebestätigung |
| `core.test.cjs`, `session.test.cjs` | Bewertung, Zufallsauswahl, reale Profilwerte, Speicher, Import und Export |
| `filters.test.cjs` | Antworttext-Suche, Statusregeln, Merkliste, Treffergrenzen und gefilterte Navigation |
| `checks.test.mjs` | Bewusst fehlerhafte Eingaben für die Qualitätswerkzeuge |
| `html-preservation.test.mjs` | Bytegenauer HTML-Erhalt bei Vorprüfung und CSP-Abgleich |
| `learning-fixtures.cjs`, `quality-fixtures.mjs` | Isolierte Datenkontexte, Speicherersatz und temporäre Prüfeingaben |
| `official-keys.json` | Gespeicherte amtliche Referenzschlüssel; keine laufend neu abgerufenen Quellen |

Standardprüfungen und einzelne Testbefehle stehen im Root-README. `--check-only` verändert
keine Projektdateien. Die HTML-Erhaltungstests laufen separat, weil sie selbst die echte
Vorbereitung aufrufen; ihre Aufnahme in deren Testliste würde eine Rekursion erzeugen.
Temporäre Testkopien schließen Repository, Archive und Deploymentverzeichnisse aus.

`validate-data.mjs` liest standardmäßig nur. Ausschließlich `--write-report` schreibt
`docs/validation.json` mit CRLF. `date` ist der technische UTC-Prüftag, `referenceDate` der
hinterlegte Quellenstand. `verifiedOfficialKeys` zählt den Vergleich gegen den gespeicherten
amtlichen Schlüssel, keine neue PDF-/Rechtsprüfung. `QUESTION_AUDIT.json` bleibt als
historischer Beleg für Katalogvergleich, Wortlautvarianten und Schlüsselkorrekturen erhalten.
Die 193 Einträge unter `matches` sind nicht mit dem späteren Endvergleich von 195 identischen
Fragen gleichzusetzen; der Originalnachweis bleibt unverändert.

Der Datenlauf erfasst 612 Quellfragen und sieben Basispools. Der Essen-Beispielpool nutzt ausschließlich kopierte Katalogfragen; keine eigenen Rechtsbeispiele.
Der MG-Test prüft das reale Profil 90/119, nicht eine im Test selbst erfundene Bestehensformel.
Die eigenen Essen-Grenzen werden mit der tatsächlichen Teilbewertung geprüft.
Markupparsing berücksichtigt Kommentare, Rohtext, echte Attributnamen und verschiedene
Quotes. Fehlendes Startseiten-JSON-LD und Hashes in Kommentaren, `style-src` oder
Report-Only-Headern gelten nicht als Scriptfreigabe.

Zuletzt für V40 geprüft: 49 Projekttests einschließlich acht neuer Filtertests und zwei
HTML-Erhaltungstests erfolgreich. Die Deployment-Vorprüfung führt davon 47 aus; die beiden
HTML-Integrationstests bleiben wegen ihres eigenen Vorbereitungsaufrufs separat.

Zusätzlich 63 DOM-Prüfungen erfolgreich: die bisherigen 44 UI-Vergleiche/Seiteninitialisierungen
sowie 19 neue Abläufe für direkte Merkliste, gespeicherte Antworten, Suchtreffer, Listenwechsel,
Raster-Tastatur, leere Zustände, Themenfilter und Auf-/Zuklappen. Die zusätzlichen DOM-
Prüfumgebungen sind keine Projektabhängigkeiten. Ein vollständiges öffentliches Archiv wurde
lokal akzeptiert, ein fehlendes Filtermodul und unbekannte Scripts werden abgewiesen.
Frühere PageSpeed-Werte und Browser-Sichtungen sind keine neue Messung des aktuellen Stands.

Grenzen: kein vollständiger HTML-/CSS-/Apache-Parser, keine externen Linkabrufe, keine
Prüfung von CSS-Escapes, CSS-Imports oder `srcset`. Die DOM-Simulation verwendet Ersatz für
native Dialoge, ResizeObserver, Medienabfragen, Layoutmaße und Timer. Offen bleibt eine
echte Sicht-/Tastaturprüfung in Light/Dark bei 320/768 px und Desktop, einschließlich
nativer Dialoge. Kein vollständiges WCAG-/Screenreader-Gutachten, keine neue Lighthouse-
Messung, kein durch diese lokalen Prüfungen belegtes SSH-/rsync-Deployment.

## Codekonventionen und bekannte Ausnahmen

Eine Funktion hat eine fachliche Aufgabe. Ziel: höchstens 20 Zeilen einschließlich JSDoc,
Kommentaren und Leerzeilen; keine Verdichtung zur Einhaltung einer Zahl. Mehrzeiliges
JSDoc trennt Beschreibung, Parameter und Rückgabe. Ergänzende Erklärungen verwenden `//`:
kurze rechte Kommentare innerhalb ihrer Blöcke ausrichten; längere Erklärungen und
Kommentare zu Bedingungen/Schleifen darüber. Deklarationen bleiben vor den jeweils
abhängigen Schritten; DOM-Zugriffe dürfen nicht vor ihre erforderliche Erzeugung wandern.

Für neue/betroffene Funktionsdateien gilt das Projektziel 400 Zeilen. Im unveränderten
Lern-Altbestand hat `question-view.js` noch 414 Zeilen; bei einer künftigen Bearbeitung
kontrolliert aufteilen. Datenbestände `data.js`/`essen.js` sind gesondert zu behandeln.
Äußere Script-Hüllen dienen der Isolation, ihre Fachfunktionen werden einzeln betrachtet.
CSS behält den vorgegebenen Autorenblock und Abschnittsaufbau; keine Inline-Kommentare.
CRLF für Projekttexte, LF für das Linux-Serverskript gemäß `.gitattributes`.

Aktuell dokumentierte kurze Funktionsausnahmen:

| Bereich / Datei | Funktion beziehungsweise Methode (Zeilen inklusive Dokumentation) |
| --- | --- |
| Learning / `controller.js` | `configureExamControls` (21) |
| Learning / `core.js` | `validAnswers` (22), `evaluateSections` (21) |
| Learning / `keyboard.js` | `handleTv` (25), `moveInGrid` (21) |
| Learning / `learning-view.js` | `updateNavigationButton` (22), `goTo` (23) |
| Learning / `filter-view.js` | `matchesStatus` (25) |
| Learning / `progress.js` | `import` (24) |
| Learning / `question-view.js` | `render` (21), `createImage` (21), `createInput` (22), `update` (21) |
| Learning / `results.js` | `title` (22) |
| Quality / `check-release.mjs` | `checkPaypal` (22), `checkApproval` (21) |
| Quality / `check-seo.mjs` | `scriptPolicies` (21), `pageMetadata` (23), `checkMetadata` (21) |
| Quality / `core.test.cjs` | `loadEssen` (21), `answerCounts` (21) |
| Quality / `filters.test.cjs` | `environment` (25) |
| Quality / `data-rules.mjs` | `checkIdentity` (21) |
| Quality / `learning-fixtures.cjs` | `browserScope` (22) |
| Quality / `quality-fixtures.mjs` | `fixture` (23) |
| Quality / `validate-data.mjs` | `report` (23) |
| Quality / `session.test.cjs` | Katalogschlüssel-Test (22), Prüfungsprofil-Test (21) |
| UI / `common.js` | `confirmationOptions` (22) |
| UI / `controls.js` | `buildSearch` (23), `initializeSearch` (22) |
| UI / `select-keyboard.js` | `constructor` (22), `findMatch` (21) |
| UI / `select.js` | `choose` (22) |
| UI / `shared.js` | `DetailsMotion.toggle` (22) |

## Datenladung, SEO und Veröffentlichung

Eine bedarfsgerechte Fragenladung ist geplant, aber nicht umgesetzt: `data.js` lädt weiterhin
den Gesamtbestand. Nach Quellkatalogen statt Städten trennen, weil mehrere Ortsprofile
dieselben Quellen nutzen. Essen benötigt Rhein-Erft-203 plus eigene Beispiele; Köln,
Rhein-Erft-97 und Kammern jeweils ihren Quellkatalog. Basispool/Gesamtpool müssen über ihre
bestehenden Pool-IDs aufgelöst werden. Keine vollständigen Frageobjekte für gemeinsame
Pools duplizieren; abweichende Quellenfassungen getrennt halten. Beim Import alle benötigten
Kataloge vor der Validierung bereitstellen. `connect-src 'none'` sperrt derzeit `fetch`;
JSON-Nachladen wäre eine gesonderte Änderung der Lade- und CSP-Architektur.

Metadaten stehen im Root-HTML. Bei neuen Seiten oder Domain-/Pfadänderungen auch Canonical,
OpenGraph, JSON-LD, Sitemap und robots.txt abgleichen. Prüfungsvarianten bleiben `noindex`.
Die Domain-robots.txt muss an der Domainwurzel liegen; eine vorhandene Datei wird vom
Serverskript nicht ungefragt ersetzt. FAQ-Inhalte stehen statisch in der Startseite;
Rich Results, Indexierung und Ranking werden nicht zugesichert.

Versionierte JS-/CSS-URLs werden laut vorhandener Apache-Konfiguration 30 Tage, unversionierte
einen Tag, Bilder ein Jahr gecacht; HTML bleibt `no-cache`. Geänderte URLs entsprechend
versionieren. Bildversionen liegen inzwischen in `QuestionView.createImage`, nicht in
`app.js`. Aufgabenbilder bleiben lokal, mit echten Abmessungen, responsiver Begrenzung
und ohne erfundene Ergänzungen ursprünglich abgeschnittener Zeichnungen. `.htaccess`-
Wirksamkeit, Kompression, Cache-Header und aktuelle PageSpeed-Werte am Live-Server prüfen.

Das Deployment prüft und archiviert öffentliche Originaldateien. Kein `dist`, kein Generator,
keine Minifizierung/HTML-Umformatierung. Nur der vorhandene JSON-LD-Hash in `.htaccess`
darf bei normaler Vorbereitung angepasst werden. `--rights-confirmed` dokumentiert eine
tatsächliche Betreiberfreigabe, erteilt keine Rechte. Vor dem nächsten Deployment muss
das V40-Serverskript mit der zusätzlichen Pflichtdatei `scripts/learning/filter-view.js`
installiert sein. Die V38-UI-Dateifreigaben bleiben darin erhalten.
Installation und regulärer Ablauf bleiben ausschließlich in der Deployment-Anleitung.

## Grundlagen und optionale Frageerklärungen (12.11.2026)

- `grundlagen.html` ist die alleinige Inhaltsquelle. Das bestehende Modal zeigt zunächst eine kurze Begrüßung; „Grundlagen lesen“ lädt nur den zugehörigen Inhaltsbereich in das Modal. Die HTML-Seite bleibt direkt und ohne JavaScript lesbar. Keine doppelte Pflege, kein iframe.
- `foundations.js` merkt das Schließen unter dem bestehenden Schlüssel `lhundg-foundations-dismissed-v1`. In Prüfungen, TV-Ansicht und bei gezielt angeforderten Werkzeugen erscheint keine automatische Begrüßung. Der manuelle Zugang funktioniert unabhängig vom Speicherzustand; modifizierte Linkklicks behalten den normalen Browserablauf.
- `explanations.js` enthält 27 ergänzende Texte mit dauerhaften Original-UIDs. Lösungen und Bewertungsregeln bleiben unverändert. Alle sieben Hundebilder innerhalb der ersten 100 Fragen haben Hinweise; Frage 56 vergleicht die Originalbilder 6 und 16, ohne unklare Merkmale zu erfinden.
- `question-feedback.js` trennt Quellenlösung, ergänzende Erklärung und Sichtbarkeit. Im Test werden Erklärungen erst nach Abschluss verfügbar; eine Antwortänderung verwirft die Anzeige bis zur erneuten Prüfung.
- Die Startseite verwendet einen einspaltigen Hero mit sichtbarem Warnhinweis und Abstand vor dem Lernbereich. Projektclaim und Über-Link stehen im Header; Projekthinweise öffnen ein Modal. Die Seitenleiste behält ihre farbliche Eigenständigkeit.
- Desktop-Lernraum: maximal 700 px hoch, mindestens 480 px, mit intern scrollbar erreichbaren Fragen. Kein erzwungenes Strecken einer kurzen Fragekarte. Antwortschrift und Mindestbedienflächen bleiben lesbar; keine globale Verkleinerung der Seite.
- `ModalOptions.content` erlaubt vertrauenswürdigen lokalen Projektinhalt innerhalb derselben nativen Modal- und Fokussteuerung. Ladefehler führen zur regulären Grundlagen-Seite. Die Zustandslogik wird automatisiert geprüft; die visuelle Prüfung muss vor Veröffentlichung im Zielbrowser erfolgen.
- Lokales Deploymentpaket, serverseitige Positivliste und Sitemap enthalten die neue HTML-Seite. Vor Deployment muss die installierte Serverkopie aktualisiert werden. Patchdateien werden mit CRLF geliefert.

### Korrektur der visuellen Hierarchie (12.11.2026)

- Alle Hauptnavigationen verlinken die eigenständige Grundlagen-Seite, dort mit `aria-current="page"`. Der bisherige Grundlagen-Zugang und die Startbegrüßung bleiben erhalten.
- Logo und Projektclaim stehen als zusammengehörige Headergruppe. Der Link „Über diese Lernhilfe“ nutzt das gemeinsame Modal; ohne JavaScript führt er zum bestehenden Haftungshinweis. Es gibt keinen aufklappbaren Hero-Hinweis mehr.
- Der sichtbare Warnhinweis steht direkt beim Titel-Subtext. Einspaltiger Hero und eine Trennlinie mit Abstand vor dem Trainer ersetzen die Verdichtung am Seitenanfang.
- Sidebar und Prüfungsprofil verwenden wieder die bestehenden Nav-Farbtokens in Light/Dark. Die Seitenleiste hat auf Desktop wieder 260 px Breite. Nur Such- und Filterfelder werden gezielt auf 38 px Mindesthöhe reduziert, einschließlich eigener Select-Trigger.
- Fragen, Lösungen, Grundlageninhalte und Speicherzustände werden durch diese Layoutkorrektur nicht verändert. Eine visuelle Browserprüfung ist in dieser Umgebung weiterhin nicht verfügbar.

### Navigation, Fokus und kompakte Lösungen (12.11.2026)

- Der sichtbare Linkname lautet jetzt „Haltung & Recht“; URL und bestehende Sprungziele von `hundewissen.html` bleiben erhalten.
- Seite und innere Lern-/Navigationsbereiche scrollen nativ weich. Die expliziten JS-Sprünge verwenden `auto`, damit die CSS-Präferenz und Reduced Motion gelten. Mausrad- und Touch-Eingaben werden nicht abgefangen.
- Fokusrahmen sind 2 px stark. Der Merkschalter misst 31 statt 44 px; eine geometrisch zentrierte SVG ersetzt das fontabhängige Sternzeichen.
- Bei falschen Antworten stehen die vollständigen Antworttexte der Quellenlösung direkt untereinander. Richtige Antworten werden nur kurz bestätigt. Die optionale ergänzende Erklärung bleibt an die Prüfungssperre gebunden.
- Richtige Fragen behalten eine transparente Kartenfläche; Status, Rand und Lösungsfeedback kennzeichnen das Ergebnis. Die Fragenübersicht verwendet eine schmale Scrollbar. Die visuelle Browserprüfung bleibt in dieser Umgebung offen.

### TV-Sichtbarkeit und Zustandslegende (12.11.2026)

- Die überholte Regel `body.tv-mode .hero+.wrap` wurde entfernt: Seit der Trainer unmittelbar auf den Hero folgt, blendete sie den gesamten Lernbereich aus. Im TV-Modus werden nur ausdrücklich benannte ergänzende Bereiche ausgeblendet.
- Die kompakte Symbollegende beschreibt Füllung, Statuszeichen und Merker der echten Fragenübersicht; sie enthält keine nachgebildeten Fragenbuttons.
- Aktivierte Feedback-, Merklisten- und Merkschalter sowie geöffnete/ausgewählte Select-Zustände nutzen `--accent` und `--on-accent` wie der Weiter-Button. Hover bleibt erkennbar; semantische Richtig/Falsch-Farben sind davon getrennt.
- Die Fragenkarte bleibt transparent und erhält keinen Verlauf oder Lichtsaum. Die visuelle Browserprüfung bleibt in dieser Umgebung offen.

### Lesbare Lösungsliste und reduzierte Legende (12.11.2026)

- Die Quellenlösung ist kein Aufklappbereich mehr. Bei Fehlern wird jede richtige Antwort vollständig in einer eigenen Zeile angezeigt; bei richtigen Antworten genügt „Richtig!“. „Antwort verstehen“ bleibt unabhängig davon als optionaler Lernhinweis erhalten.
- Die Legende verwendet kleine Symbole ohne nachgebildete Fragenbuttons: offener Kreis für offen, grüner gefüllter Kreis für beantwortet, offener Kreis mit Häkchen für richtig, roter gefüllter Kreis mit Kreuz für falsch und ausschließlich ein Stern für gemerkt.
- Richtige Navigationsfelder haben wieder dieselbe ungefüllte Grundfläche wie offene Felder; grüner Rahmen und Häkchen unterscheiden ihren Zustand. Bewertungsregeln und Lösungsschlüssel bleiben unverändert.


## Quellenbezogene Lernhinweise und mobile Navigation · 13.11.2026

- Ergänzende Hinweise: 66 statt 27 Einträge, ausschließlich an bestehende Original-UIDs gebunden.
  Die 39 zusätzlichen Texte erfassen die neuen Rückmeldungen bis Gesamtpool-Position 261 und
  die übrigen Fragen der übermittelten Fehlerliste. Eine rote Markierung wird nicht als
  Nachweis für fehlendes Wissen oder Unaufmerksamkeit interpretiert.
- Originalfragen, Antworten, Lösungsschlüssel, Reihenfolge und Bewertung sind unverändert.
  Der neuere Fix zur Katalogauswertung ist im zugrunde gelegten Stand bereits enthalten.
- `caution` kennzeichnet begriffliche, fachliche oder rechtliche Vorbehalte. Erst nach
  ausdrücklicher Prüfung erscheint „Antwort verstehen · Quelle beachten“; bei einem Treffer
  lautet die Rückmeldung „Richtig nach hinterlegtem Katalogschlüssel“. In laufenden Prüfungen
  bleiben Lösung und Hinweise verborgen. Antwortänderungen schließen den Hinweis weiterhin.
- `references` enthält benannte externe Fach- oder Rechtsquellen. Das bisherige `sourceUrl`
  bleibt kompatibel. Links werden als sichere DOM-Elemente erzeugt, ohne fremdes HTML.
- Prioritäre Auffälligkeiten im zugesandten 97er-Bogen (Originalnummern, keine UI-Positionen):
  24 Fertigfutter/Alleinfuttermittel; 29 autoritär; 32 Zeckenentfernung; 33 Dominanz;
  37 beantragte statt vorhandene Erlaubnis; 42 achte Lebenswoche statt über acht Wochen;
  43 Zwingerfläche ohne Körperhöhe; 55 Rangstellung; 58 Leinenruck/Schnauzengriff.
  Zusätzlich Hinweise zu 5, 7 und 27 sowie ausgewählten Formulierungen im 203er-Katalog.
- Katalogwidersprüche nennen die konkrete Fassung und Originalnummer. Keine Empfehlung
  wird als Aussage des Herausgebers ausgegeben; keine aktuelle Prüfungsverwendung behauptet.
- Prüfgrenzen: gezielte Einordnung anhand der verlinkten Fach-/Rechtsquellen, keine neue
  vollständige fachliche Prüfung aller 400 Fragen. Der zugesandte 97er-Originalbogen wurde
  nicht erneut gegen das PDF abgeglichen. Häufigkeiten, unklare Motive und feste
  Entwicklungsgrenzen werden nicht als gesicherte Tatsachen ergänzt.
- `scripts/ui/navigation.js` bündelt bis 800 px die vorhandene Hauptnavigation,
  Projekthinweise und Werkzeuge. Logo, Unterstützungsherz und Burger bleiben im geschlossenen Kopf.
  Dieselben DOM-Elemente und Ereignisbindungen werden auf Desktop zurückverwendet;
  keine zusätzlichen Kopien von Werkzeugen oder gespeicherten Menüzustände.
- Die ursprüngliche Dropdown-Ausführung wurde durch einen bildschirmfüllenden nativen
  Navigationsdialog ersetzt. Große einspaltige Links mit mindestens 64 px Höhe; bestehende
  Werkzeugbuttons bleiben zweispaltig. Eine fest sichtbare Kopfzeile bietet „Schließen ×“.
- Der native Dialog übernimmt Fokusbegrenzung und Inertheit der Hintergrundseite. Escape
  und Schließen geben den Fokus zum Burger zurück. Eine getrennte `navigation-open`-Klasse
  sperrt das Scrollen der Seite, ohne die Klassen des gemeinsamen Bestätigungsdialogs zu ändern.
  Bestehende Bestätigungs-/Informationsdialoge können über dem Menü geöffnet werden.
- Beim Desktopwechsel wird das Menü geschlossen und die Scrollsperre aufgehoben. Ein
  verspätetes natives close-Ereignis darf ein inzwischen erneut geöffnetes Menü nicht schließen.
- `styles/navigation.css` verwendet die bestehenden Tokens für beide Farbschemata. Die
  Navigation füllt 100dvh; bei kleinen Höhen scrollt ihr Inhalt, die Schließen-Leiste bleibt
  erreichbar. Safe-Area-Abstände werden berücksichtigt. Kein neues Animationsverhalten.
- Die vorhandene Server-Positivliste enthält die beiden Navigationsdateien bereits;
  für diese Folgeänderung werden keine weiteren Deploymentdateien eingeführt.
- Automatisiert: Hinweise und Prüfungssperre, Quellenlinks, Originalelemente der Navigation,
  nativer Dialogzustand, Escape, Schließen, Seitennavigation, Mobil/Desktop-Wechsel und
  verspätete close-Ereignisse. Fokusbegrenzung durch den Browser wird vom nativen Dialog
  bereitgestellt; ein echter visueller Browserlauf ist damit nicht ersetzt.
- Prüfgrenze: Die lokale Vorschau war aus dem Cloud-Browser nicht erreichbar
  (ERR_CONNECTION_REFUSED). Chromium konnte zuvor wegen gesperrter Prozess-Sockets
  nicht lokal starten. Eine visuelle Prüfung wird daher nicht als bestanden behauptet.


## Katalogwiederaufnahme und Quellenziele – 19.11.2026

- Bei einem Lernaufruf ohne `mode` nutzt `Session.restoreMode()` die vorhandene,
  personenbezogene `lhundg-overview-v1`-Zusammenfassung. Nur bekannte Lernkataloge
  mit Version 1 und passender Poolgröße werden übernommen. Position, Antworten,
  Merker und Bewertungen werden weiterhin aus den bisherigen Katalogschlüsseln
  geladen. Es entstehen keine zusätzlichen Speicherbereiche.
- Eine ausdrückliche URL-Wahl hat Vorrang, auch `mode=all`. Der Katalogwechsel
  schreibt deshalb den Modus immer ausdrücklich. Ungültige Modi oder unpassende
  Zusammenfassungen fallen auf den Gesamtpool zurück. Wiederhergestellte Modi
  werden in die bestehende URL übernommen; andere Werkzeugparameter bleiben erhalten.
- Prüfungssimulationen werden nicht aus der Katalogübersicht gestartet und
  überschreiben diese Übersicht weiterhin nicht. Die Fortsetzung einer bestehenden
  Zwischenauswertung verwendet unverändert dieselbe Sitzung und `view.resume()`.
- `bindSourceTarget()` in `page-tools.js` markiert nur vorhandene Quellenkarten,
  die zum Fragment der Seite passen. Nach dem Einfügen des gemeinsamen Headers
  wird zum Ziel gescrollt. Ein Rahmen mit vorhandenen Farb-Tokens verändert keine
  Layoutmaße und funktioniert in beiden Farbschemata.
- Die Hervorhebung bleibt beim automatischen Ankerscrollen bestehen. Zeiger-/
  Klickaktion, Mausrad, Touchscrollen oder eine Scrolltaste entfernen sie sofort.
  Nach dem Abklingen des automatischen Scrollens beendet auch ein nachfolgendes
  Scrollereignis die Markierung. Fragmentwechsel räumen alte Listener und Timer
  auf. Unbekannte oder fehlerhaft kodierte Fragmente bleiben ohne Markierung.
- Regressionen: Wiederaufnahme von Katalog/Position/Antworten, ausdrücklicher
  Gesamtpool, getrennte Personen, Prüfungstrennung, unpassende Übersichten,
  fehlende Zuordnungsbegriffe sowie Quellenrahmen bei Ankerscrollen und Bedienung.
- Lokale visuelle Browserprüfung war nicht verfügbar: Chromium konnte in der
  Ausführungsumgebung nicht starten. Die betreffenden Original-PDF-Seiten wurden
  dagegen gerendert und visuell mit den übernommenen Beschriftungen abgeglichen.


## Meine Fehler und frische Wiederholung

`learning/review.js` leitet die Sammlung ausschließlich aus vollständigen,
aktuell gültig falsch geprüften Antworten des aktiven Katalogs ab. Es gibt
keinen separaten gespeicherten Fehlerkatalog und keine Vermischung von Personen
oder Katalogständen. Offene, ungeprüfte und unvollständige Fragen zählen nicht.

Die Wiederholungsrunde hält beim Start eine feste Liste vorhandener Frageobjekte.
Die bestehende QuestionView erhält einen flüchtigen Sitzungsadapter mit leeren
Antwort- und Bewertungsmengen. Nur vollständige, ausdrücklich geprüfte Antworten
werden in den Originalstand übernommen. Spätere ungeprüfte Änderungen bleiben
Entwürfe; die zuletzt gespeicherte Bewertung bleibt erhalten. Reload, Abbrechen,
Profil-/Katalogwechsel und bestätigter Import verwerfen solche Entwürfe.

Die Sammlung schrumpft nach einem richtigen neuen Prüfergebnis; die aktive
Runde behält ihre Reihenfolge. Nach Abschluss zeigt sie richtige und noch nicht
geprüfte Versuche. Merker bleiben an den Originalkatalog gebunden. Historische
Prüfungssimulationen bieten Fehleransicht, aber keine überschreibende Wiederholung.

Die neue Datei `review.js` muss in der Server-Positivliste freigegeben sein.

Der Einstieg „Meine Fehler“ zeigt zuerst zwei Wahlmöglichkeiten, ohne Fragen
oder Lösungen zu rendern: „Fehler ansehen“ und „Fehler üben“. Nach der Wahl bleibt
eine kompakte Modusleiste mit „Auswahl ändern“; die doppelte Trefferzusammenfassung
entfällt. Ein leeres Fehlerarchiv bietet keine startbare Übung an.

Sofort-Feedback bleibt vor und während der Runde über den vorhandenen Schalter
bedienbar und verwendet dieselbe gespeicherte Präferenz wie im übrigen Lernbereich.
Bei „An“ gibt es Einzelprüfung. Bei „Aus“ prüft „Runde auswerten“ im Footer nur
vollständige neue Versuche. Offene oder unvollständige Entwürfe überschreiben den
Originalstand nicht. Erst nach der ausdrücklichen Auswertung werden Lösungen
und Erklärungen gezeigt. „Runde beenden“ verwirft weiterhin ungeprüfte Entwürfe;
eine Katalogauswertung wird innerhalb der Runde nicht ausgelöst.

Die Layout-Regressionsprüfungen verwenden die Browser-Includes (`data-layout-src`)
statt der früheren SSI-Anweisungen. Sie prüfen die tatsächlichen Vorlagenreferenzen,
Landmarks, Trainercontrols und zentrale Vorlagenänderungen. Die Include-Tests
führen zusätzlich die Navigationslogik für alle Routen aus. Beide Testsuiten
gehören zur Deployment-Vorprüfung. Es handelt sich um Struktur- und
Funktionsprüfungen, nicht um visuelle Browsertests.

## Redaktion der Frageerklärungen (20.11.2026)

Alle 215 vorhandenen Erklärungen wurden anhand ihrer konkreten Frage, Antwortmöglichkeiten und unveränderten Schlüssel neu formuliert. Sie beginnen mit der verlangten Auswahl (bei der Zuordnung mit den verlangten Paaren), erklären entscheidende Verneinungen, Einschränkungen oder Antwortunterschiede und verwenden einfache Sprache. Sie behaupten keine einheitliche Bewertungslogik verschiedener Kataloge. Wiederholte allgemeine Vorbehalte entfallen; konkrete Katalogkollisionen und notwendige Sicherheitsgrenzen bleiben kenntlich. Bestehende Quellenlinks und Originalbildvergleiche bleiben erhalten.

`QuestionFeedback.explanationText` setzt einzelne Antwortbuchstaben als `strong`, ohne HTML oder Markdown aus den Daten zu interpretieren. Der Erklärungstext steht vor ergänzenden Kataloghinweisen. Die bisherige Freigabe erst nach Prüfung bleibt unverändert; im laufenden Test erscheinen keine Hinweise. `WORDING_AUDIT.json` enthält weiterhin den ursprünglichen Nachweis für 400 Fragen und zusätzlich den Redaktionsstand dieser 215 Erklärungen. Das ist keine Änderung amtlicher Fragen oder Lösungsschlüssel und keine Bestätigung der heutigen Verwendung einzelner Fassungen.

## Gezielte Ergänzungen zu Erklärungen und Zuordnungsbildern (20.11.2026)

- Der Bestand umfasst jetzt 221 Erklärungen: ergänzt wurden 291, 295, 300, 301, 302 und 303; vorhandene Texte zu 161, 181, 208/347, 216/217, 227, 260, 306, 356, 375 und 388 wurden konkretisiert. Zusatzwissen ist als eigener Abschnitt hinter der Testantwort gekennzeichnet und bleibt zusammen mit der Erklärung bis zur ausdrücklichen Prüfung verborgen.
- Die mitgelieferten Original-Lösungsteile wurden erneut gelesen: Rhein-Erft 97, Frage 5 = A+C, Frage 13 = A2/B5/C3/D1/E4, Frage 27 = B; Köln A1 = B+C, A7 = A+B, A8 = A+C, B2 = A+C, B13 = B. Die öffentliche Kölner Fassung 05/2019 bleibt eine andere Referenz und wird nicht als identische Vorlage verwendet. Originalfragen und Schlüssel wurden nicht verändert.
- 208/347: Stolperstelle im Schlüssel, keine belegte Absicht einer Fangfrage. Die AVA belegt die frühe sensible Phase und fortgesetztes Lernen, aber keine Erklärung für exakt 6–9 Monate als zusätzliche Schlüsselantwort. Daraus wird keine Regel gegen frühe Kontakte oder ein auf das erste Jahr begrenztes Lernen abgeleitet.
- 161: Beispiele A–C aus den FCI-Standards zu Border Collie, Kangal und Beagle. D anhand Puurunen et al. 2020 (DOI 10.1038/s41598-020-60546-w), erläutert durch die Universität Helsinki: soziale Ängstlichkeit gegenüber fremden Menschen/Hunden, keine Verallgemeinerung auf sämtliche Hüte- oder Herdenschutzhunde. Die Befragung zeigt Zusammenhänge; sie beweist für den einzelnen Hund keine genetische Ursache.
- 181/375: Erregerarten, typische Übertragung und wenige Krankheitsmerkmale anhand ESCCAP. Keine individuellen Diagnosen, Behandlungsvorgaben oder Gleichsetzung von Herkunft und Infektion. FSME bleibt in 375 fachlich als mögliche Zeckeninfektion benannt, obwohl der Katalog nur C zählt.
- 227: A bleibt Testlösung. Die Deutung als geeignetes Alleinfuttermittel wird ausdrücklich als redaktionelle Lesart benannt. LGL-Untersuchungsergebnisse werden nicht zur pauschalen Ablehnung aller Fertigfutter verallgemeinert. Die Empfehlung zur individuellen Beratung ist als Empfehlung gekennzeichnet; als Fachangebot ist das Institut für Tierernährung der TiHo Hannover verlinkt. Keine Bewertung einzelner Produkte oder Fütterungsformen.
- 217/300/388: Amtliche Grundlagen wurden geprüft und direkt verlinkt (StGB § 229, BGB § 833, OWiG § 117, TierSchG § 2, TierSchHuV § 2 sowie LHundG NRW §§ 1, 4 und 9). Bei 388 wird das Verpaarungsverbot von der katalogeigenen Tagesfrist und tierärztlichen Maßnahmen getrennt. 301 ist keine Rechtsfrage; Nackenhaare können Erregung zeigen, der Katalog verlangt dennoch nur Ohren und Rute. Fachliche Einordnung über Merck Veterinary Manual und VCA, ohne den Schlüssel umzuschreiben.
- 260/311: Beide nahezu gleichen Fragen verlangen nur D wegen „hauptsächlich“. 230/356: Beide nennen B; im Gesamtpool findet sich kein gegenteiliger Schlüssel zur gesamten Dauer der Läufigkeit.
- Alle fünf bildgestützten Zuordnungsfragen erhalten nach der Prüfung eine konkrete Bildhilfe. Die unveränderten Bilder wurden einzeln angesehen. Bei Rhein-Erft 13 sind in 2–5 nur Hinterkörper dargestellt; weder Bewegung noch nicht sichtbare Ohren werden ergänzt.
- `question-card--mapping-visual` markiert ausschließlich Zuordnungen mit Bild. Ab 640 px Viewporthöhe bleibt deren Bildbereich beim Scrollen haften; sehr flache Ansichten behalten den Dokumentfluss. Rhein-Erft 13 wächst von 160 auf 208 px Zielhöhe (30 %), responsive Breite und Bildhöhen begrenzen es bei Platzmangel. Antwortfelder und deren Bewertung bleiben unverändert. Kölner A2 behält seine bereits vergrößerte Zielhöhe. Tastaturziele erhalten Abstand zum haftenden Bild.

Validierte Webquellen sind jeweils bei den Erklärungen verlinkt; Recherche- und Redaktionsstand 20.11.2026. Das Zusatzwissen ist keine Bestätigung einer aktuellen amtlichen Prüfungsverwendung der bereitgestellten Fassungen.

## Deutschsprachige, gezielte Quellen in Frageerklärungen (20.11.2026)

Alle 221 Erklärungen wurden auf Notwendigkeit und Sprache ihrer sichtbaren Verweise geprüft. Bei 10 und 15 sowie weiteren reinen Wortlauthilfen entfallen externe Links. Eigene Beobachtungen der unveränderten Zuordnungszeichnungen bleiben als Bildhilfe kenntlich und benötigen keinen allgemeinen Fremdlink; die Originalherkunft steht weiterhin an der Frage. Rechtliche Grundlagen, konkrete medizinische Einordnungen und fachliches Zusatzwissen behalten passende Belege. 50 Erklärungen verlinken nun 35 unterschiedliche deutschsprachige Zielseiten.

Englische Verweise auf Dogs Trust, AVSAB, Merck/VCA, RSPCA, AVA, BVA, Wiley, PubMed, das US-Militärhandbuch und die englische Helsinki-Meldung entfallen in der Laufzeitdatei. Die Beispiele in 161 verlinken die geprüften deutschen FCI-Fassungen für Border Collie und Kangal, das deutsche VDH-Porträt des Beagles sowie die deutschsprachige Studien-Einordnung des Ethologen Prof. Dr. Ádám Miklósi in DER HUND. Die deutsche FCI-Beagle-Datei ist derzeit nicht abrufbar und wird deshalb nicht verlinkt.

208/347 beziehen sich nun auf den deutschen VDH-Ratgeber: Dieser beschreibt die frühe Phase ab der vierten bis zur 12./14. Woche, erklärt aber nicht die zusätzliche Schlüsselantwort 6–9 Monate. Der Text wurde entsprechend angepasst; die Abweichung zur Altersgrenze des Katalogs wird nicht versteckt. Für 230/356 ersetzt die deutsche Tierklinik-Seite der FU Berlin das englische Handbuch; die individuelle Schwankung bleibt klar. 301/306 nutzen eine deutschsprachige Einordnung von VIER PFOTEN, 81 AniCura, 178 die TiHo Hannover und 249/360 einen konkreten Fallbericht der Tierklinik München. Es wurden keine neuen Behandlungsempfehlungen oder Lösungsschlüssel eingeführt.

`WORDING_AUDIT.json.sourceReview` dokumentiert die Auswahl pro betroffener Frage und die geprüften deutschsprachigen Ziel-URLs. Ein Regressionstest lässt in den Erklärungen nur diese geprüften URLs zu; ein deutscher Linktitel allein reicht nicht, um einen neuen fremdsprachigen Verweis einzuführen. Der Test ersetzt keine erneute Sichtprüfung, falls ein Herausgeber seine Zielseite später verändert.
