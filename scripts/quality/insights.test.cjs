/* scripts/quality/insights.test.cjs */

/**
 * @file Kennzahlen ohne erfundene Erfolge oder zusammengezählte Quellkataloge.
 * @description Prüft tatsächliche Katalogzustände, Prüfungstrennung und den kleinen Startseitenüberblick.
 * @author Benjamin Bennewitz [B²]
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');
const { environment, session } = require('./learning-fixtures.cjs');

/** @returns {object} Echte Lernmodule einschließlich der neuen Kennzahlen. */
function setup() {
  return environment(['data', 'essen', 'core', 'profiles', 'session', 'insights']);
}

test('Richtig und falsch zählen nur vollständige, ausdrücklich geprüfte Antworten', () => {
  const env = setup();
  const current = session(env);
  const questions = current.questions.filter(q => q.type !== 'mapping' && q.correct.length < q.options.length).slice(0, 3);
  const [right, wrong, untested] = questions;
  current.state.answers.set(right.id, new Set(right.correct));
  current.state.answers.set(wrong.id, new Set([wrong.options.find(option => !wrong.correct.includes(option))]));
  current.state.answers.set(untested.id, new Set(untested.correct));
  current.state.checked.set(right.id, current.signature(right));
  current.state.checked.set(wrong.id, current.signature(wrong));
  current.state.bookmarks.add(untested.id);
  current.state.bookmarks.add(999999);
  const result = env.trainer.Insights.calculate(current);
  assert.equal(result.total, 400);
  assert.equal(result.answered, 3);
  assert.equal(result.checked, 2);
  assert.equal(result.correct, 1);
  assert.equal(result.wrong, 1);
  assert.equal(result.bookmarked, 1);
});

test('Eine unvollständige Zuordnung wird auch bei veraltetem Prüfeintrag nicht als geprüft gezählt', () => {
  const env = setup();
  const current = session(env, 'mode=rhein97');
  const question = current.questions.find(q => q.type === 'mapping');
  current.state.answers.set(question.id, new Set([question.correct[0]]));
  current.state.checked.set(question.id, current.signature(question));
  const result = env.trainer.Insights.calculate(current);
  assert.equal(result.answered, 0);
  assert.equal(result.checked, 0);
});

test('Eine nach der Prüfung geänderte Antwort erhöht die Quote nicht weiter', () => {
  const env = setup();
  const current = session(env);
  const question = current.questions.find(q => q.type !== 'mapping' && q.correct.length < q.options.length);
  current.state.answers.set(question.id, new Set(question.correct));
  current.state.checked.set(question.id, current.signature(question));
  current.state.answers.set(question.id, new Set([question.options.find(value => !question.correct.includes(value))]));
  const result = env.trainer.Insights.calculate(current);
  assert.equal(result.answered, 1);
  assert.equal(result.checked, 0);
  assert.equal(result.correct, 0);
});

test('Prüfungssimulationen geben keine vorzeitigen Kennzahlen heraus', () => {
  const env = setup();
  const current = session(env, 'mode=exam34');
  const question = current.questions[0];
  current.state.answers.set(question.id, new Set(question.correct));
  current.state.checked.set(question.id, current.signature(question));
  assert.equal(env.trainer.Insights.calculate(current), null);
});

test('Eine lokale Übersicht enthält nur Zähler; unveränderte Anzeige schreibt nicht erneut', () => {
  const env = setup();
  const current = session(env);
  const nodes = {};
  const root = { querySelector: selector => nodes[selector] ||= {} };
  env.scope.document = { getElementById: () => root };
  let writes = 0;
  const original = env.scope.localStorage.setItem;
  env.scope.localStorage.setItem = (key, value) => { writes += 1; original(key, value); };
  env.trainer.Insights.refresh(current);
  env.trainer.Insights.refresh(current);
  assert.equal(writes, 1);
  const saved = JSON.parse(env.scope.localStorage.getItem('lhundg-overview-v1'));
  assert.deepEqual(Object.keys(saved).sort(), ['version', 'mode', 'total', 'answered', 'checked', 'correct', 'wrong', 'bookmarked'].sort());
  assert.equal(saved.answered, 0);
  assert.equal(saved.checked, 0);
});

/**
 * Öffnet das echte Startseitenmodul mit einem kontrollierten, lokalen Speicherstand.
 * @param {object|null} saved Ungeprüfte Übersicht.
 * @param {number} [count=400] Aktuelle Größe der statischen Katalogkarte.
 * @returns {object} Angezeigte Werte und Rückruf für geänderte Speicherdaten.
 */
function overview(saved, count = 400) {
  const nodes = {};
  const events = {};
  const card = { dataset: { catalogueMode: 'all', questionCount: String(count) },
    querySelector: selector => selector === 'h3' ? { textContent: 'Alle Quellen' } :
      { getAttribute: () => 'lernen.html?mode=all' } };
  const scope = {
    document: {
      getElementById: () => ({ querySelector: selector => nodes[selector] ||= {} }),
      querySelectorAll: () => [card]
    },
    localStorage: { getItem: () => JSON.stringify(saved) },
    addEventListener(name, callback) { events[name] = callback; }
  };
  scope.window = scope;
  vm.runInNewContext(readFileSync(resolve(__dirname, '../ui/learning-overview.js'), 'utf8'), scope);
  return { nodes, clear() { saved = null; events.storage({ key: null }); } };
}

