# Hunde-Sachkundetrainer NRW

Kostenlose unabhängige Lernhilfe für den Sachkundenachweis nach dem Landeshundegesetz NRW.
Statisches HTML, CSS und JavaScript; keine Anmeldung, Werbung, Tracking oder externen Fonts.
Entwicklung und Design: Benjamin Bennewitz **[B²]**.
Website: https://hunde-sachkundetrainer.de/nrw/.

## Projektstruktur

| Pfad | Aufgabe |
| --- | --- |
| `*.html`, `templates/` | Maßgebliche Seiten, Metadaten und gemeinsame Layoutfragmente |
| `hundeatlas/` | Statische, einzeln indexierbare Rasseprofile |
| `styles/` | Design-Tokens, Komponenten, responsive Layouts und A11y |
| `scripts/learning/`, `scripts/ui/` | Trainer, Fragen, Profile, Bewertung und gemeinsame UI |
| `scripts/quality/` | Automatisierte Prüfungen |
| `scripts/site-config.js` | Zentrale Laufzeit- und Release-Konfiguration |
| `assets/public/` | Versionierte öffentliche Ressourcen |
| `assets/svgs/` | Lokal benötigte, von Git ausgenommene Frage-/Quellenbilder |
| `deployment/` | Windows-CMD, Linux-Serverskript und Anleitung |
| `docs/` | Pflege, Herkunft und Auditnachweise |

## Lokal entwickeln und prüfen

Node.js ab Version 20 und moderner Browser. Statischen HTTP-Server (z. B. VS Code Live Server)
verwenden, nicht `file://`. Kein npm-Install oder Build erforderlich. Ein Git-Clone enthält nicht
alle ausgeschlossenen Bildressourcen; diese müssen vor einer vollständigen Prüfung bereitliegen.

```cmd
node scripts\quality\run-tests.mjs
```

Der separate Prüfeinstieg umfasst die schreibfreie Daten-, Pfad- und SEO-Prüfung sowie alle
Regressionstests einschließlich HTML-Erhaltung. Mit `--verbose` erscheinen die einzelnen
Testergebnisse und die technischen Prüfdetails. Die schnelle technische Vorprüfung ohne
Regressionstests ist mit `node scripts/prepare-deployment.mjs --check-only` verfügbar.
Optional den gespeicherten Prüfbericht bewusst aktualisieren:

```cmd
node scripts\quality\validate-data.mjs --write-report
```

Das bestätigt keine erneute Rechtsprüfung oder Freigabe fremder Inhalte.

## Pflege und Veröffentlichung

Inhalte direkt im HTML, Trainerdaten in den bestehenden Lernmodulen pflegen. Gemeinsame Layouts
in `templates/`. IDs, Speicherschlüssel und dokumentierte Originalschlüssel nicht beiläufig ändern.
Die Domain und der Landespfad stehen in `scripts/site-config.js`; Umgebungsüberschreibungen
`LHUNDG_ORIGIN` und `LHUNDG_BASE_PATH` gelten für Prüfwerkzeuge, ändern aber keine HTML-Inhalte.
Keine Minifizierung, kein dist-Ordner. Freiwillige Unterstützung über lokales PayPal-Zeichen,
kein Zahlungs-SDK; alle Lernfunktionen bleiben kostenlos. Das PayPal-Icon stammt aus Font Awesome
Free 6.7.2 (Fonticons, Inc., [CC BY 4.0](https://fontawesome.com/license/free)).

## Dokumentation

- [DEVELOPMENT.md](docs/DEVELOPMENT.md) – Architektur, Bedienung, Konventionen und Prüfungen.
- [EDITORIAL_NOTES.md](docs/EDITORIAL_NOTES.md) – Redaktion, Fragenpool, Dubletten und fachliche Hinweise.
- [PRUEFUNGSZUORDNUNG.md](docs/PRUEFUNGSZUORDNUNG.md) – Prüfungsbedingungen, Quellen und Übungsannahmen.
- [TRAVEL_NOTES.md](docs/TRAVEL_NOTES.md) – Reisehinweise und offene Quellenprüfungen.
- [LEGACY.md](docs/LEGACY.md) – Historische Quellen- und Entscheidungsnachweise.
- `QUESTION_AUDIT.json`, `WORDING_AUDIT.json`, `validation.json` – Maschinenlesbare Prüfgrundlagen.
- [Deployment-Anleitung](deployment/README.md) – Serverinstallation, Vorprüfung und Veröffentlichung.

Dokumentation bei relevanten Änderungen an der zuständigen Stelle aktualisieren. Keine parallelen
Versionschroniken pflegen; Git dokumentiert den Änderungsverlauf.
