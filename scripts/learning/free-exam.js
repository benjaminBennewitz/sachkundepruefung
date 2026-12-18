/* scripts/learning/free-exam.js */

/**
 * @file Freie Übungstests.
 * @description Validiert persönliche Einstellungen und verwendet den zentralen Fragenpool ohne Prüfungsduplikate.
 * @author Benjamin Bennewitz [B²]
 */
(() => {
  'use strict';
  const trainer = window.LHUNDG_TRAINER;
  const topics = Object.freeze(['Verhalten', 'Erziehung', 'Haltung und Pflege', 'Gesundheit', 'Recht', 'Schaubilder']);
  const mode = 'freeexam';
  const templateKey = 'lhundg-free-templates-v1';
  const lastKey = 'lhundg-free-last-v1';
  const configPrefix = 'lhundg-freeexam-config-v1:';
  /** Trennt lokale Testdaten nach Lernprofil und berücksichtigt ältere Installationen. */
  const key = base => window.LHUNDG_LEARNERS?.key(base) || base;
  /** Erzeugt auch ohne randomUUID eine lokale Vorlagenkennung. */
  const identifier = () => window.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  /** Prüft externe Kennungen vor der Übernahme in die Vorlagenliste. */
  const validId = id => typeof id === 'string' && /^[a-z0-9-]{8,80}$/u.test(id);
  /** Liefert eine unabhängige Ausgangskonfiguration für einen neuen Test. */
  const defaults = () => ({ kind: 'custom', name: 'Eigener Übungstest', topics: [...topics], count: 35, percent: 75, minutes: null });

  /** Prüft gespeicherte Einstellungen ohne Abhängigkeit vom geladenen Fragenbestand. */
  function validate(value) {
    if (!value || !['custom', 'random'].includes(value.kind) || typeof value.name !== 'string' ||
      !value.name.trim() || value.name.length > 60 || !Array.isArray(value.topics) || !value.topics.length ||
      value.topics.some(topic => !topics.includes(topic)) || new Set(value.topics).size !== value.topics.length ||
      !Number.isInteger(value.count) || value.count < 5 || value.count > 100 ||
      !Number.isInteger(value.percent) || value.percent < 50 || value.percent > 100 || value.percent % 5 ||
      !(value.minutes === null || (Number.isFinite(value.minutes) && value.minutes >= 5 && value.minutes <= 150))) return null;
    if (value.kind === 'custom' && value.minutes !== null && (!Number.isInteger(value.minutes) || value.minutes % 5)) return null;
    if (value.kind === 'random' && (value.name !== 'Zufallstest' || value.topics.length !== topics.length ||
      value.count < 30 || value.count > 50 || value.percent !== 75 || value.minutes !== value.count * 1.5)) return null;
    return { kind: value.kind, name: value.name.trim(), topics: topics.filter(topic => value.topics.includes(topic)),
      count: value.count, percent: value.percent, minutes: value.minutes };
  }

  /** Verwendet auch die bewusst getrennt erhaltenen Aufgabenvarianten nur einmal je Test. */
  function group(id) {
    const central = window.LHUNDG_CORE.questionGroupId(id);
    return window.LHUNDG_REGIONAL_PACKS?.examVariantGroups?.[central] ?? central;
  }

  /** Bildet die Vereinigungsmenge der ausgewählten Themen ohne doppelte Fragengruppen. */
  function pool(selected, questions = window.LHUNDG_DATA.allPool) {
    const seen = new Set();
    return questions.filter(
      /** Beschränkt die Auswahl auf geeignete Aufgaben des Fragenbestands. */
      question => {
        if (!window.LHUNDG_CORE.learningTopics(question).some(topic => selected.includes(topic))) return false;
        const id = group(question.id);
        if (seen.has(id)) return false;
        seen.add(id);
        return true;
      });
  }

  /** Die zufällige Dauer richtet sich nach der gezogenen Anzahl (90 Sekunden pro Frage). */
  function randomSettings() {
    const count = window.LHUNDG_CORE.randomQuestions(Array.from({ length: 21 }, (_, i) => i + 30), 1)[0];
    return { kind: 'random', name: 'Zufallstest', topics: [...topics], count, percent: 75, minutes: count * 1.5 };
  }

  /** Übersetzt Formulareinstellungen in das Prüfungsprofil der Sitzung. */
  function profile(settings) {
    return { title: settings.name, pool: 'allPool', key: null, examCount: settings.count,
      passCount: Math.ceil(settings.count * settings.percent / 100), durationMinutes: settings.minutes,
      resultKind: 'goal', learningMode: 'all', freeSettings: settings,
      ...(settings.kind === 'random' ? { requiredQuestionGroups: [pool(settings.topics).filter(q => q.requiresVisual && q.images?.length).map(q => q.id)] } : {}),
      description: 'Freier Übungstest mit eigenen Bedingungen. Keine regionale oder amtliche Prüfung.' };
  }

  /** Verwendet bei fehlenden oder beschädigten Speicherdaten den vorgegebenen Ersatzwert. */
  function read(storage, base, fallback) {
    try { return JSON.parse(storage.getItem(key(base))) ?? fallback; } catch { return fallback; }
  }

  /** Erstellt eine neue Sitzung; der persönliche Name bleibt außerhalb der URL. */
  function createUrl(settings) {
    const config = validate(settings);
    if (!config || pool(config.topics).length < config.count) throw new Error('Nicht genügend passende Fragen für diesen Test.');
    const attempt = identifier();
    sessionStorage.setItem(key(configPrefix + attempt), JSON.stringify(config));
    const url = new URL('lernen.html', location.href);
    url.searchParams.set('mode', mode);
    url.searchParams.set('attempt', attempt);
    url.hash = 'trainer';
    return url;
  }

  /** Lädt die Einstellungen eines Versuchs ausschließlich für das aktive Personenprofil. */
  function restore(params) {
    const attempt = params.get('attempt');
    if (!validId(attempt)) return null;
    const config = validate(read(sessionStorage, configPrefix + attempt, null));
    return config && pool(config.topics).length >= config.count ? config : null;
  }

  /** Liest die zuletzt verwendeten Einstellungen des aktiven Profils. */
  function last() { return validate(read(localStorage, lastKey, null)) || defaults(); }
  /** Merkt sich die Konfiguration unabhängig von persönlichen Vorlagen. */
  function remember(config) { localStorage.setItem(key(lastKey), JSON.stringify(config)); }

  /** Validiert die gesamte Vorlagensicherung; alte Sicherungen benötigen dieses Feld nicht. */
  function validateTemplates(rows) {
    if (!Array.isArray(rows) || rows.some(row => !validId(row?.id) || !validate(row.config) || row.config.kind !== 'custom') ||
      new Set(rows.map(row => row.id)).size !== rows.length) throw new Error('Die Datei enthält ungültige Testvorlagen.');
    return rows.map(row => ({ id: row.id, config: validate(row.config) }));
  }

  /** Lädt die gespeicherten Vorlagen für das aktive Profil. */
  function templates(session) {
    try { return validateTemplates(session ? session.read('localStorage', templateKey, []) : read(localStorage, templateKey, [])); } catch { return []; }
  }
  /** Ersetzt die Vorlagenliste im profilspezifischen Speicher. */
  function writeTemplates(rows) { localStorage.setItem(key(templateKey), JSON.stringify(validateTemplates(rows))); }
  /** Aktualisiert eine vorhandene Vorlage oder vergibt eine neue ID. */
  function saveTemplate(config, id = identifier()) {
    const rows = templates().filter(row => row.id !== id);
    writeTemplates([...rows, { id, config }]);
    return id;
  }
  /** Entfernt nur die Vorlage mit der gewählten Kennung. */
  function deleteTemplate(id) { writeTemplates(templates().filter(row => row.id !== id)); }
  /** Führt importierte und lokale Vorlagen über ihre Kennungen zusammen. */
  function mergeTemplates(rows, session) {
    const existing = templates(session);
    const known = new Set(existing.map(row => row.id));
    const merged = validateTemplates([...existing, ...rows.filter(row => !known.has(row.id))]);
    if (session) session.write('localStorage', templateKey, merged);
    else writeTemplates(merged);
  }

  /** Liefert die Laufzeitfragen auch auf der Startseite ohne vorzeitiges Laden des Pools. */
  let loadedPool;
  /** Verwendet den bereits geladenen Fragenbestand vor einem erneuten Laden. */
  async function loadPool() {
    if (window.LHUNDG_CANONICAL_QUESTIONS) return window.LHUNDG_DATA.allPool;
    if (loadedPool) return loadedPool;
    await trainer.loadQuestionScripts();
    if (loadedPool) return loadedPool;
    const { questions = [], ownQuestions = [] } = window.LHUNDG_REGIONAL_PACKS;
    const examples = window.LHUNDG_DATA.essenExamples.filter(question => question.example);
    const byId = new Map([...window.LHUNDG_QUESTIONS, ...questions, ...ownQuestions, ...examples].map(q => [q.id, q]));
    window.LHUNDG_DATA.allPool = [...window.LHUNDG_BUILD_UNIFIED_QUESTIONS(byId).values()];
    return loadedPool = window.LHUNDG_DATA.allPool;
  }

  trainer.FreeExam = Object.freeze({ mode, topics, defaults, validate, group, pool, randomSettings, profile, createUrl, restore,
    last, remember, templates, saveTemplate, deleteTemplate, validateTemplates, mergeTemplates, loadPool, configPrefix });
})();
