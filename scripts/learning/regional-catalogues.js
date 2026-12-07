/* scripts/learning/regional-catalogues.js */

/**
 * @file Quellenübersicht und Katalogregistrierung.
 * @description Bindet regionale Lernkataloge und darauf basierende Prüfungsprofile ein.
 * @author Benjamin Bennewitz [B²]
 */
(() => {
  'use strict';

  // Stabile IDs trennen Lernstände und bleiben auch bei Änderungen der Anzeige unverändert.
  const editions = {
    'rhein-sieg': { title: 'Rhein-Sieg-Kreis', count: 114, scope: '§ 3' },
    aachen: {
      title: 'StädteRegion Aachen',
      count: 124,
      scope: '§ 3 und § 10',
      exam: {
        mode: 'aachenexam',
        examCount: 50,
        passCount: 35,
        learningMode: 'regional-aachen',
        description: 'Unverbindliche Übungssimulation. Das Amt bestätigt 50 Fragen und mindestens 35 vollständig richtige Antworten (70 %). Die Zufallsauswahl aus dem veröffentlichten Aachener Lernkatalog und die Übungswertung ohne Teilpunkte sind eigene Annahmen.'
      }
    },
    leverkusen: { title: 'Leverkusen', count: 116, scope: 'Vorbereitung einschließlich § 3' },
    'koeln-2019': { title: 'Köln · Mai 2019', count: 123, scope: '§ 3 und § 10; andere Fassung als der bisherige Köln-Katalog' },
    'rhein-kreis-neuss': { title: 'Rhein-Kreis Neuss', count: 115, scope: '§ 3 und § 10' },
    'bonn-historisch': { title: 'Bonn · früherer Vorbereitungskatalog', count: 116, scope: 'Historische Vorbereitung für § 3 und § 10' },
    'rhein-berg': {
      title: 'Rheinisch-Bergischer Kreis',
      count: 114,
      scope: '§ 3 und § 10',
      examOnly: true,
      exam: {
        mode: 'rbkexam',
        examCount: 38,
        passCount: 27,
        learningMode: 'all',
        description: 'Unverbindliche Übungssimulation. Das Veterinäramt bestätigt 38 Fragen und mindestens 27 vollständig richtige Antworten (71,05 %) ohne Teilpunkte. Die Zufallsauswahl aus dem zugesandten Katalog ist eine Regel dieser Lernhilfe.'
      }
    },
    'minden-luebbecke': {
      title: 'Kreis Minden-Lübbecke',
      count: 52,
      scope: 'LHundG NRW · abgeglichene Auswahl',
      exam: {
        mode: 'mindenexam',
        examCount: 50,
        passCount: 35,
        learningMode: 'regional-minden-luebbecke',
        description: 'Unverbindliche Übungssimulation. Der Kreis bestätigt 50 Fragen und mindestens 35 richtige Antworten (70 %). Die Übung zieht zufällig aus 52 abgeglichenen Aufgaben und wertet nur vollständige Lösungen. Sie läuft ohne Zeitlimit.'
      }
    },
    'heinsberg-verein': { title: 'Heinsberg · Vereinsfassung', count: 115, scope: '§ 3 und § 10; keine bestätigte amtliche Prüfungsfassung' }
  };

  /** Geprüfte Fragen-IDs aus bestehenden Quellkatalogen, nach Thema geordnet. */
  const recklinghausenTopics = {
    biologie: [
      1065, 2073, 1009, 2088, 1048, 2101, 3094, 3097, 3127, 3140,
      3115, 3118, 3135, 3137, 3142, 3152, 3154, 3179
    ],
    koerpersprache: [
      1268405881, 2003, 3935932129, 790371873, 3006, 3016, 3026, 3065, 3075, 3086,
      3088, 3121, 3126, 3167, 3131, 3080
    ],
    sozialverhalten: [
      351816361, 2680600804, 2021, 1044304107, 2027, 2032, 1054, 1064, 2047, 3001,
      3033, 3043, 3107, 3062, 3141, 3143, 3162, 3166, 3011, 3109,
      3122, 3139, 3029, 3044, 3068, 3117, 3153, 3190
    ],
    recht: [
      2107, 3389489200, 1990014422, 1590325920, 4225498140, 3060, 3174, 3194, 3064, 3083,
      3120
    ],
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
      const provenance = select ? registerPool(edition, pool, source, entries, byId) : null;
      if (select && edition.exam) registerExam(edition, pool, entries.length, provenance);
      if (edition.examOnly) continue;

      const card = document.getElementById(pool);
      if (card) {
        const link = document.createElement('a');
        link.href = `lernen.html?mode=${pool}#trainer`;
        link.textContent = 'Im Trainer lernen →';
        card.append(link);
      }

      if (grid) grid.append(createCard(edition, pool, entries.length));
      if (!select) continue;

      window.LHUNDG_TRAINER.profiles[pool] = {
        pool,
        title: edition.title,
        defaultExam: edition.exam?.mode,
        key: `lhundg-answers-${pool}-v1`,
        description: `${edition.scope}. ${entries.length} Fragen zum Lernen, keine Prüfungssimulation.`,
        ...provenance
      };

      const option = document.createElement('option');
      option.value = pool;
      option.textContent = `${edition.title} · ${entries.length} Fragen`;
      select.append(option);
    }

    if (select) registerRecklinghausenExam(byId);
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
   * @param {number} count Anzahl verfügbarer Katalogfragen.
   * @param {object} provenance Registrierte Herkunftsangaben für den Katalog.
   * @returns {void} Ergänzt ausschließlich die Testauswahl.
   */
  function registerExam(edition, pool, count, provenance) {
    const { mode, ...settings } = edition.exam;
    if (count < settings.examCount) return;
    window.LHUNDG_TRAINER.profiles[mode] = {
      ...settings, pool, title: edition.title, key: null, ...provenance
    };

    const option = document.createElement('option');
    option.value = mode;
    option.textContent = `${edition.scope} · ${edition.title} · ${settings.examCount} Fragen`;
    document.getElementById('testSelect').append(option);
  }

  /**
   * Registriert die Recklinghäuser Übung aus vorhandenen Fragen mit ihrem jeweils eigenen Quellenverweis.
   * @param {Map<number, object>} byId Vorhandene und freigegebene Fragen.
   * @returns {void} Eigener Prüfungspool ohne neuen Lernkatalog.
   */
  function registerRecklinghausenExam(byId) {
    const pool = 'exam-recklinghausen';
    const groupIds = Object.values(recklinghausenTopics);
    const ids = groupIds.flat();
    if (new Set(ids).size !== ids.length || ids.some(id => !byId.has(id))) return;
    const pictureIds = recklinghausenTopics.koerpersprache.filter(id => byId.get(id).images.length);
    if (!pictureIds.length) return;
    window.LHUNDG_DATA[pool] = ids.map(id => byId.get(id));
    registerExam({
      title: 'Kreis Recklinghausen',
      scope: '§ 3, § 10 und § 11',
      exam: {
        mode: 'recklinghausenexam',
        examCount: 60,
        passCount: 36,
        durationMinutes: 60,
        clockWarningSeconds: 300,
        learningMode: 'all',
        requiredQuestionGroups: [recklinghausenTopics.biologie, pictureIds, recklinghausenTopics.sozialverhalten,
          recklinghausenTopics.recht],
        examInfo: 'hundewissen.html#ort-recklinghausen',
        examNotice: 'Unverbindliche Übungssimulation. Der Kreis bestätigt 60 Fragen, 60 Minuten und mindestens 36 richtige Antworten. Zufallsauswahl aus vorhandenen Lernfragen und Wertung ohne Teilpunkte sind Regeln des Trainers.',
        description: 'Unverbindliche Übungssimulation. Bestätigt sind 60 Fragen, 60 Minuten und die Bestehensgrenze von 36 richtigen Antworten (60 %). Die Übung zieht aus vorhandenen Lernfragen aller vier Themenbereiche und wertet nur vollständige Lösungen. Die Reihenfolge und Themenverteilung variieren.'
      }
    }, pool, ids.length);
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
