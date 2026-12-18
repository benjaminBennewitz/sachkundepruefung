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
  const questions = current.questions
    .filter(q => q.type !== 'mapping' && q.correct.length < q.options.length)
    .slice(0, 3);
  const [right, wrong, untested] = questions;
  current.state.answers.set(right.id, new Set(right.correct));
  current.state.answers.set(
    wrong.id,
    new Set([wrong.options.find(option => !wrong.correct.includes(option))])
  );
  current.state.answers.set(untested.id, new Set(untested.correct));
  current.state.checked.set(right.id, current.signature(right));
  current.state.checked.set(wrong.id, current.signature(wrong));
  current.state.bookmarks.add(untested.id);
  current.state.bookmarks.add(999999);
  const result = env.trainer.Insights.calculate(current);
  assert.equal(result.total, 398);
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
  current.state.answers.set(
    question.id,
    new Set([question.options.find(value => !question.correct.includes(value))])
  );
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
  const root = {
    /** Löst den im Test benötigten Selektor ohne Browser auf. */ querySelector: selector =>
      (nodes[selector] ||= {})
  };
  env.scope.document = { /** Löst IDs gegen die Testelemente auf. */ getElementById: () => root };
  let writes = 0;
  const original = env.scope.localStorage.setItem;
  /** Hält Schreibzugriffe im lokalen Testbestand. */
  env.scope.localStorage.setItem = (key, value) => {
    writes += 1;
    original(key, value);
  };
  env.trainer.Insights.refresh(current);
  env.trainer.Insights.refresh(current);
  assert.equal(writes, 1);
  const saved = JSON.parse(env.scope.localStorage.getItem('lhundg-overview-v1'));
  assert.deepEqual(
    Object.keys(saved).sort(),
    ['version', 'mode', 'total', 'answered', 'checked', 'correct', 'wrong', 'bookmarked'].sort()
  );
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
  const card = {
    dataset: { catalogueMode: 'all', questionCount: String(count) },
    /** Löst den im Test benötigten Selektor ohne Browser auf. */
    querySelector: selector =>
      selector === 'h3'
        ? { textContent: 'Alle Quellen' }
        : { /** Liest den Attributwert aus dem Testknoten. */ getAttribute: () => 'lernen.html?mode=all' }
  };
  const scope = {
    document: {
      /** Löst IDs gegen die Testelemente auf. */
      getElementById: id =>
        id === 'learningOverview'
          ? {
              /** Löst den im Test benötigten Selektor ohne Browser auf. */ querySelector: selector =>
                (nodes[selector] ||= {})
            }
          : null,
      /** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */
      querySelectorAll: () => [card]
    },
    localStorage: { /** Liest aus dem isolierten Testbestand. */ getItem: () => JSON.stringify(saved) },
    /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */
    addEventListener(name, callback) {
      events[name] = callback;
    }
  };
  scope.window = scope;
  vm.runInNewContext(readFileSync(resolve(__dirname, '../ui/learning-overview.js'), 'utf8'), scope);
  return {
    nodes,
    /** Setzt den lokalen Testzustand zurück. */ clear() {
      saved = null;
      events.storage({ key: null });
    }
  };
}

test('Fehlende oder widersprüchliche Startseitenwerte werden nicht als Nullerfolg ausgegeben', () => {
  for (const value of [
    null,
    { version: 1, mode: 'unknown' },
    { version: 1, mode: 'all', total: 400, answered: 2, checked: 3, correct: 3, wrong: 0, bookmarked: 0 }
  ]) {
    const view = overview(value);
    assert.equal(view.nodes['[data-overview=correct]'].textContent, '—');
    assert.equal(view.nodes['[data-overview-continue]'].href, 'lernen.html');
  }
});

test('Der Überblick zeigt nur den zuletzt verwendeten Katalog und reagiert auf gelöschten Speicher', () => {
  const view = overview({
    version: 1,
    mode: 'all',
    total: 400,
    answered: 10,
    checked: 8,
    correct: 6,
    wrong: 2,
    bookmarked: 3
  });
  assert.equal(view.nodes['[data-overview=answered]'].textContent, '10 / 400');
  assert.equal(view.nodes['[data-overview-continue]'].href, 'lernen.html?mode=all&fortsetzen=1#trainer');
  assert.match(view.nodes['[data-overview-note]'].textContent, /75 %/);
  view.clear();
  assert.equal(view.nodes['[data-overview=correct]'].textContent, '—');
});

test('Der Überblick zeigt den bisherigen Lernstand mit der aktualisierten Kataloggröße', () => {
  const view = overview(
    { version: 1, mode: 'all', total: 400, answered: 10, checked: 8, correct: 6, wrong: 2, bookmarked: 3 },
    750
  );
  assert.equal(view.nodes['[data-overview=answered]'].textContent, '10 / 750');
  assert.equal(view.nodes['[data-overview=correct]'].textContent, 6);
  assert.equal(view.nodes['[data-overview-continue]'].href, 'lernen.html?mode=all&fortsetzen=1#trainer');
});

