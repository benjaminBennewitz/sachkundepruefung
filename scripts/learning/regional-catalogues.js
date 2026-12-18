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
        certificateScope: 'para3',
        examCount: 50,
        passCount: 35,
        learningMode: 'regional-aachen',
        description: 'Unverbindliche Übungssimulation. Das Amt bestätigt 50 Fragen und mindestens 35 vollständig richtige Antworten (70 %). Die Zufallsauswahl und die Wertung ohne Teilpunkte sind Übungsregeln. Ein amtliches Zeitlimit wurde nicht bestätigt.'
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
        certificateScope: 'para3and10',
        examCount: 38,
        passCount: 27,
        learningMode: 'all',
        description: 'Unverbindliche Übungssimulation. Das Veterinäramt bestätigt 38 Fragen und mindestens 27 vollständig richtige Antworten (71,05 %) ohne Teilpunkte. In der Übung werden die Fragen zufällig zusammengestellt. Ein amtliches Zeitlimit wurde nicht bestätigt.'
      }
    },
    'minden-luebbecke': {
      title: 'Kreis Minden-Lübbecke',
      count: 52,
      scope: 'LHundG NRW · abgeglichene Auswahl',
      exam: {
        mode: 'mindenexam',
        certificateScope: 'para3',
        examCount: 50,
        passCount: 35,
        learningMode: 'regional-minden-luebbecke',
        description: 'Unverbindliche Übungssimulation. Der Kreis bestätigt 50 Fragen und mindestens 35 richtige Antworten (70 %). Die Übung stellt die Fragen zufällig zusammen und wertet vollständige Lösungen. Ein amtliches Zeitlimit wurde nicht bestätigt. Die Übung läuft ohne Countdown.'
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
    const { questions = [], catalogues = {}, allQuestionIds = [], ownQuestions = [] } = window.LHUNDG_REGIONAL_PACKS || {};
    const byId = new Map([...(window.LHUNDG_QUESTIONS || []), ...questions, ...ownQuestions].map(question => [question.id, question]));
    const select = document.getElementById('testSelect');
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

      if (!select) continue;

      window.LHUNDG_TRAINER.profiles[pool] = {
        pool,
        title: edition.title,
        defaultExam: edition.exam?.mode,
        key: `lhundg-answers-${pool}-v1`,
        description: `${edition.scope}. ${entries.length} Fragen zum Lernen, keine Prüfungssimulation.`,
        ...provenance
      };

    }

    if (select) {
      registerRecklinghausenExam(byId);
      window.LHUNDG_REGIONAL_EXAMS?.register(registerExam, byId);
    } else if (grid) {
      window.LHUNDG_REGIONAL_EXAMS?.appendShortcuts(document.querySelector('.test-shortcuts'));
    }
    const unifiedIds = window.LHUNDG_REGIONAL_PACKS?.learningQuestionIds;
    if (select && unifiedIds) {
      for (const question of window.LHUNDG_DATA.essenExamples || []) {
        if (question.example) byId.set(question.id, question);
      }
      unifyPools(buildUnifiedQuestions(byId));
    }
    if (unifiedIds || allQuestionIds.length) updateAllPool(
      unifiedIds || [...allQuestionIds, ...ownQuestions.map(question => question.id)], byId, select, grid, Boolean(unifiedIds)
    );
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
    const category = window.LHUNDG_TRAINER.certificateLabels[settings.certificateScope];
    option.textContent = `${edition.title} · ${category} · ${settings.examCount} Fragen`;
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
      exam: {
        mode: 'recklinghausenexam',
        certificateScope: 'para3',
        examCount: 60,
        passCount: 36,
        durationMinutes: 60,
        clockWarningSeconds: 300,
        learningMode: 'all',
        requiredQuestionGroups: [recklinghausenTopics.biologie, pictureIds, recklinghausenTopics.sozialverhalten,
          recklinghausenTopics.recht],
        examInfo: 'hundewissen.html#ort-recklinghausen',
        description: 'Unverbindliche Übungssimulation. Bestätigt sind 60 Fragen, 60 Minuten und die Bestehensgrenze von 36 richtigen Antworten (60 %). Die Übung zieht aus vorhandenen Lernfragen aller vier Themenbereiche und wertet nur vollständige Lösungen. Die Reihenfolge und Themenverteilung variieren.'
      }
    }, pool, ids.length);
  }

  /**
   * Erstellt die gemeinsame Lernfassung mit allen Quellenpositionen und Themenzuordnungen.
   * @param {Map<number, object>} byId Unveränderte Quelldatensätze einschließlich eigener Beispiele.
   * @returns {Map<number, object>} Eine Lernfrage je bestätigter Fragengruppe.
   */
  function buildUnifiedQuestions(byId) {
    const { learningQuestionIds, learningOverrides = {}, catalogues = {} } = window.LHUNDG_REGIONAL_PACKS;
    /** Fasst redaktionell bestätigte Varianten unter der gemeinsamen ID zusammen. */
    const groupId = id => window.LHUNDG_QUESTION_GROUPS?.[id] ?? id;
    const canonical = new Map(learningQuestionIds.map(
      /** Übernimmt den Ursprung der Frage in den gemeinsamen Bestand. */
      id => {
        const original = byId.get(id);
        if (!original) throw new Error(`Fehlende zentrale Lernfrage: ${id}`);
        const { examSection, singleChoice, referenceOnly, ...question } = original;
        return [id, { ...question, ...learningOverrides[id], topics: [], sourceReferences: [], answerAliases: {} }];
      }));
    /** Bewahrt die Herkunft eines Eintrags beim Zusammenführen der Kataloge. */
    const addReference = (question, sourceKey, sourceId, sourcePage) => {
      const target = canonical.get(groupId(question.id));
      if (!target) throw new Error(`Unzugeordnete Quellenfrage: ${question.id}`);
      if (!target.sourceReferences.some(ref => ref.sourceKey === sourceKey && ref.sourceId === sourceId)) {
        target.sourceReferences.push({ id: question.id, uid: question.uid, sourceKey, sourceId, ...(sourcePage ? { sourcePage } : {}) });
      }
      target.topics = [...new Set([...target.topics, ...(question.topics || (question.example ? ['Recht'] : [])),
        ...(learningOverrides[question.id]?.topics || [])])];
    };
    for (const question of byId.values()) {
      addReference(question, question.sourceKey, question.sourceId, question.sourcePage);
      const target = canonical.get(groupId(question.id));
      if (target.id === question.id || question.type === 'mapping' || target.type === 'mapping') continue;
      const tokens = Object.fromEntries(question.options.map(token => [token, target.options.find(candidate =>
        question.answers[token] === target.answers[candidate] && question.correct.includes(token) === target.correct.includes(candidate))]));
      if (question.options.length === target.options.length && Object.values(tokens).every(Boolean) &&
        new Set(Object.values(tokens)).size === target.options.length) target.answerAliases[question.id] = tokens;
    }
    for (const [slug, entries] of Object.entries(catalogues)) {
      for (const entry of entries) addReference(byId.get(entry.id), `regional-${slug}`, entry.sourceId, entry.sourcePage);
    }
    return canonical;
  }

  /**
   * Ersetzt Quellenvarianten in den Laufzeitpools durch zentrale Lernfragen.
   * Prüfungsspezifische Abschnitts- und Auswahlregeln bleiben an der Referenz erhalten.
   * @param {Map<number, object>} canonical Gemeinsame Lernfragen.
   */
  function unifyPools(canonical) {
    /** Fasst redaktionell bestätigte Varianten unter der gemeinsamen ID zusammen. */
    const groupId = id => window.LHUNDG_QUESTION_GROUPS?.[id] ?? id;
    window.LHUNDG_CANONICAL_QUESTIONS = canonical;
    const examPools = new Set(Object.values(window.LHUNDG_TRAINER.profiles)
      .filter(config => config.examCount).map(config => config.pool));
    const examVariants = window.LHUNDG_REGIONAL_PACKS.examVariantGroups || {};
    for (const [key, pool] of Object.entries(window.LHUNDG_DATA)) {
      if (key === 'allPool') continue;
      const seen = new Set();
      window.LHUNDG_DATA[key] = pool.flatMap(
        /** Löst Varianten vor dem Zusammenführen auf. */
        question => {
          const id = groupId(question.id);
          const testGroup = examPools.has(key) ? (examVariants[id] ?? id) : id;
          if (seen.has(testGroup)) return [];
          seen.add(testGroup);
          const target = canonical.get(id);
          if (!target) throw new Error(`Fehlende Lernreferenz: ${id}`);
          if (question.singleChoice && (target.correct.length !== 1 || target.options.length !== 4)) {
            throw new Error(`Ungeeignete Single-Choice-Lernreferenz: ${id}`);
          }
          return [question.examSection ? { ...target, examSection: question.examSection,
            ...(question.singleChoice ? { singleChoice: true } : {}) } : target];
        });
    }
    window.LHUNDG_DATA.allPool = [...canonical.values()];
    const entryMaps = new Map();
    for (const config of Object.values(window.LHUNDG_TRAINER.profiles)) {
      if (config.requiredQuestionGroups) {
        const pool = window.LHUNDG_DATA[config.pool];
        const byGroup = new Map(pool.map(question => [examVariants[question.id] ?? question.id, question.id]));
        config.requiredQuestionGroups = config.requiredQuestionGroups.map(
          /** Entfernt mehrfache Verweise innerhalb einer Gruppe. */
          group => [...new Set(group.map(
            /** Bestimmt die zugehörige zentrale Frage. */
            id => {
              const central = groupId(id);
              return byGroup.get(examVariants[central] ?? central) ?? central;
            }))]);
      }
      if (config.catalogueEntries) {
        const original = config.catalogueEntries;
        if (!entryMaps.has(original)) entryMaps.set(original, Object.fromEntries(Object.entries(original)
          .map(([id, entry]) => [groupId(Number(id)), { ...entry, id: groupId(Number(id)) }])));
        config.catalogueEntries = entryMaps.get(original);
      }
    }
  }

  window.LHUNDG_BUILD_UNIFIED_QUESTIONS = buildUnifiedQuestions;

  /**
   * Nutzt dieselbe Liste für den Lernpool und die Anzahl auf der Startseite.
   * @param {number[]} ids Vorbereitete Gesamtpool-IDs einschließlich bisheriger Reihenfolge.
   * @param {Map<number, object>} byId Verfügbare Fragen im Lernbereich.
   * @param {HTMLSelectElement|null} select Optionale Prüfungsauswahl auf der Lernseite.
   * @param {HTMLElement|null} grid Optionale Lernkatalogkarten auf der Startseite.
   * @returns {void} Aktualisiert vorhandene Ansichten.
   */
  function updateAllPool(ids, byId, select, grid, unified = false) {
    if (select && !unified && ids.every(id => byId.has(id))) {
      window.LHUNDG_DATA.allPool = ids.map(id => byId.get(id));
    }

    const card = grid?.querySelector('[data-catalogue-mode="all"]');
    if (!card) return;
    card.dataset.questionCount = ids.length;
    card.querySelector('.catalogue-count strong').textContent = ids.length;
  }

  if (typeof document !== 'undefined') register();
})();
