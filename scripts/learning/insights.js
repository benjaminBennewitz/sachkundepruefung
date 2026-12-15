/* scripts/learning/insights.js */

/**
 * @file Kennzahlen des aktiven Lernkatalogs.
 * @description Leitet Fortschritt aus dem vorhandenen Zustand ab und speichert eine kleine lokale Übersicht.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

(trainer => {
  /**
   * Zählt ausschließlich bekannte Fragen und tatsächlich geprüfte, vollständige Antworten.
   * @param {TrainerSession} session Aktiver Lernzustand.
   * @returns {object|null} Katalogübersicht; Prüfungen bleiben bis zur regulären Auswertung ohne Kennzahlen.
   */
  function calculate(session) {
    if (session.isExam) return null;
    const core = window.LHUNDG_CORE;
    let answered = 0;
    let checked = 0;
    let correct = 0;
    let bookmarked = 0;
    for (const question of session.questions) {
      const answers = session.state.answers.get(question.id) || new Set();
      const complete = core.complete(question, answers);
      if (complete) answered += 1;
      if (complete && session.state.checked.get(question.id) === core.answerSignature(answers)) {
        checked += 1;
        if (core.exact(answers, question.correct)) correct += 1;
      }
      if (session.state.bookmarks.has(question.id)) bookmarked += 1;
    }
    return { version: 1, mode: session.mode, total: session.questions.length, answered, checked,
      correct, wrong: checked - correct, bookmarked };
  }
  /**
   * Aktualisiert kleine Kennzahlen, ohne den Fragenraum oder Lernzustand zu verändern.
   * @param {TrainerSession} session Aktiver Lernzustand.
   * @returns {void} Kein Rückgabewert.
   */
  function refresh(session) {
    const root = document.getElementById('learningInsights');
    if (!root) return;
    const summary = calculate(session);
    root.hidden = !summary;
    if (!summary) return;
    for (const name of ['correct', 'wrong', 'bookmarked']) {
      root.querySelector(`[data-insight=${name}]`).textContent = summary[name];
    }
    const accuracy = root.querySelector('[data-insight=accuracy]');
    const share = summary.checked ? summary.correct / summary.checked : 0;
    accuracy.hidden = !summary.checked;
    accuracy.value = share;
    root.querySelector('[data-insight=note]').textContent = summary.checked
      ? `${summary.correct} von ${summary.checked} richtig · ${Math.round(share * 100)} %`
      : 'Noch keine Antworten geprüft.';
    const serialized = JSON.stringify(summary);
    const key = session.storageKey('lhundg-overview-v1');
    try {
      if (localStorage.getItem(key) !== serialized) {
        localStorage.setItem(key, serialized);
      }
    } catch {
      /* Die laufenden Kennzahlen funktionieren auch bei gesperrtem Browserspeicher. */
    }
  }
  /** Berechnet vorhandene, profilgebundene Lernstände ohne eine Trainersitzung zu öffnen. */
  function calculateStored(mode, questions, answers, meta) {
    const core = window.LHUNDG_CORE;
    ({ answers, meta } = core.migrateLearningState(answers, meta, questions));
    const state = {
      answers: core.validAnswers(answers, questions),
      checked: new Map(questions.map(({ id }) => [id, meta?.checked?.[id]])),
      bookmarks: new Set(Array.isArray(meta?.bookmarks) ? meta.bookmarks : [])
    };
    const summary = calculate({ mode, questions, state });
    return state.answers.size || summary.bookmarked ? summary : null;
  }

  trainer.Insights = Object.freeze({ calculate, calculateStored, refresh });

  const resultPrefix = 'lhundg-exam-result-v1:';
  const archivedExams = Object.freeze({
    exam11: { examCount: 30, title: '§-11-Übungsrunde' },
    recklinghausenexam: { examCount: 60, title: 'Kreis Recklinghausen' }
  });
  /** Liefert Metadaten abgeschlossener Tests auch auf Seiten ohne alle verfügbaren Simulationen. */
  function historyProfile(mode, profiles) {
    if (Object.hasOwn(profiles, mode)) return profiles[mode];
    if (Object.hasOwn(archivedExams, mode)) return archivedExams[mode];
    return window.LHUNDG_REGIONAL_EXAMS?.historyProfile(mode) || null;
  }
  const dateFormat = new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium', timeStyle: 'short' });
  const pointFormat = new Intl.NumberFormat('de-DE', { signDisplay: 'exceptZero', maximumFractionDigits: 1 });
  /**
   * Speichert jeden Abschluss als eigenen Eintrag für das aktive Personenprofil.
   * @param {TrainerSession} session Aktive Prüfungssitzung.
   * @param {object} score Ergebnis der vorhandenen Wertung.
   */
  function record(session, score) {
    const { config, mode } = session;
    const time = Date.now();
    const id = window.crypto?.randomUUID?.() || `${time.toString(36)}-${Math.random().toString(36).slice(2)}`;
    const passed = score.sectionScore?.passed ?? (config.passCount === null ? null : score.correct >= config.passCount);
    session.write('localStorage', resultPrefix + id, { mode, time, correct: score.correct, total: score.total, passed,
      ...(session.freeSettings ? { freeSettings: session.freeSettings } : {}) });
  }
  /**
   * Liest abgeschlossene Versuche dieser Person in zeitlicher Reihenfolge.
   * @param {TrainerSession} session Aktives Personenprofil und bekannte Tests.
   * @returns {object[]} Geprüfte Ergebniszeilen.
   */
  function readHistory(session) {
    const prefix = session.storageKey(resultPrefix);
    try {
      const storage = window.localStorage;
      const results = [];
      for (let index = 0; index < storage.length; index++) {
        const key = storage.key(index);
        if (!key?.startsWith(prefix)) continue;
        let entry;
        try { entry = JSON.parse(storage.getItem(key)); } catch { continue; }
        if (validResult(entry, session.profiles)) results.push({ ...entry, id: key.slice(prefix.length) });
      }
      return results.sort((first, second) => first.time - second.time);
    } catch {
      return [];
    }
  }
  /** @param {object|null} row Gespeicherter Versuch. @param {object} profiles Bekannte Profile. @returns {boolean} Gültige Daten. */
  function validResult(row, profiles) {
    const free = row?.mode === 'freeexam' && trainer.FreeExam?.validate(row.freeSettings);
    const count = free ? free.count : historyProfile(row?.mode, profiles)?.examCount;
    return Boolean(row && count === row.total && (row.mode !== 'freeexam' ? row.freeSettings === undefined : (free && row.passed === (row.correct >= Math.ceil(count * free.percent / 100)))) &&
      Number.isInteger(row.total) && row.total > 0 && Number.isInteger(row.correct) && row.correct >= 0 &&
      row.correct <= row.total && Number.isSafeInteger(row.time) && row.time > 0 && row.time <= 8.64e15 &&
      [true, false, null].includes(row.passed));
  }
  /** Prüft die vollständige Verlaufssicherung vor der Übernahme in die aktive Person. */
  function validateHistory(rows, profiles) {
    if (!Array.isArray(rows) || rows.some(row => !validResult(row, profiles) ||
        typeof row.id !== 'string' || !/^[a-z0-9-]{8,80}$/u.test(row.id) ||
        (row.sample !== undefined && typeof row.sample !== 'boolean'))) {
      throw new Error('Die Datei enthält ungültige Testergebnisse.');
    }
    if (new Set(rows.map(row => row.id)).size !== rows.length) {
      throw new Error('Die Datei enthält doppelte Kennungen für Testergebnisse.');
    }
    return rows.map(({ id, mode, time, correct, total, passed, sample, freeSettings }) =>
      ({ id, mode, time, correct, total, passed, ...(sample ? { sample: true } : {}),
        ...(mode === 'freeexam' ? { freeSettings: trainer.FreeExam.validate(freeSettings) } : {}) }));
  }
  /** Ergänzt Versuche anhand ihrer ursprünglichen Kennung und überspringt vorhandene Einträge. */
  function mergeHistory(session, rows) {
    const known = new Set(readHistory(session).map(row => row.id));
    for (const { id, ...entry } of rows) {
      if (!known.has(id)) session.write('localStorage', resultPrefix + id, entry);
    }
  }
  /** @param {object} entry Ergebniszeile. @returns {number} Anteil richtig beantworteter Fragen in Prozent. */
  function percent(entry) {
    return entry.correct / entry.total * 100;
  }
  /** Zeigt die Testergebnisse in der Auswertung. */
  function appendHistory(container, session) {
    const dom = trainer.dom;
    const history = dom.node('section', undefined, 'exam-history');
    history.setAttribute('aria-labelledby', 'examHistoryHeading');
    const heading = dom.node('h4', 'Testergebnisse');
    heading.id = 'examHistoryHeading';
    history.append(heading);
    container.append(history);
    const refresh = () => { history.replaceChildren(heading); renderAttempts(history, session, refresh); };
    refresh();
  }
  /** Rendert dieselben Versuche in der Auswertung und im persönlichen Lernüberblick. */
  function renderAttempts(history, session, refresh) {
    const dom = trainer.dom;
    const rows = readHistory(session);
    if (!rows.length) {
      history.append(dom.node('p', 'Hier erscheinen deine abgeschlossenen Übungstests.', 'microcopy'));
      return;
    }

    const groups = groupAttempts(rows, session.profiles);
    const current = session.isExam && groups.some(group => group.key === session.mode)
      ? session.mode : attemptGroupKey(rows.at(-1));
    for (const { key, title, attempts, sample } of groups) {
      appendProfileHistory(history, title + (sample ? ' · Beispielverlauf' : ''), attempts, key === current, session, refresh);
    }
    if (trainer.ExamHistoryActions) history.append(trainer.ExamHistoryActions.forAll(rows, session, refresh));
  }
  /** Bildet getrennte Gruppen für echte und importierte Beispielversuche. */
  function groupAttempts(rows, profiles) {
    const groups = new Map();
    for (const row of rows) {
      const key = attemptGroupKey(row);
      if (!groups.has(key)) groups.set(key, { key, title: row.freeSettings?.name || historyProfile(row.mode, profiles).title, sample: row.sample, attempts: [] });
      groups.get(key).attempts.push(row);
    }
    return [...groups.values()];
  }
  /** @param {object} row Versuch. @returns {string} Eindeutige Fundstelle der Testreihe. */
  function attemptGroupKey(row) {
    const key = row.freeSettings?.kind === 'custom' ? `free:${JSON.stringify(row.freeSettings)}` : row.mode;
    return row.sample ? `demo:${key}` : key;
  }
  /** @param {HTMLElement} parent Ergebnisverlauf. @param {string} title Testname. @param {object[]} rows Versuche. @param {boolean} open Ausklappzustand. */
  function appendProfileHistory(parent, title, rows, open, session, refresh) {
    const dom = trainer.dom;
    const group = dom.node('details', undefined, 'exam-history-profile');
    const change = percent(rows.at(-1)) - percent(rows[0]);
    const best = Math.round(rows.reduce((highest, row) => Math.max(highest, percent(row)), 0));
    const label = rows.length === 1 ? '1 Versuch' : `${rows.length} Versuche`;
    group.open = open;
    group.append(
      dom.node('summary', `${title} · ${label}`),
      dom.node('p', `Zuletzt ${Math.round(percent(rows.at(-1)))} % · Bestwert ${best} %` +
        (rows.length > 1 ? ` · Seit dem ersten Test ${pointFormat.format(change)} Prozentpunkte` : ''), 'microcopy')
    );
    if (rows.length > 1) group.append(createCurve(rows.slice(-12)));
    group.append(createAttemptTable(rows, session, refresh));
    parent.append(group);
  }
  /** @param {object[]} rows Bis zu zwölf letzte Versuche. @returns {HTMLElement} Verlauf mit einer Prozentachse. */
  function createCurve(rows) {
    const dom = trainer.dom;
    const chart = dom.node('div', undefined, 'exam-history-curve');
    chart.setAttribute('aria-hidden', 'true');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 360 112');
    const points = rows.map((row, index) => [rows.length === 1 ? 180 : 5 + index * 350 / (rows.length - 1), 6 + (100 - percent(row))]);
    const line = document.createElementNS(svg.namespaceURI, 'polyline');
    line.setAttribute('points', points.map(point => point.join(',')).join(' '));
    svg.append(line);
    for (const [x, y] of points) {
      const dot = document.createElementNS(svg.namespaceURI, 'circle');
      dot.setAttribute('cx', x);
      dot.setAttribute('cy', y);
      dot.setAttribute('r', 3);
      svg.append(dot);
    }
    chart.append(dom.node('div', '100 %', 'exam-history-axis'), svg, dom.node('div', '0 %', 'exam-history-axis'),
      dom.node('p', rows.length === 1 ? 'Erster Versuch' : `Letzte ${rows.length} Versuche, von links nach rechts`, 'microcopy'));
    return chart;
  }
  /** @param {object[]} rows Vollständiger Ergebnisverlauf des Profils. @returns {HTMLElement} Zugängliche Einzelwerte. */
  function createAttemptTable(rows, session, refresh) {
    const dom = trainer.dom;
    const wrapper = dom.node('details', undefined, 'exam-history-attempts');
    wrapper.append(dom.node('summary', 'Einzelne Versuche anzeigen'), createAttemptList(rows, session, refresh));
    return wrapper;
  }
  /** @param {object[]} rows Versuche in Anzeigereihenfolge. @returns {HTMLOListElement} Zugängliche Einzelwerte. */
  function createAttemptList(rows, session, refresh) {
    const dom = trainer.dom;
    const list = dom.node('ol', undefined, 'exam-history-list');
    for (const row of [...rows].reverse()) {
      const item = dom.node('li');
      const kind = row.freeSettings ? 'goal' : historyProfile(row.mode, trainer.profiles)?.resultKind;
      const status = row.passed === null ? 'Lernquote'
        : kind === 'goal' ? (row.passed ? 'Übungsziel erreicht' : 'Übungsziel nicht erreicht')
          : kind === 'written' ? (row.passed ? 'Übungsteil bestanden' : 'Übungsteil nicht bestanden')
            : row.passed ? 'Bestanden' : 'Nicht bestanden';
      const date = dom.node('time', dateFormat.format(row.time));
      date.dateTime = new Date(row.time).toISOString();
      item.append(date, dom.node('strong', `${row.correct} / ${row.total} · ${Math.round(percent(row))} %`), dom.node('span', status));
      if (row.freeSettings) {
        const { topics, percent, minutes } = row.freeSettings;
        item.append(dom.node('p', `${topics.join(', ')} · ${percent} % zum Bestehen · ${minutes === null ? 'Kein Zeitlimit' : minutes + ' Min.'}`, 'microcopy exam-attempt-config'));
      }
      if (trainer.ExamHistoryActions && session) item.append(trainer.ExamHistoryActions.forRow(row, session, refresh));
      list.append(item);
    }
    return list;
  }
  /** Zeigt den Verlauf der aktiven Person, ohne auf der Startseite Fragenbestände zu laden. */
  function showOverview(container) {
    const regional = Object.values(window.LHUNDG_REGIONAL_EDITIONS || {})
      .filter(edition => edition.exam)
      .map(({ title, exam }) => [exam.mode, { title, examCount: exam.examCount }]);
    const profiles = { ...trainer.profiles, ...Object.fromEntries(regional) };
    const person = window.LHUNDG_LEARNERS?.current();
    const storageKey = base => window.LHUNDG_LEARNERS?.key(base, person?.id) || base;
    container.replaceChildren();
    const session = { profiles, storageKey };
    const rows = readHistory(session);
    const refresh = () => showOverview(container);
    renderOverview(container, groupAttempts(rows, profiles), session, refresh);
    if (rows.length && trainer.ExamHistoryActions) container.append(trainer.ExamHistoryActions.forAll(rows, session, refresh));
  }
  /** Zeigt die Testreihen als Auswahlliste und eine Auswertung mit allen gespeicherten Werten. */
  function renderOverview(container, groups, session, refresh) {
    const dom = trainer.dom;
    if (!groups.length) {
      container.append(dom.node('p', 'Hier erscheinen deine abgeschlossenen Übungstests.', 'microcopy'));
      return;
    }

    groups.sort((first, second) => second.attempts.at(-1).time - first.attempts.at(-1).time);
    const list = dom.node('ul', undefined, 'exam-overview-tests');
    list.setAttribute('aria-label', 'Testreihen');
    const panel = dom.node('section', undefined, 'exam-overview-panel');
    panel.id = 'overviewExamSelection';
    panel.setAttribute('aria-labelledby', 'overviewExamSelectionTitle');

    if (groups.length === 1) {
      container.append(panel);
      renderOverviewDetails(panel, groups[0], session, refresh);
      return;
    }

    const more = dom.node('details');
    const extra = dom.node('ul', undefined, 'exam-overview-tests');
    more.append(dom.node('summary', 'Weitere Testreihen anzeigen'), extra);
    const choices = groups.map((group, index) => {
      const count = group.attempts.length;
      const item = dom.node('li');
      const button = dom.node('button', undefined, 'exam-overview-choice');
      button.type = 'button';
      button.setAttribute('aria-controls', panel.id);
      button.append(
        dom.node('strong', group.title),
        dom.node('span', `${count} ${count === 1 ? 'Versuch' : 'Versuche'} · zuletzt ${Math.round(percent(group.attempts.at(-1)))} %`),
        ...(group.sample ? [dom.node('span', 'Beispielverlauf', 'exam-overview-example')] : [])
      );
      button.addEventListener('click', () => select(group, button));
      item.append(button);
      (index < 5 ? list : extra).append(item);
      return button;
    });

    function select(group, button) {
      for (const choice of choices) choice.setAttribute('aria-pressed', String(choice === button));
      panel.replaceChildren();
      renderOverviewDetails(panel, group, session, refresh);
    }

    if (groups.length > 5) {
      const item = dom.node('li');
      item.append(more);
      list.append(item);
    }
    container.append(list, panel);
    select(groups[0], choices[0]);
  }
  /** Rendert Kurve, Kennzahlen und Versuchswerte der gewählten Testreihe. */
  function renderOverviewDetails(panel, { title, sample, attempts }, session, refresh) {
    const dom = trainer.dom;
    const heading = dom.node('h4', title);
    heading.id = 'overviewExamSelectionTitle';
    const stats = dom.node('dl', undefined, 'exam-overview-stats');
    const latest = Math.round(percent(attempts.at(-1)));
    const best = Math.round(attempts.reduce((highest, row) => Math.max(highest, percent(row)), 0));
    const change = percent(attempts.at(-1)) - percent(attempts[0]);
    const values = [['Zuletzt', `${latest} %`], ['Bestwert', `${best} %`]];
    if (attempts.length > 1) values.push(['Seit dem ersten Versuch', `${pointFormat.format(change)} Prozentpunkte`]);
    for (const [label, value] of values) {
      const item = dom.node('div');
      item.append(dom.node('dt', label), dom.node('dd', value));
      stats.append(item);
    }
    panel.append(heading);
    if (sample) panel.append(dom.node('p', 'Beispielverlauf', 'exam-overview-example'));
    const breakdown = dom.node('div', undefined, 'exam-overview-breakdown');
    const history = dom.node('div', undefined, 'exam-overview-values');
    history.append(dom.node('h5', 'Einzelne Versuche'), createAttemptList(attempts.slice(-5), session, refresh));
    if (attempts.length > 5) {
      const older = dom.node('details', undefined, 'exam-history-attempts');
      older.append(dom.node('summary', 'Weitere Versuche anzeigen'), createAttemptList(attempts.slice(0, -5), session, refresh));
      history.append(older);
    }
    if (attempts.length > 1) breakdown.append(createCurve(attempts.slice(-12)));
    breakdown.append(history);
    panel.append(stats, breakdown);
  }

  trainer.ExamHistory = Object.freeze({
    record, append: appendHistory, read: readHistory, validate: validateHistory, merge: mergeHistory
  });
  const overview = typeof document === 'undefined' ? null : document.getElementById('overviewExamHistory');
  if (overview) {
    const refresh = () => showOverview(overview);
    for (const event of ['pageshow', 'lhundg:profile-change', 'lhundg:profile-deleted', 'storage']) {
      window.addEventListener(event, refresh);
    }
    refresh();
  }
})(window.LHUNDG_TRAINER);