test('Die beworbenen Katalog- und Testgrößen entsprechen den tatsächlichen Profilen', () => {
  const env = environment(['data', 'essen', 'sources', 'core', 'profiles', 'regional-packs']);
  const select = {
    /** Bildet das Anhängen an den Testknoten ab. */ append() {},
    /** Löst den im Test benötigten Selektor ohne Browser auf. */ querySelector: () => null
  };
  env.scope.document = {
    /** Löst IDs gegen die Testelemente auf. */
    getElementById: name => (name === 'testSelect' ? select : null),
    /** Ersetzt die native Elementerzeugung durch einen Testknoten. */
    createElement: () => ({})
  };
  vm.runInContext(
    readFileSync(resolve(__dirname, '../learning/regional-catalogues.js'), 'utf8'),
    env.context
  );
  const html = readFileSync(resolve(__dirname, '../../index.html'), 'utf8');
  const cards = [...html.matchAll(/data-catalogue-mode="([^"]+)" data-question-count="(\d+)"/g)];
  assert.deepEqual(
    cards.map(([, mode]) => mode),
    ['all']
  );
  for (const [, mode, count] of cards) {
    assert.equal(Number(count), env.scope.LHUNDG_DATA[env.trainer.profiles[mode].pool].length);
  }
  const topicCards = [
    ...html.matchAll(/data-catalogue-topic="([^"]+)">[\s\S]*?<strong>(\d+)<\/strong>[\s\S]*?href="([^"]+)"/g)
  ];
  const pool = env.scope.LHUNDG_DATA.allPool;
  const topics = new Set(pool.flatMap(env.scope.LHUNDG_CORE.learningTopics));
  assert.deepEqual(new Set(topicCards.map(([, topic]) => topic)), topics);
  for (const [, topic, count, href] of topicCards) {
    const url = new URL(href.replace('&amp;', '&'), 'https://example.test');
    assert.equal(url.searchParams.get('thema'), topic);
    assert.equal(url.searchParams.get('mode'), 'all');
    assert.equal(
      Number(count),
      pool.filter(question => env.scope.LHUNDG_CORE.learningTopics(question).includes(topic)).length
    );
  }
  const expectedScopes = {
    exam34: 'para3and10',
    mgexam: 'para3',
    essenexam: 'para3',
    aachenexam: 'para3',
    mindenexam: 'para3',
    rbkexam: 'para3and10',
    exam11: 'para11',
    recklinghausenexam: 'para3'
  };
  const tests = [
    ...html.matchAll(
      /href="lernen.html\?mode=([^"]+)"><strong>[^<]+<\/strong>\s+<span class="test-certificate">([^<]+)<\/span>\s+<span class="test-parameters">([^<]+)<\/span>/g
    )
  ];
  assert.equal(tests.length, Object.values(env.trainer.profiles).filter(profile => profile.examCount).length);
  assert.deepEqual(tests.map(([, mode]) => mode).sort(), Object.keys(expectedScopes).sort());
  for (const [, mode, category, parameters] of tests) {
    const profile = env.trainer.profiles[mode];
    assert.equal(profile.certificateScope, expectedScopes[mode]);
    assert.equal(category, env.trainer.certificateLabels[profile.certificateScope]);
    assert(parameters.includes(`${profile.examCount} Fragen`));
    if (profile.passCount) assert(parameters.includes(`ab ${profile.passCount} richtig`));
    if (profile.durationMinutes) assert(parameters.includes(`${profile.durationMinutes} Minuten`));
  }
  assert.doesNotMatch(html, /<script[^>]+src="scripts\/learning\/data\.js/u);
  assert.match(html, /data-question-script="scripts\/learning\/data\.js/u);
});

test('Testabschlüsse speichern Quote und Bewertung getrennt nach Person und Testprofil', () => {
  const env = setup();
  env.scope.LHUNDG_LEARNERS = {
    /** Gibt das im Szenario aktive Profil zurück. */
    current: () => ({ id: 'regional-test' }),
    /** Erzeugt den Speicherschlüssel für den simulierten Profilkontext. */
    key: (base, id) => `test:${id}:${base}`
  };
  const mg = session(env, '?mode=mgexam');
  env.trainer.profiles['exam11'] = { ...mg.config, examCount: 30, passCount: null };
  const kammer = session(env, '?mode=exam11');
  const { ExamHistory } = env.trainer;
  ExamHistory.record(mg, { correct: 106, total: 119 });
  ExamHistory.record(mg, { correct: 114, total: 119 });
  ExamHistory.record(kammer, { correct: 26, total: 30 });
  delete env.trainer.profiles.exam11;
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
  const results = new env.trainer.Results(exam, {
    /** Ersetzt die Darstellung durch eine im Test beobachtbare Aktion. */ render() {}
  });
  /** Ersetzt die Darstellung durch eine im Test beobachtbare Aktion. */
  results.render = () => {};
  /** Simuliert das Einblenden der getesteten Ansicht. */
  results.show = () => {};
  results.completeEvaluation(exam.questions, false);
  results.completeEvaluation(exam.questions, false);
  const history = env.trainer.ExamHistory.read(exam);
  assert.equal(history.length, 1);
  assert.equal(history[0].correct, 110);
  assert.equal(history[0].total, 119);
});

