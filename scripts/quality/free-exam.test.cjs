/* scripts/quality/free-exam.test.cjs */

/**
 * @file Regressionstests für freie Übungstests.
 * @description Prüft den tatsächlichen Lernpool, die Sitzungswiederherstellung und profilgebundene Sicherungen.
 * @author Benjamin Bennewitz [B²]
 */
const assert = require('node:assert/strict');
const test = require('node:test');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');
const { environment, plain } = require('./learning-fixtures.cjs');

/** Erstellt eine unabhängige Umgebung für den jeweiligen Testfall. */
function setup() {
  const env = environment([
    'data',
    'essen',
    'sources',
    'core',
    'profiles',
    'regional-packs',
    'regional-exams',
    'free-exam',
    'session',
    'progress',
    'insights',
    'results',
    'exam-navigation'
  ]);
  env.scope.document = {
    /** Löst IDs gegen die Testelemente auf. */
    getElementById: name =>
      name === 'testSelect' ? { /** Bildet das Anhängen an den Testknoten ab. */ append() {} } : null,
    /** Ersetzt die native Elementerzeugung durch einen Testknoten. */
    createElement: () => ({})
  };
  vm.runInContext(
    readFileSync(resolve(__dirname, '../learning/regional-catalogues.js'), 'utf8'),
    env.context
  );
  delete env.scope.document;
  env.scope.location.href = 'https://local.invalid/nrw/index.html';
  /** Simuliert die Aktualisierung des aktuellen Verlaufseintrags. */
  env.scope.history.replaceState = (_, __, url) => {
    env.scope.location.href = url.href;
  };
  return { ...env, free: env.trainer.FreeExam };
}
/** Ersetzt den Start der getesteten Sitzung. */
function start(env, config) {
  const url = env.free.createUrl(config);
  env.scope.location.href = url.href;
  return new env.trainer.Session(url.searchParams);
}
/** Reduziert den Vergleich auf stabile Kennungen. */
function ids(session) {
  return Array.from(session.questions, question => question.id);
}

test('Themen werden als Vereinigungsmenge ohne Quellen- und Aufgabenvarianten angeboten', () => {
  const { free, scope } = setup();
  const all = scope.LHUNDG_DATA.allPool;
  assert.equal(all.length, 531);
  const selected = free.pool(['Verhalten', 'Erziehung']);
  assert(
    selected.every(q => scope.LHUNDG_CORE.learningTopics(q).some(t => ['Verhalten', 'Erziehung'].includes(t)))
  );
  assert.equal(new Set(selected.map(q => free.group(q.id))).size, selected.length);
  assert.equal(free.group(2543630663), free.group(2008));
  assert.equal(free.pool(['Schaubilder']).length, 14);
  assert.equal(free.pool([]).length, 0);
  assert.throws(
    () => free.createUrl({ ...free.defaults(), topics: ['Schaubilder'], count: 15 }),
    /Nicht genügend/
  );
});

test('Individueller Test besitzt stabile Bedingungen, eigene Kennung und keinen Timer ohne Wunsch', () => {
  const env = setup();
  const { free, scope } = env;
  const config = { ...free.defaults(), name: 'Recht kompakt', topics: ['Recht'], count: 13, percent: 85 };
  const session = start(env, config);
  assert.equal(session.mode, 'freeexam');
  assert.equal(session.config.passCount, 12);
  assert.equal(session.timeLimit, 0);
  assert.equal(session.questions.length, 13);
  assert(!scope.location.href.includes('Recht'));
  assert(session.attempt);
  assert(session.questions.every(q => scope.LHUNDG_CORE.learningTopics(q).includes('Recht')));
  const q = session.questions[0];
  session.startExamClock();
  session.state.answers.set(q.id, new Set(q.correct));
  session.persist();
  const saved = new URL(scope.location.href);
  const restored = new env.trainer.Session(saved.searchParams);
  assert.equal(restored.answerKey, session.answerKey);
  assert.deepEqual(ids(restored), ids(session));
  assert.equal(restored.state.answers.size, 1);
  assert.equal(restored.examStarted, true);
  const retry = start(env, config);
  assert.notEqual(retry.answerKey, session.answerKey);
  assert.equal(retry.state.answers.size, 0);
  assert.equal(Object.values(env.trainer.profiles).filter(p => p.examCount).length, 22);
});

test('Zeitlimit und Frist überstehen einen Reload unverändert', () => {
  const env = setup();
  const current = start(env, { ...env.free.defaults(), count: 5, minutes: 25 });
  assert.equal(current.timeLimit, 25 * 60_000);
  current.startExamClock();
  const deadline = current.deadline;
  const restored = new env.trainer.Session(new URL(env.scope.location.href).searchParams);
  assert.equal(restored.deadline, deadline);
  assert.equal(restored.attempt, current.attempt);
  assert.deepEqual(ids(restored), ids(current));
});

