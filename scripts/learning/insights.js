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
      if (complete && session.state.checked.get(question.id) === session.signature(question)) {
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
    const accuracy = summary.checked ? Math.round(summary.correct / summary.checked * 100) : null;
    root.querySelector('[data-insight=note]').textContent = accuracy === null ?
      'Richtig und falsch zählen erst nach dem Prüfen.' :
      `${accuracy} % von ${summary.checked} geprüften Fragen richtig.`;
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

  trainer.Insights = Object.freeze({ calculate, refresh });

  const resultPrefix = 'lhundg-exam-result-v1:';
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
    session.write('localStorage', resultPrefix + id, { mode, time, correct: score.correct, total: score.total, passed });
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
        const entry = session.read('localStorage', resultPrefix + key.slice(prefix.length));
        if (validResult(entry, session.profiles)) results.push(entry);
      }
      return results.sort((first, second) => first.time - second.time);
    } catch {
      return [];
    }
  }

  /** @param {object|null} row Gespeicherter Versuch. @param {object} profiles Bekannte Profile. @returns {boolean} Gültige Daten. */
  function validResult(row, profiles) {
    return Boolean(row && Object.hasOwn(profiles, row.mode) && profiles[row.mode].examCount === row.total &&
      Number.isInteger(row.total) && row.total > 0 && Number.isInteger(row.correct) && row.correct >= 0 &&
      row.correct <= row.total && Number.isSafeInteger(row.time) && row.time > 0 && row.time <= 8.64e15 &&
      [true, false, null].includes(row.passed));
  }

  /** @param {object} entry Ergebniszeile. @returns {number} Anteil richtig beantworteter Fragen in Prozent. */
  function percent(entry) {
    return entry.correct / entry.total * 100;
  }

  /** @param {HTMLElement} container Auswertung. @param {TrainerSession} session Aktive Sitzung. */
  function appendHistory(container, session) {
    const dom = trainer.dom;
    const rows = readHistory(session);
    const history = dom.node('section', undefined, 'exam-history');
    history.setAttribute('aria-labelledby', 'examHistoryHeading');
    const heading = dom.node('h4', 'Testergebnisse');
    heading.id = 'examHistoryHeading';
    history.append(heading);
    container.append(history);
    if (!rows.length) {
      history.append(dom.node('p', 'Hier erscheinen deine abgeschlossenen Übungstests.', 'microcopy'));
      return;
    }

    const groups = new Map();
    for (const row of rows) {
      if (!groups.has(row.mode)) groups.set(row.mode, []);
      groups.get(row.mode).push(row);
    }
    const current = session.isExam && groups.has(session.mode) ? session.mode : rows.at(-1).mode;
    for (const [mode, attempts] of groups) {
      appendProfileHistory(history, session.profiles[mode].title, attempts, mode === current);
    }
  }

  /** @param {HTMLElement} parent Ergebnisverlauf. @param {string} title Testname. @param {object[]} rows Versuche. @param {boolean} open Ausklappzustand. */
  function appendProfileHistory(parent, title, rows, open) {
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
    group.append(createAttemptTable(rows));
    parent.append(group);
  }

  /** @param {object[]} rows Bis zu zwölf letzte Versuche. @returns {HTMLElement} Verlauf mit einer Prozentachse. */
  function createCurve(rows) {
    const dom = trainer.dom;
    const chart = dom.node('div', undefined, 'exam-history-curve');
    chart.setAttribute('aria-hidden', 'true');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 360 112');
    const points = rows.map((row, index) => [5 + index * 350 / (rows.length - 1), 6 + (100 - percent(row))]);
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
      dom.node('p', `Letzte ${rows.length} Versuche, von links nach rechts`, 'microcopy'));
    return chart;
  }

  /** @param {object[]} rows Vollständiger Ergebnisverlauf des Profils. @returns {HTMLElement} Zugängliche Einzelwerte. */
  function createAttemptTable(rows) {
    const dom = trainer.dom;
    const wrapper = dom.node('details', undefined, 'exam-history-attempts');
    const list = dom.node('ol', undefined, 'exam-history-list');
    for (const row of rows) {
      const item = dom.node('li');
      const status = row.passed === null ? 'Lernquote' : row.passed ? 'Bestanden' : 'Nicht bestanden';
      const date = dom.node('time', dateFormat.format(row.time));
      date.dateTime = new Date(row.time).toISOString();
      item.append(date, dom.node('strong', `${row.correct} / ${row.total} · ${Math.round(percent(row))} %`), dom.node('span', status));
      list.append(item);
    }
    wrapper.append(dom.node('summary', 'Einzelne Versuche anzeigen'), list);
    return wrapper;
  }

  trainer.ExamHistory = Object.freeze({ record, append: appendHistory, read: readHistory });
})(window.LHUNDG_TRAINER);
