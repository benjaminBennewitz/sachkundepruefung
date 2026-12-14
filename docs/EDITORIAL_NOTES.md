# Redaktion, Fragenpool und fachliche Pflege

Stand: 11.12.2026 · Benjamin Bennewitz [B²].
Prüfungsgerecht lernen, fachlich richtig verstehen. Der Trainer ist eine unabhängige Lernhilfe,
keine Rechtsberatung, amtliche Prüfung, Bescheinigung oder Bestehensgarantie.

## Verbindliche Redaktionsregeln

- Frage, alle Antwortmöglichkeiten, dokumentierten Originalschlüssel, Erklärung, Quellen und
  gegebenenfalls das Schaubild als Einheit prüfen. Nicht nur beanstandete Einzelwörter ändern.
- Einfache, natürliche Alltagssprache für Erwachsene auf dem Niveau der Sekundarstufe I;
  kurze Sätze, realistische Situationen, keine künstlichen Fangfragen oder erzwungenen Synonyme.
  Geläufige Begriffe wie Chip, Zwinger und Impfpass erhalten. Prüfungsrelevante Fachbegriffe
  (Sachkunde, Zuverlässigkeit, Haltungserlaubnis, Ordnungswidrigkeitenrecht) nicht wegumschreiben,
  sondern erklären. Impfpass und EU-Heimtierausweis rechtlich nicht gleichsetzen.
- Aussagegehalt und dokumentierte Originalbewertung erhalten. Richtig bewertete Antworten nicht
  unnötig pauschal formulieren und anschließend in der Erklärung entkräften. Sinngleiche Präzisierung
  ist möglich, wenn alle ursprünglichen Aussagen und der Schlüssel erhalten bleiben. Falsche Optionen
  müssen falsch bleiben. Eine reine Übertragungskorrektur gegenüber dem Original belegen.
- Tatsächlich falsche oder veraltete Originalschlüssel nicht eigenmächtig ersetzen. Erwartete
  Prüfungsantwort und aktuelles Fach-/Rechtswissen unter „Antwort verstehen“ klar unterscheiden.
  Keinen unbelegten Herausgeberwillen unterstellen. Zusatzwissen ist keine neue Prüfungsfrage.
- Rechtsfragen benötigen eine konkrete Originalkatalogreferenz. Rechtsgrundlagen allein reichen
  nicht für neue eigene Aufgaben. Bei fachlichen Änderungen aktuelle amtliche Quellen prüfen.
- Erklärungstexte vermitteln Bedeutung, Zusammenhänge und angemessenes Verhalten. Nicht lediglich
  Merkmale und Antworttexte wiederholen. Keine Katalognamen/Originalnummern im sichtbaren Lerntext;
  verwandte Fragen über zentrale IDs verlinken. Fachliche Quellen dezent direkt verlinken.
- Sichtbare Merkmale beschreiben, Bedeutung im Gesamtbild einordnen. Ohren, Rute, Körper und Maul
  gezielt markieren, sofern sichtbar und relevant. Keine sichere Gefühlsdiagnose allein anhand
  eines Körpersignals. Fragestellungen sollen die zu erkennenden Signale nicht vorwegnehmen.

## Gemeinsamer Fragenpool

Aktive Auswahl in `scripts/learning/regional-packs.js` (`learningQuestionIds`), Aliasgruppen in
`data.js` (`LHUNDG_QUESTION_GROUPS`), Quellenreferenzen in `sourceReferences`.
Original-ID, UID, Originalnummer, Quellenkennung und vorhandene Seitenangabe bleiben nachvollziehbar.
Alle Themen greifen auf den gemeinsamen Lernpool zu, unabhängig vom Sachkundenachweis.
Verhalten, Erziehung, Haltung und Pflege, Gesundheit und Recht sind Mehrfachzuordnungen;
Schaubilder sind ein zusätzlicher Filter. Die regionalen Kataloge dienen der Herkunft und Testauswahl.

Stand nach der Rechtsbereinigung: 531 Lernfragen, darunter 80 Rechtsfragen, 15 Schaubildfragen;
22 Testprofile (Stand 14.12.2026). Diese Zahlen sind eine datierte Bestandsaufnahme; die Laufzeitdaten sind maßgeblich.
Die zwei eigenen Nicht-Rechtsfragen 5001/5002 sind noch nicht Gegenstand der Quellenbereinigung.
Der vollständige fachliche und semantische Einzelabgleich der übrigen Themen ist offen.

## Dubletten und Varianten

