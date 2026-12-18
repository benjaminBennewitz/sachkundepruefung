/* scripts/ui/learning-overview.js */

/**
 * @file Kleiner Lernüberblick auf der Begrüßungsseite.
 * @description Zeigt gespeicherte Lernstände der aktiven Person pro Katalog.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

(() => {
  const root = document.getElementById('learningOverview');
  if (!root) return;
  const cards = [...document.querySelectorAll('[data-catalogue-mode]')];
  const progressGrid = document.getElementById('catalogueProgressGrid');
  const fallback = document.getElementById('catalogueProgressFallback');
  let questionScripts;
  let progressRevision = 0;

  /** Zeigt zwei kompakte Reihen; weitere Prüfungen bleiben direkt aufklappbar. */
  function bindSimulationPreview() {
    const grid = document.getElementById('simulationCards');
    const toggle = document.getElementById('showMoreSimulations');
    if (!grid || !toggle) return;

    const more = document.getElementById('extraSimulations');
    const extra = document.getElementById('extraSimulationCards');
    const control = document.getElementById('simulationControl');
    const label = document.getElementById('simulationToggleLabel');
    const links = [...grid.querySelectorAll('a')];
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const search = document.getElementById('examSearch');
    const status = document.getElementById('examMatches');
    /** Vereinheitlicht Suchbegriffe und Synonyme für den Abgleich ohne Akzente. */
    const normalize = value => value.toLocaleLowerCase('de-DE').normalize('NFD')
      .replace(/\p{M}/gu, '').replace(/ß/g, 'ss').replace(/([aou])e/g, '$1');
    const entries = links.map(
      /** Bereitet die Suchbegriffe einmal je Link auf. */
      link => ({
        link, text: normalize([link.querySelector('strong'), link.querySelector('.test-certificate')]
          .map(part => part?.textContent || '').join(' '))
      }));
    let previewCount = 0;
    let lastQuery;


    /** Filtert die Prüfungsprofile und aktualisiert die Zahl sichtbarer Treffer. */
    const showPreviewRow = () => {
      const rowSize = Number(getComputedStyle(grid).getPropertyValue('--simulation-columns')) * 2;
      const query = normalize(search?.value.trim() || '');
      if (!Number.isInteger(rowSize) || rowSize < 1 || (rowSize === previewCount && query === lastQuery)) return;
      lastQuery = query;
      if (query) {
        const words = query.split(/\s+/);
        const matches = entries.filter(entry => words.every(word => entry.text.includes(word)));
        grid.replaceChildren(...matches.map(entry => entry.link));
        extra.replaceChildren();
        control.hidden = true;
        status.textContent = matches.length ? (matches.length === 1 ? '1 Testreihe' : matches.length + ' Testreihen') :
          'Keine passende Testreihe. Versuche es mit dem Kreis oder der Hundekategorie.';
        return;
      }
      if (status) status.textContent = '';

      const focusedLink = links.includes(document.activeElement) ? document.activeElement : null;
      previewCount = rowSize;
      grid.replaceChildren(...links.slice(0, rowSize));
      extra.replaceChildren(...links.slice(rowSize));
      control.hidden = links.length <= rowSize;
      if (focusedLink) {
        const target = more.inert && extra.contains(focusedLink) ? toggle : focusedLink;
        target.focus({ preventScroll: true });
      }
    };
    /** Hält den Schalter nach einem Layoutwechsel im sichtbaren Bereich. */
    const keepToggleVisible = () => {
      if (document.activeElement === toggle && more.inert) toggle.scrollIntoView({ block: 'nearest' });
    };

    toggle.addEventListener('click',
      /** Erweitert die Vorschau unter Beibehaltung der aktuellen Filter. */
      () => {
        const expand = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', String(expand));
        more.inert = !expand;
        more.toggleAttribute('data-open', expand);
        label.textContent = expand ? 'Weniger anzeigen' : 'Weitere Testreihen anzeigen';
        if (expand) extra.firstElementChild?.focus({ preventScroll: true });
        else {
          toggle.focus({ preventScroll: true });
          if (motion.matches) keepToggleVisible();
        }
      });
    more.addEventListener('transitionend', event => {
      if (event.target === more && event.propertyName === 'grid-template-rows') keepToggleVisible();
    });
    if (search && status) {
      search.parentElement.hidden = false;
      search.addEventListener('input', showPreviewRow);
    }
    window.addEventListener('resize', showPreviewRow);
    showPreviewRow();
  }

  bindSimulationPreview();

  /**
   * Verwirft fremde Kataloge und widersprüchliche oder veraltete Zähler.
   * @param {unknown} value Gespeicherte Übersicht.
   * @returns {HTMLElement|null} Passende, projektseitig gepflegte Katalogkarte.
   */
  function catalogue(value) {
    if (!value || value.version !== 1) return null;
    const card = cards.find(item => item.dataset.catalogueMode === value.mode);
    if (!card || !Number.isInteger(value.total) || value.total < 1) return null;
    const count = Number(card.dataset.questionCount);
    const previousAllPool = value.mode === 'all' && value.total < count;
    if (value.total !== count && !previousAllPool) return null;
    const fields = ['total', 'answered', 'checked', 'correct', 'wrong', 'bookmarked'];
    if (!fields.every(name => Number.isInteger(value[name]) && value[name] >= 0 && value[name] <= value.total)) return null;
    if (value.correct + value.wrong !== value.checked || value.checked > value.answered) return null;
    return card;
  }

  /** @param {string} [id] Personenkennung. @returns {object|null} Ungeprüfte lokale Kennzahlen. */
  function readSummary(id) {
    const key = window.LHUNDG_LEARNERS?.key('lhundg-overview-v1', id) || 'lhundg-overview-v1';
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }

  /** Liest Antworten und Prüfsignaturen für die tatsächlich genutzten Kataloge. */
  function readProgress() {
    /** Ordnet den Lernstand dem ausgewählten lokalen Profil zu. */
    const storageKey = base => window.LHUNDG_LEARNERS?.key(base) || base;
    /** Liest den gespeicherten Wert im Namensraum des aktiven Profils. */
    const read = base => JSON.parse(localStorage.getItem(storageKey(base)));
    const profiles = window.LHUNDG_TRAINER?.profiles || {};
    const saved = [];
    for (const card of cards) {
      const mode = card.dataset.catalogueMode;
      const key = profiles[mode]?.key || (mode.startsWith('regional-') ? `lhundg-answers-${mode}-v1` : null);
      if (!key) continue;
      try {
        const meta = read(`lhundg-meta-${mode}-v2`);
        const answers = read(key) ?? (mode === 'all' && meta?.bookmarks?.length ? read(profiles.mg.key) : null);
        if (Object.keys(answers || {}).length || meta?.bookmarks?.length) saved.push({ card, mode, answers, meta });
      } catch {
        /* Ein beschädigter Eintrag verhindert die Anzeige der anderen Kataloge nicht. */
      }
    }
    return saved;
  }

  /** Lädt dieselben Katalogdaten und Regeln wie der Trainer erst bei vorhandenen Lernständen. */
  function loadQuestionScripts() {
    /** Lädt die für die Übersicht benötigte Abhängigkeit bei Bedarf. */
    const loadScript = url => new Promise(/** Meldet Ladefehler an die aufrufende Übersicht. */ (resolve, reject) => {
        const script = document.createElement('script');
        script.src = url;
        script.addEventListener('load', resolve, { once: true });
        script.addEventListener('error', reject, { once: true });
        document.head.append(script);
      });
    questionScripts ??= Promise.all([
      loadScript(root.dataset.questionScript),
      loadScript(root.dataset.coreScript),
      loadScript(root.dataset.regionalScript)
    ])
      .then(() => loadScript(root.dataset.exampleScript));
    return questionScripts;
  }

  if (window.LHUNDG_TRAINER) window.LHUNDG_TRAINER.loadQuestionScripts = loadQuestionScripts;

  /** Ordnet vorhandene Frage-IDs den Katalogen zu, ohne den Trainer zu initialisieren. */
  function questionsFor(mode, byId) {
    const packs = window.LHUNDG_REGIONAL_PACKS;
    if (mode === 'all' && packs?.learningQuestionIds) return [...window.LHUNDG_BUILD_UNIFIED_QUESTIONS(byId).values()];
    const ids = mode === 'all' ? packs?.allQuestionIds :
      packs?.catalogues[mode.replace(/^regional-/u, '')]?.map(entry => entry.id);
    return ids?.length ? ids.map(id => byId.get(id)).filter(Boolean) :
      window.LHUNDG_DATA[window.LHUNDG_TRAINER.profiles[mode]?.pool] || [];
  }

  /** @param {HTMLElement} card Katalogkarte. @returns {string} Link zum gespeicherten Lernlauf. */
  function continuationLink(card) {
    return card.dataset.catalogueMode === 'all' ? 'lernen.html?mode=all&fortsetzen=1#trainer' :
      card.querySelector('[data-catalogue-start]').getAttribute('href');
  }

  /** Zeichnet eine Karte pro belegtem Lernstand. */
  function progressCard(card, summary) {
    const dom = window.LHUNDG_TRAINER.dom;
    const article = dom.node('article', undefined, 'catalogue-progress-card');
    const title = dom.node('h3', card.querySelector('h3').textContent);
    const values = dom.node('dl', undefined, 'profile-kpis');
    const stats = [['Beantwortet', `${summary.answered} / ${summary.total}`],
      ['Richtig geprüft', summary.correct], ['Zum Wiederholen', summary.wrong], ['Gemerkt', summary.bookmarked]];
    for (const [label, value] of stats) {
      const item = dom.node('div');
      item.append(dom.node('dt', label), dom.node('dd', String(value)));
      values.append(item);
    }
    const link = dom.node('a', 'Weiterlernen ↗', 'action-link');
    link.href = continuationLink(card);
    link.setAttribute('aria-label', `${title.textContent} weiterlernen`);
    const bar = document.createElement('progress');
    bar.max = summary.total;
    bar.value = summary.answered;
    bar.setAttribute('aria-label', title.textContent + ' · beantwortete Fragen');
    article.append(title, bar, values, link);
    return article;
  }

  /** Aktualisiert alle Kataloge des aktuellen Profils ohne verspätete fremde Ergebnisse. */
  async function refreshProgress(last) {
    if (!progressGrid || !fallback) return;
    const revision = ++progressRevision;
    progressGrid.hidden = true;
    progressGrid.replaceChildren();
    fallback.hidden = false;
    const saved = readProgress();
    if (!saved.length) return;
    try {
      await loadQuestionScripts();
      if (revision !== progressRevision) return;
      const { questions = [], ownQuestions = [] } = window.LHUNDG_REGIONAL_PACKS || {};
      const examples = window.LHUNDG_DATA.essenExamples.filter(question => question.example);
      const byId = new Map([...window.LHUNDG_QUESTIONS, ...questions, ...ownQuestions, ...examples].map(question => [question.id, question]));
      saved.sort((left, right) => Number(right.mode === last?.mode) - Number(left.mode === last?.mode));
      for (const { card, mode, answers, meta } of saved) {
        const pool = questionsFor(mode, byId);
        if (pool.length !== Number(card.dataset.questionCount)) continue;
        const summary = window.LHUNDG_TRAINER.Insights.calculateStored(mode, pool, answers, meta);
        if (summary) progressGrid.append(progressCard(card, summary));
      }
      if (!progressGrid.childElementCount) return;
      progressGrid.hidden = false;
      fallback.hidden = true;
      root.querySelector('[data-overview-title]').textContent = 'Dein Lernstand';
    } catch {
      /* Der bisherige Überblick bleibt verfügbar, wenn die Katalogdaten nicht geladen werden. */
    }
  }

  /** @returns {void} Vergleicht Personen anhand ihres jeweils letzten Katalogs, ohne Erfolge zu erfinden. */
  function compare() {
    const people = window.LHUNDG_LEARNERS;
    if (!people) return;
    const grid = document.querySelector('[data-profile-comparison]');
    if (!grid) return;
    const profiles = people.list();
    grid.closest('section').hidden = profiles.length < 2;
    grid.replaceChildren();
    /** @param {string} tag Element. @param {string} text Sicherer Text. @returns {HTMLElement} Element. */
    const node = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
    for (const person of profiles) {
      const summary = readSummary(person.id);
      const card = catalogue(summary);
      const article = node('article', '');
      article.className = 'profile-card';
      article.dataset.active = String(person.id === people.current().id);
      article.append(node('h3', person.name));
      article.append(node('p', people.goals[person.goal]));
      const source = node('p', card ? card.querySelector('h3').textContent : 'Noch kein Katalog gelernt');
      source.className = 'eyebrow';
      article.append(source);
      const values = node('dl', '');
      values.className = 'profile-kpis';
      for (const [field, label] of [['answered', 'Beantwortet'], ['correct', 'Richtig geprüft'],
        ['wrong', 'Zum Wiederholen'], ['bookmarked', 'Gemerkt']]) {
        const item = node('div', '');
        const value = card ? (field === 'answered' ? `${summary.answered} / ${card.dataset.questionCount}` : String(summary[field])) : '—';
        item.append(node('dt', label), node('dd', value));
        values.append(item);
      }
      article.append(values);
      const note = node('p', card && summary.checked ?
        `${summary.checked} geprüft · ${Math.round(summary.correct / summary.checked * 100)} % richtig` : 'Noch keine geprüfte Lernquote');
      note.className = 'microcopy';
      article.append(note);
      const select = node('button', person.id === people.current().id ? 'Aktives Profil' : 'Profil auswählen');
      select.type = 'button';
      select.className = 'secondary';
      select.dataset.selectLearner = person.id;
      select.disabled = person.id === people.current().id;
      article.append(select);
      grid.append(article);
    }
  }

  /** Zeigt einen fortsetzbaren Prüfungsversuch der aktuellen Person im selben Tab. */
  function refreshExamLink() {
    const link = document.getElementById('continueExam');
    if (!link) return;
    link.hidden = true;
    try {
      const key = window.LHUNDG_LEARNERS?.key('lhundg-current-exam-v1') || 'lhundg-current-exam-v1';
      const exam = JSON.parse(sessionStorage.getItem(key));
      const params = new URLSearchParams(exam?.query);
      if (!/^[a-z0-9]+exam$|^exam\d+$/u.test(params.get('mode') || '') ||
          !/^\d+(,\d+)*$/u.test(params.get('ids') || '')) return;
      link.href = `lernen.html?${params}#trainer`;
      link.hidden = false;
    } catch { /* Ohne verfügbaren Tab-Speicher gibt es keinen Fortsetzungslink. */ }
  }

  /** @returns {void} Zeigt den letzten Katalog; fehlende Kennzahlen bleiben ausdrücklich unbekannt. */
  function refresh() {
    let summary;
    summary = readSummary();
    const card = catalogue(summary);
    fallback?.toggleAttribute('data-empty', !card);
    root.querySelector('[data-overview-title]').textContent = card ?
      `Zuletzt: ${card.querySelector('h3').textContent}` : 'Dein Lernüberblick';
    for (const name of ['answered', 'correct', 'wrong', 'bookmarked']) {
      root.querySelector(`[data-overview=${name}]`).textContent = card ?
        (name === 'answered' ? `${summary.answered} / ${card.dataset.questionCount}` : summary[name]) : '—';
    }
    root.querySelector('[data-overview-note]').textContent = card ?
      (summary.checked ? `${summary.checked} Fragen geprüft · ${Math.round(summary.correct / summary.checked * 100)} % davon richtig.` :
        'In diesem Katalog ist noch keine Antwort geprüft.') :
      'Sobald du Fragen bearbeitest, erscheint hier dein persönlicher Lernfortschritt.';
    const continueLink = root.querySelector('[data-overview-continue]');
    continueLink.href = card ? continuationLink(card) : 'lernen.html';
    continueLink.textContent = card ? 'Weiterlernen ↗' : 'Lernen starten ↗';
    refreshProgress(summary);
    refreshExamLink();
    compare();
  }

  window.addEventListener('pageshow', refresh);
  window.addEventListener('lhundg:profile-change', refresh);
  window.addEventListener('lhundg:profile-deleted', refresh);
  window.addEventListener('storage', refresh);
  refresh();
})();