test('Fehlende oder widersprüchliche Startseitenwerte werden nicht als Nullerfolg ausgegeben', () => {
  for (const value of [null, { version: 1, mode: 'unknown' },
    { version: 1, mode: 'all', total: 400, answered: 2, checked: 3, correct: 3, wrong: 0, bookmarked: 0 }]) {
    const view = overview(value);
    assert.equal(view.nodes['[data-overview=correct]'].textContent, '—');
    assert.equal(view.nodes['[data-overview-continue]'].href, 'lernen.html');
  }
});

test('Der Überblick zeigt nur den zuletzt verwendeten Katalog und reagiert auf gelöschten Speicher', () => {
  const view = overview({ version: 1, mode: 'all', total: 400, answered: 10, checked: 8, correct: 6, wrong: 2, bookmarked: 3 });
  assert.equal(view.nodes['[data-overview=answered]'].textContent, '10 / 400');
  assert.equal(view.nodes['[data-overview-continue]'].href, 'lernen.html?mode=all');
  assert.match(view.nodes['[data-overview-note]'].textContent, /75 %/);
  view.clear();
  assert.equal(view.nodes['[data-overview=correct]'].textContent, '—');
});

test('Der Überblick zeigt den bisherigen Lernstand mit der aktualisierten Kataloggröße', () => {
  const view = overview({ version: 1, mode: 'all', total: 400, answered: 10, checked: 8, correct: 6, wrong: 2, bookmarked: 3 }, 750);
  assert.equal(view.nodes['[data-overview=answered]'].textContent, '10 / 750');
  assert.equal(view.nodes['[data-overview=correct]'].textContent, 6);
  assert.equal(view.nodes['[data-overview-continue]'].href, 'lernen.html?mode=all');
});

test('Die beworbenen Katalog- und Testgrößen entsprechen den tatsächlichen Profilen', () => {
  const env = environment(['data', 'essen', 'core', 'profiles', 'regional-packs', 'regional-catalogues']);
  const html = readFileSync(resolve(__dirname, '../../index.html'), 'utf8');
  const cards = [...html.matchAll(/data-catalogue-mode="([^"]+)" data-question-count="(\d+)"/g)];
  assert.equal(cards.length, Object.values(env.trainer.profiles).filter(profile => profile.key).length);
  for (const [, mode, count] of cards) {
    const ids = mode === 'all' ? env.scope.LHUNDG_REGIONAL_PACKS.allQuestionIds : null;
    assert.equal(Number(count), (ids || env.scope.LHUNDG_DATA[env.trainer.profiles[mode].pool]).length);
  }
  const tests = [...html.matchAll(/href="lernen.html\?mode=([^"]+)"><strong>(\d+)<\/strong>/g)];
  assert.equal(tests.length, 5);
  const regionalExam = env.scope.LHUNDG_REGIONAL_EDITIONS['rhein-berg'].exam;
  for (const [, mode, count] of tests) {
    const profile = mode === regionalExam.mode ? regionalExam : env.trainer.profiles[mode];
    assert.equal(Number(count), profile.examCount);
  }
  assert(!html.includes('scripts/learning/data.js'));
});

test('Testabschlüsse speichern Quote und Bewertung getrennt nach Person und Testprofil', () => {
  const env = setup();
  env.scope.LHUNDG_LEARNERS = {
    current: () => ({ id: 'regional-test' }),
    key: (base, id) => `test:${id}:${base}`
  };
  const mg = session(env, '?mode=mgexam');
  const kammer = session(env, '?mode=exam11');
  const { ExamHistory } = env.trainer;
  ExamHistory.record(mg, { correct: 106, total: 119 });
  ExamHistory.record(mg, { correct: 114, total: 119 });
  ExamHistory.record(kammer, { correct: 26, total: 30 });
  const result = ExamHistory.read(mg);
  assert.equal(result.length, 3);
  assert.equal(result.filter(row => row.mode === 'mgexam').length, 2);
  assert.equal(result.find(row => row.mode === 'mgexam').passed, true);
  assert.equal(result.find(row => row.mode === 'exam11').passed, null);
  mg.learnerId = 'zweite-person';
  assert.equal(ExamHistory.read(mg).length, 0);
});

test('Nur der erste vollständige Testabschluss ergänzt den Verlauf', () => {
  const env = environment(['data', 'essen', 'core', 'profiles', 'session', 'insights', 'results']);
  const exam = session(env, '?mode=mgexam');
  for (const q of exam.questions.slice(0, 110)) exam.state.answers.set(q.id, new Set(q.correct));
  const results = new env.trainer.Results(exam, { render() {} });
  results.render = () => {};
  results.show = () => {};
  results.completeEvaluation(exam.questions, false);
  results.completeEvaluation(exam.questions, false);
  const history = env.trainer.ExamHistory.read(exam);
  assert.equal(history.length, 1);
  assert.equal(history[0].correct, 110);
  assert.equal(history[0].total, 119);
});