test('Zufallstests ziehen 30 bis 50 Fragen, 90 Sekunden je Frage und mindestens ein Schaubild', () => {
  const env = setup();
  for (let run = 0; run < 40; run++) {
    const config = env.free.randomSettings();
    assert(config.count >= 30 && config.count <= 50);
    assert.equal(config.minutes, config.count * 1.5);
    const session = start(env, config);
    assert.equal(session.questions.length, config.count);
    assert.equal(session.config.passCount, Math.ceil(config.count * 0.75));
    assert(session.questions.some(q => q.requiresVisual && q.images?.length));
    assert.equal(new Set(ids(session).map(env.free.group)).size, config.count);
  }
});

test('Ungültige Einstellungen und fremde Versuche werden nicht als freier Test geöffnet', () => {
  const env = setup();
  const { free, scope } = env;
  for (const invalid of [
    { count: 101 },
    { percent: 74 },
    { minutes: 0 },
    { topics: ['Unbekannt'] },
    { name: '' }
  ]) {
    assert.equal(free.validate({ ...free.defaults(), ...invalid }), null);
  }
  let person = 'erste';
  scope.LHUNDG_LEARNERS = {
    /** Gibt das im Szenario aktive Profil zurück. */ current: () => ({ id: person }),
    /** Erzeugt den Speicherschlüssel für den simulierten Profilkontext. */ key: (base, id = person) =>
      `${id}:${base}`
  };
  const url = free.createUrl(free.defaults());
  person = 'zweite';
  scope.location.href = url.href;
  assert.equal(new env.trainer.Session(url.searchParams).mode, 'all');
});

test('Persönliche Vorlagen können bearbeitet, getrennt gelöscht und mit Sicherungen zusammengeführt werden', async () => {
  const env = setup();
  const { free, scope, trainer } = env;
  const config = { ...free.defaults(), name: 'Vorlage', count: 10 };
  const id = free.saveTemplate(config);
  free.saveTemplate({ ...config, name: 'Umbenannt' }, id);
  assert.equal(free.templates().length, 1);
  const exam = start(env, config);
  trainer.ExamHistory.record(exam, { correct: 7, total: 10 });
  trainer.ExamHistory.record(exam, { correct: 8, total: 10 });
  const rows = trainer.ExamHistory.read(exam);
  assert.equal(rows.length, 2);
  assert.deepEqual(
    Array.from(rows, r => r.passed),
    [false, true]
  );
  assert.equal(rows[0].freeSettings.name, 'Vorlage');
  const backup = {
    format: 'lhundg-learning',
    version: 1,
    catalogues: {},
    examHistory: plain(rows),
    freeTemplates: plain(free.templates())
  };
  free.deleteTemplate(id);
  assert.equal(free.templates().length, 0);
  assert.equal(trainer.ExamHistory.read(exam).length, 2);
  const progress = new trainer.Progress(exam, {});
  const imported = await progress.readFile({
    size: 1024,
    /** Extrahiert den für den Vergleich relevanten Text. */ text: async () => JSON.stringify(backup)
  });
  free.mergeTemplates(imported.freeTemplates, exam);
  assert.equal(free.templates()[0].config.name, 'Umbenannt');
  trainer.ExamHistory.merge(exam, imported.examHistory);
  assert.equal(trainer.ExamHistory.read(exam).length, 2);
  assert.throws(
    () => trainer.ExamHistory.validate([{ ...rows[0], passed: true }], exam.profiles),
    /ungültige/
  );
  scope.localStorage.removeItem(exam.storageKey('lhundg-exam-result-v1:' + rows[0].id));
  assert.equal(trainer.ExamHistory.read(exam).length, 1);
  assert.equal(free.templates().length, 1);
});

test('Freie Tests ohne Timer lassen sich verwerfen, ohne Vorlagen und frühere Ergebnisse zu löschen', async () => {
  const env = setup();
  const config = { ...env.free.defaults(), count: 10 };
  env.free.saveTemplate(config);
  const current = start(env, config);
  current.startExamClock();
  current.state.answers.set(current.questions[0].id, new Set(current.questions[0].correct));
  current.persist();
  env.trainer.ExamHistory.record(current, { correct: 7, total: 10 });
  const before = plain(env.trainer.ExamHistory.read(current));
  const navigation = new env.trainer.ExamNavigation(current);
  /** Simuliert das Abmelden eines Ereignishandlers. */
  env.scope.removeEventListener = () => {};
  /** Ersetzt die native Bestätigung durch die vorgegebene Testentscheidung. */
  env.scope.LHUNDG_UI.confirm = async () => true;
  /** Bildet den Austausch im simulierten Browserzustand ab. */
  env.scope.location.replace = () => {};
  assert.equal(await navigation.abort(), true);
  assert.equal(env.scope.sessionStorage.getItem(navigation.keys().answers), null);
  assert.equal(env.scope.sessionStorage.getItem(navigation.keys().meta), null);
  assert.deepEqual(plain(env.trainer.ExamHistory.read(current)), before);
  assert.equal(env.free.templates().length, 1);
});
