/* scripts/learning/regional-catalogues.js */

/**
 * @file Quellenübersicht und Katalogregistrierung.
 * @description Bindet freigegebene regionale Lernkataloge ohne Prüfungsprofile ein.
 * @author Benjamin Bennewitz [B²]
 */
(() => {
  'use strict';

  // Stabile IDs trennen Lernstände und bleiben auch bei Änderungen der Anzeige unverändert.
  const editions = {
    'rhein-sieg': { title: 'Rhein-Sieg-Kreis', count: 114, scope: '§ 3' },
    aachen: { title: 'StädteRegion Aachen', count: 124, scope: '§ 3 und § 10' },
    leverkusen: { title: 'Leverkusen', count: 116, scope: 'Vorbereitung einschließlich § 3' },
    'koeln-2019': { title: 'Köln · Mai 2019', count: 123, scope: '§ 3 und § 10; andere Fassung als der bisherige Köln-Katalog' },
    'rhein-kreis-neuss': { title: 'Rhein-Kreis Neuss', count: 115, scope: '§ 3 und § 10' },
    'bonn-historisch': { title: 'Bonn · früherer Vorbereitungskatalog', count: 116, scope: 'Historische Vorbereitung für § 3 und § 10' },
    'rhein-berg': {
      title: 'Rheinisch-Bergischer Kreis',
      count: 114,
      scope: '§ 3 und § 10',
      exam: {
        mode: 'rbkexam',
        examCount: 38,
        passCount: 27,
        learningMode: 'all',
        description: 'Unverbindliche Übungssimulation. Das Veterinäramt bestätigt 38 Fragen und mindestens 27 vollständig richtige Antworten (71,05 %) ohne Teilpunkte. Die Zufallsauswahl aus dem zugesandten Katalog ist eine Regel dieser Lernhilfe.'
      }
    },
    'heinsberg-verein': { title: 'Heinsberg · Vereinsfassung', count: 115, scope: '§ 3 und § 10; keine bestätigte amtliche Prüfungsfassung' }
  };

  window.LHUNDG_REGIONAL_EDITIONS = editions;

  /**
   * Registriert nur vollständig vorbereitete Lernkataloge mit getrennten lokalen Lernständen.
   * @returns {void} Kein Rückgabewert.
   */
  function register() {
    const { questions = [], catalogues = {}, allQuestionIds = [] } = window.LHUNDG_REGIONAL_PACKS || {};
    const byId = new Map([...(window.LHUNDG_QUESTIONS || []), ...questions].map(question => [question.id, question]));
    const select = document.getElementById('modeSelect');
    const grid = document.getElementById('catalogueGrid');

    // Optionen erscheinen nur dann, wenn sämtliche Katalogfragen wirklich verfügbar sind.
    for (const [slug, edition] of Object.entries(editions)) {
      const entries = catalogues[slug];
      const pool = `regional-${slug}`;
      const source = `quellen.html#${pool}`;

      if (!entries?.length || (edition.count !== null && entries.length !== edition.count)) continue;
      if (select && entries.some(entry => !byId.has(entry.id))) continue;
      if (edition.exam) {
        if (select) registerExam(edition, pool, source, entries, byId);
        continue;
      }

      const card = document.getElementById(pool);
      if (card) {
        const link = document.createElement('a');
        link.href = `lernen.html?mode=${pool}#trainer`;
        link.textContent = 'Im Trainer lernen →';
        card.append(link);
      }

      if (grid) grid.append(createCard(edition, pool, entries.length));
      if (!select) continue;

      const provenance = registerPool(edition, pool, source, entries, byId);
      window.LHUNDG_TRAINER.profiles[pool] = {
        pool,
        title: edition.title,
        key: `lhundg-answers-${pool}-v1`,
        description: `${edition.scope}. ${entries.length} Fragen zum Lernen, keine Prüfungssimulation.`,
        ...provenance
      };

      const option = document.createElement('option');
      option.value = pool;
      option.textContent = `${edition.title} · ${entries.length} Fragen`;
      select.append(option);
    }

    if (allQuestionIds.length) updateAllPool(allQuestionIds, byId, select, grid);
  }

  /**
   * Registriert den Pool mit der Originalnummer und Seite je Frage dieser Ausgabe.
   * @param {object} edition Angaben zur Fassung.
   * @param {string} pool Katalogkennung.
   * @param {string} source Lokaler Quellenverweis.
   * @param {object[]} entries Positionen in der Vorlage.
   * @param {Map<number, object>} byId Verfügbare Fragen.
   * @returns {object} Herkunftsangaben für das Profil.
   */
  function registerPool(edition, pool, source, entries, byId) {
    const regionalSource = { page: source, label: edition.title };
    window.LHUNDG_SOURCES[pool] = regionalSource;
    window.LHUNDG_DATA[pool] = entries.map(entry => byId.get(entry.id));
    return {
      regionalSource,
      catalogueEntries: Object.fromEntries(entries.map(entry => [entry.id, entry]))
    };
  }

  /**
   * Schaltet ein regionales Testprofil mit vollständigem Fragenpool frei.
   * @param {object} edition Angaben zur Vorlage und zur Simulation.
   * @param {string} pool Katalogkennung.
   * @param {string} source Lokaler Quellenverweis.
   * @param {object[]} entries Positionen in der Vorlage.
   * @param {Map<number, object>} byId Verfügbare Fragen.
   * @returns {void} Ergänzt ausschließlich die Testauswahl.
   */
  function registerExam(edition, pool, source, entries, byId) {
    const { mode, ...settings } = edition.exam;
    window.LHUNDG_TRAINER.profiles[mode] = {
      ...settings, pool, title: edition.title, key: null, ...registerPool(edition, pool, source, entries, byId)
    };

    const option = document.createElement('option');
    option.value = mode;
    option.textContent = `${edition.scope} · ${edition.title} · ${settings.examCount} Fragen`;
    document.getElementById('testSelect').append(option);
  }

  /**
   * Nutzt dieselbe Liste für den Lernpool und die Anzahl auf der Startseite.
   * @param {number[]} ids Vorbereitete Gesamtpool-IDs einschließlich bisheriger Reihenfolge.
   * @param {Map<number, object>} byId Verfügbare Fragen im Lernbereich.
   * @param {HTMLSelectElement|null} select Optionale Katalogauswahl auf der Lernseite.
   * @param {HTMLElement|null} grid Optionale Lernkatalogkarten auf der Startseite.
   * @returns {void} Aktualisiert vorhandene Ansichten.
   */
  function updateAllPool(ids, byId, select, grid) {
    if (select && ids.every(id => byId.has(id))) {
      window.LHUNDG_DATA.allPool = ids.map(id => byId.get(id));
      const option = select.querySelector('option[value="all"]');
      if (option) option.textContent = `Alle Quellen · ${ids.length} Fragen`;
    }

    const card = grid?.querySelector('[data-catalogue-mode="all"]');
    if (!card) return;
    card.dataset.questionCount = ids.length;
    card.querySelector('.catalogue-count strong').textContent = ids.length;
  }

  /**
   * Erstellt eine Lernkatalogkarte für die Startseite, bevor der Lernüberblick initialisiert wird.
   * @param {object} edition Anzeigeinformationen.
   * @param {string} pool Stabile Katalogkennung.
   * @param {number} count Aktive Fragen.
   * @returns {HTMLElement} Karte für den Lernbereich, nicht für die Testauswahl.
   */
  function createCard(edition, pool, count) {
    const card = document.createElement('article');
    const total = document.createElement('p');
    const number = document.createElement('strong');
    const heading = document.createElement('h3');
    const description = document.createElement('p');
    const link = document.createElement('a');

    card.className = 'catalogue-card';
    card.dataset.catalogueMode = pool;
    card.dataset.questionCount = count;
    total.className = 'catalogue-count';
    number.textContent = count;
    total.append(number, ' Fragen');
    heading.textContent = edition.title;
    description.textContent = edition.scope;
    link.href = `lernen.html?mode=${pool}#trainer`;
    link.setAttribute('data-catalogue-start', '');
    link.textContent = 'Katalog öffnen ↗';
    card.append(total, heading, description, link);
    return card;
  }

  if (typeof document !== 'undefined') register();
})();