Eine Dublette vermittelt denselben konkreten Lerninhalt mit gleichwertigen Antwortmöglichkeiten
und Bewertungsregeln. Ähnliche Fragen zu unterschiedlichen Situationen (z. B. Jogger und
Fußgänger) bleiben eigenständig. Abweichende Antworten oder Schlüssel müssen einzeln geprüft werden;
abweichend bewertete Originalvarianten grundsätzlich nicht zusammenführen. Bereits historisch
zusammengeführte widersprüchliche Schaubildschlüssel (z. B. ID 1021/2007) gesondert nachprüfen,
statt daraus eine allgemeine Freigaberegel abzuleiten. Vollständigere Bildaufgaben können verkürzte
Fassungen ersetzen, wenn kein Lerninhalt verloren geht. Alle Quellenreferenzen und alte Alias-IDs
erhalten. Keine automatische semantische Zusammenlegung allein aufgrund ähnlichen Wortlauts.

`questionGroupId`/`uniqueQuestionGroups` und `examVariantGroups` verhindern gemeinsame Ziehung
bestätigter Varianten, auch beim Wiederherstellen von Prüfungsfolgen. Jede Änderung muss die
Fragenzahl, Teilquoten und Pflichtgruppen aller Testprofile erhalten. Merker werden auf zentrale IDs
übertragen; Lernantworten nur bei eindeutiger Übereinstimmung. Siehe [DEVELOPMENT.md](DEVELOPMENT.md).

## Fachliche Besonderheiten und offene Prüfungen

- ID 766967669 / 2592664377: historisches Zuchtverbot; amtliche Anlage 2000 und dokumentierte
  Quellenschlüssel unterscheiden sich. Erwartete Auswahl erhalten, rechtliche Abweichung erklären.
- ID 1285984317: pauschale Aussagen zu Kraft, Beißhemmung und Schmerzempfindlichkeit sind
  keine wissenschaftlich belastbare Individualdiagnose; rechtliche Einstufung davon trennen.
- ID 1043: erwartete Zwingergröße beim Rottweiler; tatsächlich ist die Schulterhöhe entscheidend.
- ID 1037: Original nennt beantragte Erlaubnis; rechtlicher Unterschied zur erteilten Erlaubnis
  unter „Antwort verstehen“. ID 35: Chip, Registrierung und Halterzuordnung nicht gleichsetzen.
- ID 3800276647: § 10 allein begründet kein Zuchtverbot. Bei § 3 Paarung vorbeugend verhindern,
  nicht während des Hängens gewaltsam trennen; bei unbeabsichtigter Paarung tierärztlichen Rat suchen.
- ID 75/2055: Rückenlage kann je nach Kontext Beschwichtigung oder Entspannung ausdrücken;
  im konkreten Schaubild ID 75 keine Einladung zum Kraulen.
- ID 6/16/56: defensive Drohung, Angst und Erregung anhand des Gesamtbilds erklären, nicht anhand
  der Rute allein. Statische Zeichnungen erlauben keine zweifelsfreie Unterscheidung.
- ID 2008 und 2543630663: bewusst getrennte Vier-/Fünf-Antworten-Varianten, nicht gemeinsam im Test.
- Noch zu prüfen: ältere Umformulierungen ID 1006/2106, vollständiger Originalwortlaut aller
  verfügbaren Rechtsquellen und die früher zusammengeführten abweichenden Quellenfassungen.

## Quellen und Nachweise

Quellenobjekte und hinterlegte Links in den Daten pflegen. Die Quelle und ihre Nutzungserlaubnis
sind getrennte Fragen; öffentliche Abrufbarkeit ist keine Freigabe. Schriftliche Bestätigungen
beim Betreiber aufbewahren. Originale direkt beim Herausgeber verlinken, nicht als eigene Downloads.
Die regionale Prüfungsgrundlage und Annahmen stehen in [PRUEFUNGSZUORDNUNG.md](PRUEFUNGSZUORDNUNG.md),
Reisequellen in [TRAVEL_NOTES.md](TRAVEL_NOTES.md). Historische Abgleiche und Korrekturen:
[LEGACY.md](LEGACY.md). `WORDING_AUDIT.json`, `QUESTION_AUDIT.json` und `validation.json` sind
maschinelle Nachweise, kein Ersatz für die Originalunterlagen. Nicht unkontrolliert löschen.

### Fachliche Grundlagen (bisheriger Abgleich)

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

Bei einer neuen fachlichen Änderung die maßgebliche aktuelle Fassung prüfen. Historische
Quellenstände und deren Grenzen nicht als neue Vollprüfung ausgeben. Die letzte vollständige
sprachliche Sichtung der 80 Rechtsfragen belegt nicht den erneuten Wortlautvergleich aller Original-PDFs.
