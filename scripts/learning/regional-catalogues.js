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

      const card = document.getElementById(pool);
      if (card) {
        const link = document.createElement('a');
        link.href = `lernen.html?mode=${pool}#trainer`;
        link.textContent = 'Im Trainer lernen →';
        card.append(link);
      }

      if (grid) grid.append(createCard(edition, pool, entries.length));
      if (!select) continue;

      window.LHUNDG_SOURCES[pool] = { label: edition.title, page: source };
      window.LHUNDG_DATA[pool] = entries.map(entry => byId.get(entry.id));
      window.LHUNDG_TRAINER.profiles[pool] = {
        pool,
        title: edition.title,
        key: `lhundg-answers-${pool}-v1`,
        description: `${edition.scope}. ${entries.length} Fragen zum Lernen, keine Prüfungssimulation.`,
        regionalSource: { page: source, label: edition.title },
        catalogueEntries: Object.fromEntries(entries.map(entry => [entry.id, entry]))
      };

      const option = document.createElement('option');
      option.value = pool;
      option.textContent = `${edition.title} · ${entries.length} Fragen`;
      select.append(option);
    }

    if (allQuestionIds.length) updateAllPool(allQuestionIds, byId, select, grid);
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