test('Importierte Testabschlüsse behalten ihre Kennung und überschreiben keine vorhandenen Versuche', async () => {
  const env = environment(['data', 'essen', 'core', 'profiles', 'session', 'progress', 'insights']);
  const study = session(env, '?mode=all');
  const progress = new env.trainer.Progress(study, {});
  const history = env.trainer.ExamHistory;
  const row = {
    id: 'demo-rhein-erft-01',
    mode: 'exam34',
    total: 34,
    correct: 24,
    passed: true,
    sample: true,
    time: 1796630400000
  };
  /** Stellt eine lokale Datei für den Importtest bereit. */
  const makeFile = rows => ({
    size: 1024,
    /** Extrahiert den für den Vergleich relevanten Text. */ text: async () =>
      JSON.stringify({
        format: 'lhundg-learning',
        version: 1,
        catalogues: {},
        examHistory: rows
      })
  });
  const result = await progress.readFile(makeFile([row]));
  assert.equal(result.updates.length, 0);
  history.merge(study, result.examHistory);
  history.merge(study, history.validate([{ ...row, correct: 26 }], study.profiles));
  assert.equal(history.read(study).length, 1);
  assert.equal(history.read(study)[0].correct, 24);
  assert.equal(history.read(study)[0].sample, true);
  await assert.rejects(progress.readFile(makeFile([row, row])), /doppelte Kennungen/);
  await assert.rejects(progress.readFile(makeFile([{ ...row, correct: 35 }])), /ungültige Testergebnisse/);
});

test('Gespeicherte Katalogstände werten nur weiterhin passende Prüfungen und Fragen', () => {
  const env = setup();
  const current = session(env, 'mode=rhein97');
  const [first, second] = current.questions.filter(
    question =>
      question.type === 'multi' &&
      question.correct.length &&
      env.scope.LHUNDG_CORE.questionGroupId(question.id) === question.id
  );
  const answers = { [first.id]: first.correct, [second.id]: second.correct, 999999: ['Z'] };
  const meta = {
    checked: { [first.id]: env.scope.LHUNDG_CORE.answerSignature(first.correct), [second.id]: 'alt' },
    bookmarks: [second.id, 999999]
  };
  const metrics = env.trainer.Insights.calculateStored('rhein97', current.questions, answers, meta);
  assert.equal(metrics.answered, 2);
  assert.equal(metrics.checked, 1);
  assert.equal(metrics.correct, 1);
  assert.equal(metrics.bookmarked, 1);
  assert.equal(
    env.trainer.Insights.calculateStored('rhein97', current.questions, {}, { bookmarks: [999999] }),
    null
  );
});

test('Die aktuelle Testauswertung zeigt nur den Versuch und bietet direkte Rückwege zur Startseite', () => {
  const env = environment(['data', 'essen', 'core', 'profiles', 'session', 'insights', 'results']);
  const exam = session(env, '?mode=exam34');
  env.trainer.ExamHistory.record(exam, { correct: 28, total: 34 });
  /** Erzeugt einen vereinfachten Knoten für die getestete Ansicht. */
  const node = (tag, text, className) => ({
    tag,
    text,
    className,
    children: [],
    /** Bildet das Anhängen an den Testknoten ab. */
    append(...children) {
      this.children.push(...children);
    },
    /** Simuliert den vollständigen Austausch des Knoteninhalts. */
    replaceChildren(...children) {
      this.children = children;
    },
    /** Bildet das Setzen eines DOM-Attributs im Test ab. */
    setAttribute() {}
  });
  const result = node('div');
  env.trainer.dom = {
    /** Liefert den für das Szenario hinterlegten Wert. */ get: () => result,
    node,
    /** Erzeugt eine auslösbare Testaktion. */ button: (text, className) => node('button', text, className)
  };
  const results = new env.trainer.Results(exam, {});
  results.render(results.calculate(exam.questions), false);
  /** Sammelt untergeordnete Knoten im nachgebildeten DOM. */
  const descendants = element => [element, ...element.children.flatMap(descendants)];
  const children = descendants(result);
  assert(
    !children.some(element => element.className === 'exam-history' || element.text === 'Testergebnisse')
  );
  assert(children.some(element => element.href === 'index.html#kataloge'));
  assert(children.some(element => element.href === 'index.html#testergebnisse'));
  assert.equal(env.trainer.ExamHistory.read(exam).length, 1);
});
