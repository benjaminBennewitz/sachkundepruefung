/* scripts/ui/release.js */

/**
 * @file Versionierte Neuigkeiten im gemeinsamen Dialog.
 * @description Zeigt aktuelle Neuigkeiten mit Historie und speichert ausschließlich die zuletzt gesehene Version.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

(ui => {
  const storageKey = 'lhundg-release-seen';
  const releases = Object.freeze([{
    version: '2026.12.17',
    date: '17. Dezember 2026',
    title: 'Neues Design. Dein Lernbereich. Dein Companion.',
    message: 'Der Trainer wurde umfassend überarbeitet. Entdecke deinen neuen Lernbereich, deinen persönlichen Lernbegleiter und den direkten Rassenvergleich im Hundeatlas.',
    features: [
      ['Neues Design.', 'Eine überarbeitete Oberfläche mit klareren Strukturen und besserer Orientierung begleitet dich durch den Trainer.'],
      ['Dein neuer Lernbereich.', 'Lernprofile, Fragenübersicht, Suche und Filter helfen dir, gezielt zu lernen. Mit dem Ruhemodus kannst du dich ganz auf die Fragen konzentrieren.'],
      ['Dein persönlicher Companion.', 'Dein Lernbegleiter erklärt dir die Bedienung und reagiert auf deine Antworten. Seine Reaktionen kannst du beim Lernen auch stummschalten.'],
      ['Hunderassen direkt vergleichen.', 'Vergleiche bis zu drei Rassen anhand einheitlicher Eigenschaftsskalen und entdecke ihre Gemeinsamkeiten und Unterschiede. Die Skalen dienen der Orientierung.']
    ]
  }, {
    version: '2026.12.16.2',
    date: '16. Dezember 2026',
    title: '35 Rassen. Ein Atlas für alle Hundefreunde.',
    message: 'Der Hundeatlas umfasst jetzt 35 Rasseprofile. Lerne kleine, mittelgroße und große Hunde kennen und entdecke ihre Unterschiede.',
    features: [
      ['21 weitere Rasseprofile.', 'Vom Chihuahua und Dackel über Golden Retriever und Border Collie bis zur Deutschen Dogge und zum Irischen Wolfshund.'],
      ['Aussehen und Größe vergleichen.', 'Alle Rassen sind mit drei Bildperspektiven, anatomischen Hinweisen und einheitlichen Eigenschaftsskalen ausgestattet.'],
      ['Alltag besser verstehen.', 'Informationen zu Fell, Kälte, Hitze, Gesundheit und passender Ausstattung helfen bei der Vorbereitung auf das Zusammenleben.'],
      ['Besondere Regeln in NRW.', 'Entdecke in jedem Profil, welche Auflagen für den einzelnen Hund gelten können. Die 20/40-Regel ist von der Rasseliste getrennt.'],
      ['Wissen vertiefen.', 'Passende Links zu vorhandenen Sachkundefragen führen direkt zurück in den Trainer.']
    ]
  }, {
    version: '2026.12.16',
    date: '16. Dezember 2026',
    title: '14 Rassen. Mehr Wissen für den Alltag.',
    message: 'Der Hundeatlas ist gewachsen: Entdecke neun weitere Hunderassen und finde praktische Hinweise für die Haltung im Alltag.',
    features: [
      ['Alle 14 gesetzlich genannten Rassen.', 'Der Atlas enthält jetzt alle im Landeshundegesetz NRW nach Rasse benannten Hunde. Die besonderen Auflagen findest du in den jeweiligen Profilen; der Atlas bleibt ein allgemeiner Wissensbereich.'],
      ['Neun weitere Rasseprofile.', 'American Pit Bull Terrier, Bullterrier, American Bulldog, Alano Español, Mastiff, Mastín Español, Mastino Napoletano, Fila Brasileiro und Tosa Inu ergänzen die bisherigen fünf Profile.'],
      ['Fell, Sommer und Winter.', 'Erfahre, wie das Fell aufgebaut ist, wann ein Hund Schutz vor Kälte oder Hitze braucht und welche Ausstattung seinen Alltag erleichtern kann.'],
      ['Größen realistisch vergleichen.', 'Gibt ein Rassestandard nur Mindestmaße vor, zeigen wir diese anstelle erfundener Größen- oder Gewichtsgrenzen. Den Größenvergleich kannst du frei einstellen.'],
      ['Unterschiede entdecken.', 'Alle Profile bieten drei Bildperspektiven, anatomische Markierungen, einheitliche Skalen und passende Links zu Sachkundefragen.']
    ]
  }, {
    version: '2026.12.15.2',
    date: '15. Dezember 2026',
    title: 'Entdecke den Hundeatlas.',
    message: 'Hunderassen kennenlernen, Unterschiede entdecken und Wissen vertiefen: Der neue Hundeatlas ist da. Er wächst Schritt für Schritt – kostenlos, ohne Werbung und ohne Anmeldung.',
    features: [
      ['Fünf Rassen zum Entdecken.', 'Rottweiler, American Staffordshire Terrier, Dogo Argentino, Staffordshire Bullterrier und Bullmastiff bilden den Anfang. Steckbriefe und Registerkarten bündeln Aussehen, Haltung, Gesundheit und typische Eigenschaften.'],
      ['Hunde aus drei Perspektiven.', 'Eigene KI-generierte Rasseillustrationen zeigen Vorder-, Seiten- und Rückansicht. Vergrößere die Bilder oder blende anatomische Merkmale ein. Die Bilder dienen der Orientierung.'],
      ['Eigenschaften auf einen Blick.', 'Einheitliche fünfstufige Skalen zeigen beispielsweise Bewegungsbedarf, Fellpflege und Beschäftigung. Sie sind redaktionelle Einschätzungen, keine Vorhersage für einzelne Hunde.'],
      ['Wie groß ist ein Hund wirklich?', 'Stelle deine Körpergröße und die Widerristhöhe eines Hundes ein. Zwei maßstabsgerechte Silhouetten machen den Unterschied sichtbar.'],
      ['Wissen direkt anwenden.', 'In den Profilen findest du Hinweise zur Haltung in NRW und passende Links zu Sachkundefragen. Der Atlas selbst ist ein allgemeiner Wissensbereich.']
    ]
  }, {
    version: '2026.12.15',
    date: '15. Dezember 2026',
    title: 'Dein Wissen. Dein Test. Dein nächster Schritt.',
    message: 'Mit freien Übungstests und einer verbesserten Nutzerführung entscheidest du selbst, wie du dein Wissen vertiefst und überprüfst.',
    features: [
      ['Lass dich überraschen.', 'Der neue Zufallstest stellt dir 30 bis 50 Fragen aus allen Themengebieten zusammen. Das Zeitlimit richtet sich nach der Fragenanzahl. Mit mindestens 75 % erreichst du das Übungsziel.'],
      ['Erstelle deinen eigenen Übungstest.', 'Wähle deinen Testnamen, deine Themengebiete, die Fragenanzahl, die Bestehensgrenze und auf Wunsch ein Zeitlimit mit eigener Dauer. Persönliche Testvorlagen kannst du speichern, bearbeiten und erneut mit einer neuen Fragenauswahl starten.'],
      ['Deine Testergebnisse im Griff.', 'Auf der Startseite kannst du einzelne Testergebnisse oder den gesamten Prüfungsverlauf löschen und Tests wiederholen. Dein Lernfortschritt bleibt dabei erhalten.'],
      ['Klarere Wege durch den Test.', 'Freie und vorgefertigte Testreihen sind deutlich voneinander getrennt. Du kannst einen laufenden Test gezielt abbrechen. Die Auswertung konzentriert sich auf deinen aktuellen Versuch und bietet direkte Wege zu den Testfragen, Lernkatalogen und der Ergebnisübersicht.'],
      ['Am Katalogende geht es weiter.', 'Dein Lernstand zeigt dir, welche Fragen noch offen, ungeprüft oder falsch sind. Passende Folgeaktionen helfen dir beim Weiterlernen – oder du startest einen eigenen Übungstest mit dem aktuellen Themengebiet.']
    ]
  }, {
    version: '2026.12.10',
    date: '10. Dezember 2026',
    title: 'Neues Design. Mehr Orientierung. Noch mehr Möglichkeiten zum Üben.',
    message: 'Der Trainer wurde umfassend weiterentwickelt. Du findest Lerninhalte, Prüfungsinformationen und Quellen jetzt schneller – weiterhin kostenlos und ohne Anmeldung.',
    features: [
      ['Ein frischer Auftritt.', 'Neue Typografie, persönliche Bildkompositionen, klarere Farben, eigenständige Katalogkarten und spürbares Feedback bei Buttons und Navigation. Auch das mobile Menü ist übersichtlicher.'],
      ['Weniger scrollen, gezielter nachlesen.', 'Registerkarten bündeln die Inhalte unter Grundlagen, Gut zu wissen, Haltung & Recht und Quellen. Vergleiche bleiben auf dem Handy lesbar; die bisherigen Direktlinks funktionieren weiterhin.'],
      ['Dein Lernplatz auf einen Blick.', 'Die Startseite bietet einen klareren Einstieg in die Themenkataloge, Prüfungssimulationen und deinen persönlichen Lernfortschritt.'],
      ['Neue regionale Prüfungssimulationen.', 'Solingen, Oberhausen, Rhein-Kreis Neuss und Rhein-Sieg-Kreis sind hinzugekommen. Die Angaben für Paderborn wurden präzisiert. Die Übungen orientieren sich an regionalen Auskünften, sind aber keine amtlichen Prüfungen.'],
      ['587 Lernfragen und 20 Prüfungssimulationen.', 'Alle bisherigen Quellen einschließlich der Kammerfragen und der eigenen Rechtsbeispiele sind im gemeinsamen Lernpool berücksichtigt. Bestätigte Dubletten teilen eine zentrale Fragen-ID. Bei der Vorbereitung helfen aktualisierte Hinweise zu Sachkunde, Wesenstest, Haltungserlaubnis und Rechtsgrundlagen.']
    ]
  }, {
    version: '2026.12.07.2',
    date: '7. Dezember 2026',
    title: 'Neue Hundebilder und mehr Überblick über deinen Lernfortschritt.',
    message: 'Beim Lernen kannst du Merkmale direkt am Bild einblenden. Auf der Startseite findest du jetzt deine Katalogstände und Testverläufe.',
    features: [
      ['Zwölf neu gezeichnete Aufgabenbilder.', 'Die Illustrationen sind als skalierbare SVGs eingebunden. Auch beim Vergrößern bleiben die Linien scharf.'],
      ['Körpersprache Schritt für Schritt erkennen.', 'Über „Merkmale anzeigen“ am Bild markieren Kreise nacheinander zum Beispiel Ohren, Lefzen und Rute. Die Erklärung steht am Desktop neben dem Bild und auf dem Handy darunter.'],
      ['Testversuche vergleichen.', 'Auf der Startseite siehst du pro Testreihe dein letztes Ergebnis, deinen Bestwert und bei mehreren Versuchen deinen Verlauf.'],
      ['Alle begonnenen Lernkataloge im Blick.', 'Die Startseite zeigt den Fortschritt für jeden begonnenen Katalog deines Profils. Von jeder Karte kannst du direkt weiterlernen.'],
      ['Neue Übung für den Kreis Minden-Lübbecke.', 'Die Simulation umfasst 50 Fragen, von denen mindestens 35 vollständig richtig beantwortet werden müssen.']
    ]
  }, {
    version: '2026.12.07',
    date: '7. Dezember 2026',
    title: 'Neue Aachen-Simulation und sieben neu illustrierte Hundeposen.',
    message: 'Die neue Simulation orientiert sich an den Prüfungsangaben der StädteRegion Aachen.',
    features: [
      ['50 Fragen für Aachen.', 'Mit mindestens 35 vollständig richtigen Antworten bestehst du die Übung. Die Fragen werden für jeden neuen Durchlauf gemischt.'],
      ['Weitere örtliche Prüfungsangaben.', 'Unter „Haltung & Recht“ findest du Angaben zu Düren, Paderborn und Münster. In Münster werden ausschließlich Single-Choice-Fragen gestellt.'],
      ['Sieben neue Einzelillustrationen.', 'Die Hundeposen zur Körpersprache sind als skalierbare Zeichnungen im Trainer hinterlegt.']
    ]
  }, {
    version: '2026.12.04.2',
    date: '4. Dezember 2026',
    title: 'Neue Prüfungssimulation für den Rheinisch-Bergischen Kreis.',
    message: 'Die neue Übung greift die bestätigten Eckdaten des örtlichen Veterinäramtes auf.',
    features: [
      ['38 Fragen zum Üben.', 'Die Fragen werden für jeden neuen Durchlauf gemischt.'],
      ['27 vollständig richtige Antworten.', 'Die bestätigte Bestehensgrenze liegt bei 27 von 38 Fragen. Mehrfachantworten geben keine Teilpunkte.'],
      ['Örtliche Hinweise zur Prüfung.', 'Unter „Haltung & Recht“ stehen Terminvereinbarung, Ausweis, Gebühren, Barzahlung und die Möglichkeit zur einmaligen Wiederholung.']
    ]
  }, {
    version: '2026.12.04',
    date: '4. Dezember 2026',
    title: 'Weitere Vorbereitungsmaterialien für NRW.',
    message: 'Auf der Quellenseite findest du zusätzliche Vorbereitungsmaterialien.',
    features: [
      ['Regionale Vorbereitungsmaterialien finden.', 'Die Quellenseite führt zu den Herausgebern in Bonn, Aachen, Leverkusen und Köln sowie im Rhein-Sieg-Kreis und im Rhein-Kreis Neuss.'],
      ['Zusätzliche Übungsfragen.', 'Der Lernbereich wurde erweitert.'],
      ['Kataloge und Quellen schnell finden.', 'Auf der Startseite findest du den Einstieg zum Lernen und die Quellenseite führt zu den Originalunterlagen.']
    ]
  }, {
    version: '2026.11.20',
    date: '20. November 2026',
    title: 'Fehler gezielt wiederholen.',
    message: 'Deine Fehler bekommen einen eigenen Einstieg. Dazu wird die Bedienung im Lernbereich übersichtlicher.',
    features: [
      ['Meine Fehler: ansehen oder üben.', 'Die Sammlung zeigt die geprüften falschen Fragen deines ausgewählten Katalogs. Du entscheidest: bisherige Antworten samt Lösungen ansehen oder eine neue Übungsrunde starten.'],
      ['Frisch beantworten, bewusst prüfen.', 'Beim Üben startest du ohne Vorauswahl und sichtbare Lösungen. Sofort-Feedback bleibt auswählbar. Nur erneut geprüfte Antworten aktualisieren deinen Lernstand; ungeprüfte Versuche verändern ihn nicht. Richtig gelöste Fragen fallen aus der Fehlersammlung, bleiben aber bis zum Ende der laufenden Runde erreichbar.'],
      ['Klarere Orientierung beim Lernen.', 'Lernstand und Aktionen sind deutlicher getrennt. Weiterlernen, Meine Fehler und Merkliste bilden eine gemeinsame Buttongruppe. Fragenübersicht und Teststart haben eigene Bereiche; Zurück und Weiter sind einheitlich gestaltet.']
    ]
  }, {
    version: '2026.11.17.2',
    date: '17. November 2026',
    title: 'Ein Lernplatz für jede Person.',
    message: 'Gemeinsam üben, den eigenen Stand behalten und den passenden Nachweis finden. Das ist neu:',
    features: [
      ['Eigene lokale Lernprofile.', 'Profile anlegen, benennen und nach zwei Bestätigungen löschen. Dein erstes Profil übernimmt den bisherigen Lernstand.'],
      ['Fortschritte miteinander vergleichen.', 'Die Startseite zeigt Kennzahlen je Profil samt Katalog und Anzahl geprüfter Fragen.'],
      ['Den richtigen Nachweis finden.', '§§ 3, 10 und 11 klarer unterscheiden und den Weg zur Haltungserlaubnis einschließlich Führungszeugnis und Mietwohnung nachvollziehen.']
    ]
  }, {
    version: '2026.11.17',
    date: '17. November 2026',
    title: 'Das große Design-Refactoring.',
    message: 'Eine gemeinsame Gestaltung für die gesamte Lernhilfe – mit mehr Persönlichkeit und einem eigenen Platz zum Lernen.',
    features: [
      ['Eine eigene visuelle Identität.', 'Aufeinander abgestimmte Naturfarben, klare Typografie und ein einheitliches Erscheinungsbild für helle und dunkle Darstellung.'],
      ['Ein eigenständiger Lernbereich.', 'Fragen und Antworten erhalten mehr Raum. Suche, Filter, Fragenübersicht, Sofortfeedback sowie Zwischen- und Gesamtauswertung sind im Lernbereich gebündelt.'],
      ['Fortschritt im Blick.', 'Katalogbezogene Kennzahlen zeigen beantwortete Fragen, geprüfte richtige Antworten, Fehler und gemerkte Fragen.'],
      ['Wissen im Magazinformat.', 'Die Infoseiten verbinden zusammenhängende Texte, wechselnde Spalten und persönliche Hundebilder.'],
      ['Lesen und Lernen erleichtern.', 'Textvergrößerung, zusätzliche Kontraste, alternative Statusfarben und Vorlesen mit einer lokalen deutschen Systemstimme, sofern verfügbar.']
    ]
  }]);
  /* Der erste Eintrag ist immer aktuell; frühere Einträge bleiben darunter unverändert lesbar. */
  const release = releases[0];

  /**
   * Liest nur die zuletzt geschlossene Release-Version; gesperrter Speicher blockiert keinen Dialog.
   * @returns {string|null} Gespeicherte Versionskennung oder null ohne verfügbaren Speicher.
   */
  function seenVersion() {
    try {
      return window.localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }

  /**
   * Baut einzeln bedienbare Update-Einträge; nur die neueste Version startet geöffnet.
   * @returns {HTMLElement} Neuigkeiten in umgekehrt chronologischer Reihenfolge.
   */
  function buildContent() {
    const content = ui.node('div', '', 'release-content');
    releases.forEach((entry, index) => content.append(buildEntry(entry, index === 0)));
    return content;
  }

  /**
   * Verwendet native Details für Tastaturbedienung und den zugänglichen Öffnungszustand.
   * @param {object} entry Versionskennung, Datum, Titel und unveränderte Meldungstexte.
   * @param {boolean} expanded Ob der Eintrag beim Öffnen des Dialogs ausgeklappt ist.
   * @returns {HTMLDetailsElement} Eigenständig auf- und zuklappbarer Update-Eintrag.
   */
  function buildEntry(entry, expanded) {
    const details = ui.node('details', '', 'release-entry');
    const summary = ui.node('summary');
    const body = ui.node('div', '', 'release-entry-content');
    details.open = expanded;
    summary.append(ui.node('span', `${entry.date} · Version ${entry.version}`, 'release-entry-meta'),
      ui.node('strong', entry.title, 'release-entry-title'));
    body.append(ui.node('p', entry.message));
    entry.features.forEach(
      /** Erzeugt einen Abschnitt je Versionshinweis. */
      ([title, text], index) => {
        const section = ui.node('section');
        const number = ui.node('span', String(index + 1).padStart(2, '0'), 'release-number');
        const copy = ui.node('div');
        number.setAttribute('aria-hidden', 'true');
        copy.append(ui.node('h3', title), ui.node('p', text));
        section.append(number, copy);
        body.append(section);
      });
    details.append(summary, body);
    return details;
  }

  /**
   * Bindet manuelle Update-Zugänge und optional eine verzögerte automatische Anzeige.
   * @param {Modal} modal Gemeinsame native Dialogsteuerung.
   * @param {object} [options] Automatische Anzeige und Wartezeit nach dem Laden.
   * @param {boolean} [options.automatic] Ob ein neues Release automatisch erscheint.
   * @param {number} [options.delay] Wartezeit in Millisekunden.
   * @returns {Promise<void>} Abschluss der Bindung bzw. einer sofortigen Anzeige.
   */
  ui.bindRelease = async (modal, { automatic = true, delay = 0 } = {}) => {
    let opening = false;

    /**
     * Öffnet die aktuellen Neuigkeiten auch dann, wenn diese Version bereits gesehen wurde.
     * @param {HTMLElement} [trigger] Auslöser für die Fokus-Rückgabe beim manuellen Öffnen.
     * @returns {Promise<void>} Abschluss nach Schließen des Updates.
     */
    async function openUpdate(trigger) {
      if (opening) return;
      opening = true;
      try {
        await modal.open({
          eyebrow: `Update / ${release.version}`,
          title: 'Neuigkeiten im Sachkundetrainer',
          message: 'Das hat sich verändert. Frühere Updates kannst du einzeln aufklappen.',
          content: buildContent(),
          returnFocus: trigger,
          closeButton: true,
          actions: [{ label: 'Alles klar. Los geht’s!', value: 'close', primary: true }],
          note: 'Weiterhin kostenlos, ohne Anmeldung und ohne Werbung.'
        });
        try {
          /* Ein fester Schlüssel ersetzt die vorige Version ohne Verlauf oder Zeitstempel. */
          window.localStorage.setItem(storageKey, release.version);
        } catch {
          /* Gesperrter Speicher verhindert das Lesen und Weiterlernen nicht. */
        }
      } finally {
        opening = false;
      }
    }

    for (const link of document.querySelectorAll('[data-open-release]')) {
      link.addEventListener('click',
        /** Öffnet die Hinweise nur bei regulärer Aktivierung. */
        async event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          await openUpdate(link);
        });
    }
    if (!automatic || seenVersion() === release.version) return;
    if (!delay) {
      await openUpdate();
      return;
    }

    /* Andere Dialoge und bereits begonnene Bedienung haben Vorrang. */
    let interacted = false;
    const controller = new AbortController();
    const markInteraction = () => { interacted = true; controller.abort(); };
    for (const event of ['pointerdown', 'keydown', 'scroll']) {
      window.addEventListener(event, markInteraction, { once: true, passive: true, signal: controller.signal });
    }
    const schedule = () => window.setTimeout(() => {
      controller.abort();
      if (interacted || document.hidden || window.location.hash ||
          document.querySelector('dialog[open]') || seenVersion() === release.version) return;
      void openUpdate();
    }, delay);
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
  };
})(window.LHUNDG_UI_PARTS);
