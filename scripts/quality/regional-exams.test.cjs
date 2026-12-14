/* scripts/quality/regional-exams.test.cjs */

/**
 * @file Regressionstests zur regionalen Prüfungssteuerung.
 * @description Prüft Ziehung, Quoten, Herkunft und die Trennung von Lernen und Prüfung.
 * @author Benjamin Bennewitz [B²]
 */
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const fixtures = require('./learning-fixtures.cjs');

const newProfiles = {
  duesseldorfexam: [34, 24, 0],
  weselexam: [46, 35, 45, 8],
  borkenexam: [46, 35, 45, 8],
  'siegen-wittgensteinexam': [35, 27, 0],
  mettmannexam: [36, 27, 45, 7],
  unnaexam: [45, 35, 60],
  muensterexam: [46, 35, 0, 8],
  paderbornexam: [46, 35, 45, 8],
  solingenexam: [36, 27, 0],
  oberhausenexam: [46, 35, 45, 5],
  neussexam: [34, 24, 0],
  'rhein-siegexam': [38, 28, 60],
  duerenexam: [30, 20, 0],
  koelnexam: [34, 24, 0]
};

/** @returns {object} Laufzeit mit echten Lernkatalogen und registrierten Prüfungsoptionen. */
function setup() {
  const env = fixtures.environment(['data', 'essen', 'sources', 'core', 'profiles', 'regional-packs',
    'regional-exams', 'session', 'results', 'insights']);
  const examOptions = [];
  env.scope.document = {
    getElementById: name => ({
      testSelect: { append: option => examOptions.push(option.value) }
    })[name] ?? null,
    createElement: () => ({})
  };
  vm.runInContext(readFileSync(resolve(__dirname, '../learning/regional-catalogues.js'), 'utf8'), env.context);
  return { ...env, examOptions };
}

/** @returns {number[]} Geordnete Frage-IDs für die Wiederherstellung. */
function ids(questions) {
  return Array.from(questions, question => question.id);
}

test('Regionale Prüfungen registrieren vierzehn Varianten und referenzieren den gemeinsamen Lernpool', () => {
  const env = setup();
  const data = env.scope.LHUNDG_DATA;
  const pool = data.allPool;
  const before = fixtures.environment(['data', 'regional-packs']);
  assert.deepEqual(ids(pool), Array.from(before.scope.LHUNDG_REGIONAL_PACKS.learningQuestionIds));
  assert.equal(pool.length, 531);
  for (const id of [4233976654, 115440899]) {
    assert.equal(env.scope.LHUNDG_CORE.questionGroupId(id), 2002);
    assert(!pool.some(question => question.id === id));
  }
  assert.equal(pool.filter(question => question.requiresVisual).length, 15);
  const bellyQuestion = pool.find(question => question.id === 2055);
  const postureQuestion = pool.find(question => question.id === 75);
  assert.equal(env.scope.LHUNDG_CORE.questionGroupId(1249469114), 2055);
  assert(!pool.some(question => question.id === 1249469114));
  assert(bellyQuestion.sourceReferences.some(ref => ref.id === 1249469114));
  assert.equal(bellyQuestion.requiresVisual, false);
  assert.deepEqual(Array.from(bellyQuestion.correct), ['A', 'B']);
  assert.equal(postureQuestion.requiresVisual, true);
  assert.deepEqual(Array.from(postureQuestion.correct), ['A']);
  const tailQuestion = pool.find(question => question.id === 2005);
  assert.deepEqual(Array.from(tailQuestion.correct), ['A:2', 'B:5', 'C:3', 'D:1', 'E:4']);
  for (const id of [1013, 3935932129, 1964381782]) {
    assert.equal(env.scope.LHUNDG_CORE.questionGroupId(id), 2005);
    assert(!pool.some(question => question.id === id));
    assert(tailQuestion.sourceReferences.some(ref => ref.id === id));
  }
  for (const id of [380925582, 790371873, 2648817247]) {
    assert.equal(env.scope.LHUNDG_CORE.questionGroupId(id), 2008);
    assert(!pool.some(question => question.id === id));
  }
  assert(pool.some(question => question.id === 2543630663));
  assert.equal(new Set(env.examOptions).size, env.examOptions.length);
  assert.equal(Object.values(env.trainer.profiles).filter(config => config.examCount).length, 22);

  const sources = [...env.scope.LHUNDG_QUESTIONS, ...env.scope.LHUNDG_REGIONAL_PACKS.questions,
    ...data.essenExamples.filter(question => question.example), ...env.scope.LHUNDG_REGIONAL_PACKS.ownQuestions];
  const byId = new Map(sources.map(question => [question.id, question]));
  assert.equal(byId.size, 968);
  assert.equal(new Set(pool.flatMap(question => question.sourceReferences.map(ref => ref.id))).size, byId.size);
  for (const original of byId.values()) {
    const matches = pool.filter(question => question.sourceReferences.some(ref => ref.id === original.id &&
      ref.sourceKey === original.sourceKey && ref.sourceId === original.sourceId));
    assert.equal(matches.length, 1, original.uid);
  }
  assert(pool.every(question => question.topics.length));
  assert(pool.some(question => question.id === 2089));
  assert(pool.some(question => question.id === 1500506066));
  assert.equal(pool.filter(question => question.example).length, 0);
  assert.notEqual(env.scope.LHUNDG_CORE.questionGroupId(1003), env.scope.LHUNDG_CORE.questionGroupId(1020));
  for (const [mode, [count, required, minutes, sectionCount]] of Object.entries(newProfiles)) {
    assert(env.examOptions.includes(mode), mode);
    const current = fixtures.session(env, '?mode=' + mode);
    assert.equal(current.config.certificateScope, mode === 'neussexam' ? 'para3and10' :
      mode === 'siegen-wittgensteinexam' ? 'para3and10and11' : 'para3', mode);
    assert.equal(current.questions.length, count, mode);
    assert.equal(current.config.passCount, required, mode);
    assert.equal(current.timeLimit, minutes * 60_000, mode);
    assert.equal(current.kind, 'sessionStorage', mode);
    assert.equal(new Set(ids(current.questions)).size, count, mode);
    assert.equal(current.config.sections?.length, sectionCount, mode);
    for (const question of data[current.config.pool]) {
      const original = env.scope.LHUNDG_CANONICAL_QUESTIONS.get(question.id);
      for (const key of ['uid', 'sourceKey', 'sourceId', 'prompt', 'options', 'correct', 'answers', 'images']) {
        assert.deepEqual(question[key], original[key], `${mode} ${question.id} ${key}`);
      }
      assert(question.reworded || question.example || question.ownQuestion);
      assert(question.images.every(path => path.split('#')[0].endsWith('.svg')));
      if (sectionCount) {
        assert.equal(question.singleChoice, true);
        assert.equal(question.correct.length, 1);
        assert.equal(question.options.length, 4);
      }
    }
  }
  assert.equal(data.essenExamples.filter(question => question.example).length, 0);
  assert(!pool.some(question => question.singleChoice || question.examSection));
  assert(data['exam-dueren'].every(question => question.sourceReferences.some(ref => ref.sourceKey === 'koeln' &&
    !/^(?:A(?:38|41|49|52)|C\d+)$/u.test(ref.sourceId))));
  assert.deepEqual(ids(data['exam-koeln']), ids(data['exam-duesseldorf']));
  assert.deepEqual(ids(data['exam-borken']), ids(data['exam-paderborn']));
  assert(data['exam-siegen-wittgenstein'].every(question => question.type === 'multi' && !question.singleChoice));
});

test('Neue Regionalprofile erscheinen genau einmal als Startkarten mit korrekter Sachkunde und Zeitangabe', () => {
  const env = setup();
  const node = () => ({ children: [], append(...children) { this.children.push(...children); } });
  env.scope.document.createElement = node;
  const cards = node();
  env.scope.LHUNDG_REGIONAL_EXAMS.appendShortcuts(cards);
  assert.equal(cards.children.length, Object.keys(newProfiles).length);
  for (const [mode, scope, time] of [
    ['borkenexam', 'para3', '45 Minuten'],
    ['siegen-wittgensteinexam', 'para3and10and11', 'Kein Zeitlimit']
  ]) {
    const matching = cards.children.filter(card => card.href === `lernen.html?mode=${mode}`);
    assert.equal(matching.length, 1);
    const [, category, params] = matching[0].children;
    assert.equal(category.textContent, env.trainer.certificateLabels[scope]);
    assert(params.textContent.includes(time));
    assert(params.textContent.includes(`${newProfiles[mode][0]} `));
    const slug = mode.slice(0, -4);
    const info = env.trainer.profiles[mode].examInfo;
    assert.equal(info, `hundewissen.html#ort-${slug}`);
    for (const [file, fragment] of [[info.split('#')[0], `ort-${slug}`],
      ['gut-zu-wissen.html', `test-${slug}`], ['quellen.html', `auskunft-${slug}`]]) {
      const html = readFileSync(resolve(__dirname, '../..', file), 'utf8');
      assert.equal(html.split(`id="${fragment}"`).length, 2);
    }
  }
});

test('Alle Prüfungsprofile ziehen nur eindeutige bestätigte Fragengruppen und behalten ihren Umfang', () => {
  const env = setup();
  const { questionGroupId, uniqueQuestionGroups } = env.scope.LHUNDG_CORE;
  const data = env.scope.LHUNDG_DATA;
  const aliases = env.scope.LHUNDG_QUESTION_GROUPS;
  const knownIds = new Set(data.allPool.map(question => question.id));
  for (const [variant, group] of Object.entries(aliases)) {
    assert(!knownIds.has(Number(variant)) && knownIds.has(group));
    assert(data.allPool.find(question => question.id === group).sourceReferences.some(ref => ref.id === Number(variant)));
    assert.equal(questionGroupId(group), group, 'Keine verketteten Gruppenreferenzen');
  }
  for (const [mode, config] of Object.entries(env.trainer.profiles)) {
    if (!config.examCount) continue;
    const pool = data[config.pool];
    assert(!(pool.some(question => question.id === 2008) && pool.some(question => question.id === 2543630663)), mode);
    const unique = uniqueQuestionGroups(pool);
    assert(unique.length >= config.examCount, mode);
    // Profile mit Pflichtgruppen oder festen Teilquoten benötigen eine konfliktfreie Gruppenbelegung.
    if (config.requiredQuestionGroups?.length || config.sections?.some(section => section.drawCount)) {
      assert.equal(unique.length, pool.length, `${mode}: Gruppenkonflikt in Pflicht- oder Teilfragen`);
    }
    for (let run = 0; run < 20; run++) {
      const current = fixtures.session(env, '?mode=' + mode);
      assert.equal(current.questions.length, config.examCount, mode);
      assert.equal(new Set(ids(current.questions).map(questionGroupId)).size, config.examCount, mode);
    }
  }
  for (const mode of ['mgexam', 'unnaexam']) {
    const config = env.trainer.profiles[mode];
    const pool = data[config.pool];
    const pair = [1003, 2023];
    const rest = uniqueQuestionGroups(pool).filter(question => questionGroupId(question.id) !== 1003);
    const invalid = [...pair, ...ids(rest.slice(0, config.examCount - 2))];
    const current = fixtures.session(env, `?mode=${mode}&ids=${invalid.join(',')}`);
    assert.equal(current.questions.length, config.examCount);
    assert.equal(new Set(ids(current.questions).map(questionGroupId)).size, config.examCount);
    assert.notDeepEqual(ids(current.questions), invalid);
  }
});

test('Single-Choice-Ziehung bleibt nach Reload stabil und stellt jede Sachgebietsquote sicher', () => {
  const env = setup();
  for (const mode of Object.keys(newProfiles).filter(item => newProfiles[item][3])) {
    const current = fixtures.session(env, '?mode=' + mode);
    const { sections, pool, examCount, passCount } = current.config;
    const queries = current.questions;
    const link = `?mode=${mode}&ids=${ids(queries).join(',')}`;
    assert.deepEqual(ids(fixtures.session(env, link).questions), ids(queries), mode);
    const open = new env.trainer.Results(current, null);
    assert(!open.calculate(queries).sectionScore.passed);
    let additional = passCount;
    for (const section of sections) {
      const inSection = queries.filter(question => question.examSection === section.id);
      assert.equal(inSection.length, section.drawCount);
      for (const question of inSection.slice(0, Math.ceil(section.drawCount * current.config.sectionRate))) {
        current.state.answers.set(question.id, new Set(question.correct));
        additional--;
      }
    }
    assert(additional > 0);
    for (const question of queries.filter(item => !current.state.answers.has(item.id)).slice(0, additional)) {
      current.state.answers.set(question.id, new Set(question.correct));
    }
    const scored = open.calculate(queries);
    assert.equal(scored.correct, passCount);
    assert(scored.sectionScore.passed);
    assert.match(open.title(scored, false), /bestanden/);

    /* Trotz genügend richtiger Antworten insgesamt muss ein unterschrittenes Gebiet scheitern. */
    const weak = sections[0].id;
    for (const question of queries) {
      if (question.examSection === weak) current.state.answers.delete(question.id);
      else current.state.answers.set(question.id, new Set(question.correct));
    }
    const failed = open.calculate(queries);
    assert(failed.correct >= passCount);
    assert(!failed.sectionScore.passed);

    const other = env.scope.LHUNDG_DATA[pool].filter(question => question.examSection !== weak);
    const invalidIds = ids(other.slice(0, examCount));
    const invalid = `?mode=${mode}&ids=${invalidIds.join(',')}`;
    const redrawn = fixtures.session(env, invalid);
    assert.equal(redrawn.questions.filter(question => question.examSection === weak).length, sections[0].drawCount);
  }
});

test('Orientierungspools ergänzen nur passende Bestandsfragen und erhalten frühere Prüfungsfolgen', () => {
  const env = setup();
  const data = env.scope.LHUNDG_DATA;
  const previous = {
    puppies: [11, 63, 73, 112, 4],
    learning: [15, 136, 141, 165, 1041],
    public: [53, 102, 106, 111, 116, 122, 128, 3500607564],
    expression: [6, 16, 26, 41, 46, 51, 65, 75, 76, 1051],
    care: [101, 115, 124, 127, 140, 1057, 96213885, 2086, 2691468189],
    law: [50, 1036, 64, 1050478809, 104, 2164614368, 2257700140],
    human: [18, 33, 82, 170, 1085, 2369081525],
    nrw: [3389489200, 2108, 822134745, 1027769061]
  };
  const additions = {
    puppies: [2], public: [667063932], care: [77, 1210689515], human: [8, 3098, 2016]
  };
  const excluded = [56, 98, 1015, 1083, 1094, 2006, 2012, 2949160077, 1044304107,
    2895429607, 3290407303, 4000418423, 82077395, 4113842073, 3958191982, 5001,
    766967669, 1351333889];
  for (const mode of ['borkenexam', 'weselexam', 'muensterexam', 'paderbornexam', 'mettmannexam']) {
    const config = env.trainer.profiles[mode];
    const pool = data[config.pool];
    assert.equal(pool.length, mode === 'mettmannexam' ? 57 : 61, mode);
    assert(pool.every(question => question.reworded && !question.ownQuestion && !question.example &&
      question.sourceReferences.length && question.type === 'multi' && question.options.length === 4 &&
      question.correct.length === 1), mode);
    assert(excluded.every(id => !pool.some(question => question.id === id)), mode);
    const previousSelection = [];
    for (const section of config.sections) {
      const expected = [...previous[section.id], ...(additions[section.id] || [])];
      assert.deepEqual(ids(pool.filter(question => question.examSection === section.id)), expected, mode);
      previousSelection.push(...previous[section.id].slice(0, section.drawCount));
    }
    const restored = fixtures.session(env, `?mode=${mode}&ids=${previousSelection.join(',')}&attempt=old-exam-123`);
    assert.deepEqual(ids(restored.questions), previousSelection, mode);
    if (restored.timeLimit) assert.equal(restored.attempt, 'old-exam-123');
  }
  /* Oberhausen behält die bisherige Variante; die neue Fassung darf nicht zusätzlich auftauchen. */
  assert.equal(data['exam-oberhausen'].length, 47);
  assert(data['exam-oberhausen'].some(question => question.id === 2006));
  assert(!data['exam-oberhausen'].some(question => question.id === 667063932));
});

test('Borken: 34 richtige reichen nicht; 35 und alle acht Mindestquoten sind erforderlich', () => {
  const env = setup();
  const current = fixtures.session(env, '?mode=borkenexam');
  const { questions, config, state } = current;
  const results = new env.trainer.Results(current, null);
  assert.equal(config.sectionRate, 0.5);
  assert.equal(current.timeLimit, 45 * 60_000);
  const start = Date.now();
  current.startExamClock();
  assert(current.deadline >= start + current.timeLimit);
  assert(current.deadline <= Date.now() + current.timeLimit);
  assert.deepEqual(Array.from(config.sections, section => section.drawCount), [5, 5, 8, 7, 7, 5, 5, 4]);
  assert.deepEqual(Array.from(results.calculate(questions).sectionScore.sections, section => section.required), [3, 3, 4, 4, 4, 3, 3, 2]);
  for (const section of config.sections) {
    questions.filter(question => question.examSection === section.id)
      .slice(0, Math.ceil(section.drawCount * config.sectionRate))
      .forEach(question => state.answers.set(question.id, new Set(question.correct)));
  }
  const additional = questions.filter(question => !state.answers.has(question.id));
  additional.slice(0, 34 - state.answers.size).forEach(question => state.answers.set(question.id, new Set(question.correct)));
  const below = results.calculate(questions);
  assert.equal(below.correct, 34);
  assert(!below.sectionScore.passed);
  const next = additional.find(question => !state.answers.has(question.id));
  state.answers.set(next.id, new Set(next.correct));
  const passed = results.calculate(questions);
  assert.equal(passed.correct, 35);
  assert(passed.sectionScore.passed);
  for (const section of config.sections) {
    state.answers.clear();
    const omitted = new Set(questions.filter(question => question.examSection === section.id)
      .slice(Math.ceil(section.drawCount * config.sectionRate) - 1).map(question => question.id));
    for (const question of questions) if (!omitted.has(question.id)) state.answers.set(question.id, new Set(question.correct));
    const failed = results.calculate(questions);
    assert(failed.correct >= 35);
    assert(!failed.sectionScore.passed, section.id);
    assert.doesNotMatch(results.title(failed, false), /bestanden/);
  }
  assert.match(config.description, /Eigene Übungsannahmen.*Single Choice.*unbekannt/);
});

test('Siegen-Wittgenstein: 26 richtige reichen nicht, 27 vollständig richtige erreichen das Übungsziel', () => {
  const env = setup();
  const current = fixtures.session(env, '?mode=siegen-wittgensteinexam');
  const { questions, config, state } = current;
  const results = new env.trainer.Results(current, null);
  assert.equal(config.timeWithoutLimit, true);
  current.startExamClock();
  assert.equal(current.timeLimit, 0);
  assert.equal(current.deadline, null);
  assert.equal(config.certificateScope, 'para3and10and11');
  assert.match(config.description, /§ 10 und § 11/);
  assert.match(config.resultNote, /ohne Teilpunkte/);
  const multiple = questions.find(question => question.correct.length > 1);
  assert(multiple);
  const other = questions.filter(question => question.id !== multiple.id);
  other.slice(0, 26).forEach(question => state.answers.set(question.id, new Set(question.correct)));
  state.answers.set(multiple.id, new Set(multiple.correct.slice(0, 1)));
  const below = results.calculate(questions);
  assert.equal(below.correct, 26);
  assert.match(results.title(below, false), /noch nicht erreicht/);
  env.trainer.ExamHistory.record(current, below);
  state.answers.set(multiple.id, new Set(multiple.correct));
  const passed = results.calculate(questions);
  assert.equal(passed.correct, 27);
  assert.equal(results.title(passed, false), 'Übungsziel erreicht.');
  env.trainer.ExamHistory.record(current, passed);
  assert.deepEqual(Array.from(env.trainer.ExamHistory.read(current), entry => entry.passed), [false, true]);
  for (let run = 0; run < 20; run++) {
    const attempt = fixtures.session(env, '?mode=siegen-wittgensteinexam');
    assert.equal(attempt.questions.length, 35);
    assert(attempt.questions.some(question => question.requiresVisual));
    assert(attempt.questions.some(question => question.correct.length > 1));
    assert(attempt.questions.every(question => question.type === 'multi' && !question.singleChoice));
    const reload = `?mode=siegen-wittgensteinexam&ids=${ids(attempt.questions).join(',')}`;
    assert.deepEqual(ids(fixtures.session(env, reload).questions), ids(attempt.questions));
  }
});

test('Fehlergrenzen behandeln offene Fragen als Fehler und bleiben einschließlich der Grenze gültig', () => {
  const env = setup();
  for (const mode of ['unnaexam', 'duerenexam', 'koelnexam', 'neussexam', 'rhein-siegexam']) {
    const current = fixtures.session(env, '?mode=' + mode);
    const results = new env.trainer.Results(current, null);
    const { questions, config, state } = current;
    questions.slice(0, config.passCount).forEach(question => state.answers.set(question.id, new Set(question.correct)));
    const passed = results.calculate(questions);
    assert.equal(passed.correct, newProfiles[mode][1]);
    assert.equal(passed.wrong.length, 10);
    assert.match(results.title(passed, false), /bestanden/);
    env.trainer.ExamHistory.record(current, passed);
    state.answers.delete(questions[0].id);
    const failed = results.calculate(questions);
    assert.equal(failed.correct, newProfiles[mode][1] - 1);
    assert.equal(failed.wrong.length, 11);
    assert.doesNotMatch(results.title(failed, false), /bestanden/);
    env.trainer.ExamHistory.record(current, failed);
    const attempts = env.trainer.ExamHistory.read(current).filter(attempt => attempt.mode === mode);
    assert.deepEqual(Array.from(attempts, attempt => attempt.passed), [true, false]);
  }
});


test('Oberhausen: 60 Prozent je Gebiet und 35 insgesamt; Fachgespräch bleibt außerhalb der Simulation', () => {
  const env = setup();
  const current = fixtures.session(env, '?mode=oberhausenexam');
  const results = new env.trainer.Results(current, null);
  assert.equal(current.config.sectionRate, 0.6);
  assert.deepEqual(Array.from(current.config.sections, section => section.drawCount), [7, 6, 11, 10, 12]);
  assert.deepEqual(Array.from(results.calculate(current.questions).sectionScore.sections, section => section.required), [5, 4, 7, 6, 8]);
  assert.match(current.config.resultNote, /unabhängig vom Testergebnis ein Fachgespräch/);
  for (const section of current.config.sections) {
    current.state.answers.clear();
    const items = current.questions.filter(question => question.examSection === section.id);
    const required = Math.ceil(items.length * current.config.sectionRate);
    const excluded = new Set(items.slice(required - 1).map(question => question.id));
    for (const question of current.questions) {
      if (!excluded.has(question.id)) current.state.answers.set(question.id, new Set(question.correct));
    }
    let score = results.calculate(current.questions);
    assert(score.correct >= 35);
    assert(!score.sectionScore.passed, section.id);
    assert.match(results.title(score, false), /nicht bestanden/);
    current.state.answers.set(items[required - 1].id, new Set(items[required - 1].correct));
    score = results.calculate(current.questions);
    assert(score.sectionScore.passed, section.id);
    assert.match(results.title(score, false), /^Computergestützten Übungsteil bestanden/);
  }
  current.state.answers.clear();
  for (const section of current.config.sections) {
    const items = current.questions.filter(question => question.examSection === section.id);
    for (const question of items.slice(0, Math.ceil(items.length * 0.6))) current.state.answers.set(question.id, new Set(question.correct));
  }
  assert(!results.calculate(current.questions).sectionScore.passed);
  for (const question of current.questions.filter(question => !current.state.answers.has(question.id)).slice(0, 5)) current.state.answers.set(question.id, new Set(question.correct));
  assert.equal(results.calculate(current.questions).correct, 35);
  assert(results.calculate(current.questions).sectionScore.passed);
});

test('Solingen: eigene Übungswertung, Aufgabenarten, keine doppelten Fragetexte', () => {
  const env = setup();
  const current = fixtures.session(env, '?mode=solingenexam');
  const results = new env.trainer.Results(current, null);
  const pool = env.scope.LHUNDG_DATA[current.config.pool];
  assert.equal(new Set(pool.map(question => question.prompt)).size, pool.length);
  for (let i = 0; i < 30; i++) {
    const run = fixtures.session(env, '?mode=solingenexam');
    assert.equal(run.questions.length, 36);
    assert(run.questions.some(question => question.type === 'mapping'));
    assert(run.questions.some(question => question.requiresVisual));
    assert(run.questions.some(question => question.type === 'multi' && question.correct.length > 1));
    assert(!run.questions.some(question => question.singleChoice));
    for (const group of run.config.requiredQuestionGroups) assert(run.questions.some(question => group.includes(question.id)));
  }
  for (const question of current.questions.slice(0, 26)) current.state.answers.set(question.id, new Set(question.correct));
  assert.equal(results.title(results.calculate(current.questions), false), 'Übungsziel noch nicht erreicht.');
  current.state.answers.set(current.questions[26].id, new Set(current.questions[26].correct));
  assert.equal(results.title(results.calculate(current.questions), false), 'Übungsziel erreicht.');
  assert.match(current.config.resultNote, /keine amtliche Bestehensentscheidung/);
});

test('Startseite zeigt jedes neue Profil genau einmal mit den richtigen Quoten und der passenden Kategorie', () => {
  const env = setup();
  const links = [];
  env.scope.document.createElement = () => ({ append(...children) { this.children = children; } });
  env.scope.LHUNDG_REGIONAL_EXAMS.appendShortcuts({ append: link => links.push(link) });
  for (const slug of ['solingen', 'oberhausen', 'neuss', 'paderborn', 'rhein-sieg']) assert.equal(links.filter(link => link.href === `lernen.html?mode=${slug}exam`).length, 1);
  const find = slug => links.find(link => link.href === `lernen.html?mode=${slug}exam`).children;
  assert.match(find('solingen')[2].textContent, /Übungsziel 27 richtig/);
  assert.match(find('oberhausen')[2].textContent, /60 %.*45 Minuten.*Fachgespräch/);
  assert.match(find('neuss')[1].textContent, /§§ 3, 10/);
  assert.match(find('paderborn')[2].textContent, /50 %/);
});


test('Rhein-Sieg: vollständige Quellenzuordnung, gezielte Ausschlüsse und eigene Ergänzungen', () => {
  const env = setup();
  const pack = env.scope.LHUNDG_REGIONAL_PACKS;
  const entries = pack.catalogues['rhein-sieg'];
  const expected = [['A', 66], ['B', 36], ['C', 12]].flatMap(([prefix, count]) =>
    Array.from({ length: count }, (_, index) => prefix + (index + 1)));
  assert.deepEqual(Array.from(entries, entry => entry.sourceId), expected);
  const session = fixtures.session(env, '?mode=rhein-siegexam');
  const pool = env.scope.LHUNDG_DATA[session.config.pool];
  assert.equal(pool.length, 108);
  assert.equal(new Set(ids(pool)).size, pool.length);
  const excluded = new Set(['A9', 'A34', 'A38', 'A45', 'A52', 'B12', 'C10']);
  const groupId = env.scope.LHUNDG_CORE.questionGroupId;
  const expectedIds = new Set([...entries.filter(entry => !excluded.has(entry.sourceId)).map(entry => groupId(entry.id)),
    ...pack.ownQuestions.map(question => groupId(question.id))]);
  const variants = pack.examVariantGroups;
  const testGroupId = id => variants[id] ?? id;
  assert.deepEqual(new Set(ids(pool).map(testGroupId)), new Set([...expectedIds].map(testGroupId)));
  assert(ids(pool).every(id => expectedIds.has(id)));
  assert.deepEqual(ids(pool.filter(question => question.ownQuestion)), [5001, 5002]);
  assert.equal(session.config.examCount, 38);
  assert.equal(session.config.passCount, 28);
  assert.equal(session.config.durationMinutes, 60);
  for (const question of pack.ownQuestions) {
    assert(env.scope.LHUNDG_DATA.allPool.some(item => item.id === question.id));
    assert.equal(question.sourceKey, 'ownLearning');
    assert(question.explanation && new URL(question.sourceUrl).protocol === 'https:');
    if (question.topics.includes('Recht')) assert(question.legalReference);
  }
  assert.deepEqual(Array.from(pack.ownQuestions, question => Array.from(question.correct)), [['B'], ['A', 'C']]);
});

/** Identische Antwortoptionen können mitsamt Bewertung und Merker sicher übernommen werden. */
test('Quellenvarianten übernehmen nur nachweislich passende Lernstände', () => {
  const env = setup();
  const core = env.scope.LHUNDG_CORE;
  const pool = env.scope.LHUNDG_DATA.allPool;
  const question = pool.find(item => item.answerAliases[3001]);
  assert.equal(question.id, 1);
  const old = ['A', 'B', 'C', 'D'];
  const result = core.migrateLearningState({ 3001: old }, {
    bookmarks: [3001], checked: { 3001: core.answerSignature(old) }, position: 'kammer197-1'
  }, pool);
  assert.deepEqual(Array.from(result.answers[1]), old);
  assert.equal(result.meta.checked[1], core.answerSignature(old));
  assert.deepEqual(Array.from(result.meta.bookmarks), [1]);
  const invalid = core.migrateLearningState({ 3001: ['INVALID'] }, {}, pool);
  assert.equal(invalid.answers[1], undefined);
});


test('Gleiche Angst-Drohbilder teilen eine Lernfrage mit erhaltenen Quellen und Direktlinks', () => {
  const env = setup();
  const canonical = env.scope.LHUNDG_CANONICAL_QUESTIONS.get(2007);
  assert.deepEqual(Array.from(canonical.correct), ['A', 'B']);
  assert.match(canonical.answers.C, /ohne erkennbare Anzeichen von Angst/);
  for (const id of [2007, 1021, 2807774208, 3425863156, 478018673, 987597249]) {
    assert(canonical.sourceReferences.some(ref => ref.id === id));
    assert.equal(env.scope.LHUNDG_CORE.parseQuestionId(String(id)), 2007);
  }
  vm.runInContext(readFileSync(resolve(__dirname, '../learning/controller.js'), 'utf8'), env.context);
  const controller = Object.create(env.trainer.Controller.prototype);
  const jumps = [];
  controller.view = { goTo: (id, options) => { assert.equal(options.persist, false); jumps.push(id); } };
  controller.session = fixtures.session(env, '?mode=all&frage=2807774208');
  controller.openRequestedQuestion();
  assert.deepEqual(jumps, [2007]);
  controller.session = fixtures.session(env, '?mode=exam34&frage=2007');
  controller.openRequestedQuestion();
  assert.deepEqual(jumps, [2007]);
});


test('Die fünfteilige Körperhaltungsvariante verweist auf die vollständige Sechseraufgabe', () => {
  const env = setup();
  const { LHUNDG_CANONICAL_QUESTIONS: pool, LHUNDG_CORE: core, LHUNDG_REGIONAL_PACKS: packs } = env.scope;
  const question = pool.get(2002);
  const original = packs.questions.find(item => item.id === 1268405881);
  assert.equal(core.parseQuestionId('1268405881'), 2002);
  assert(!pool.has(1268405881));
  assert(question.sourceReferences.some(ref => ref.id === original.id));
  assert.deepEqual(Array.from(question.correct), ['A:1', 'B:6', 'C:3', 'D:4', 'E:2', 'F:5']);
  assert.deepEqual(Array.from(original.correct), ['A:1', 'B:5', 'C:3', 'D:4', 'E:2']);
  assert.equal(question.answerAliases[original.id], undefined);
  const migrated = core.migrateLearningState({ [original.id]: Array.from(original.correct) }, { bookmarks: [original.id] }, [question]);
  assert.equal(migrated.answers[2002], undefined);
  assert.deepEqual(Array.from(migrated.meta.bookmarks), [2002]);
});


test('Rechtsfragen nutzen zentrale IDs, vollständige Erklärungen und gültige Querverweise', () => {
  const env = setup();
  const { scope } = env;
  const pool = scope.LHUNDG_DATA.allPool;
  const law = pool.filter(question => question.topics.includes('Recht'));
  const groups = {"1028":[199],"1010":[2103,3109968873,839005348,1386845999],"104":[3822197351],"69":[4225498140],"79":[1237331329],"50":[1590325920],"2078":[476872736],"1040":[2115],"2083":[3748570045],"2084":[13446582],"2257700140":[1076],"1050478809":[1002,2110,1150762371,2693442015],"120":[1154185041],"3389489200":[2112,673541658],"1018":[57682905],"1990014422":[1460948534,3784977298],"3963574175":[2109,1632779339],"2912597015":[3814947357],"2164614368":[1097]};
  assert.equal(law.length, 80);
  assert(law.every(question => !question.example && !question.ownQuestion && question.sourceReferences.some(ref => ref.sourceKey !== 'ownLearning' && ref.sourceKey !== 'essenExample' && ref.sourceId)));
  for (const [mode, config] of Object.entries(env.trainer.profiles)) {
    if (!config.examCount) continue;
    assert(scope.LHUNDG_DATA[config.pool].every(question => !question.example && !(question.ownQuestion && question.topics.includes('Recht'))), mode);
  }
  for (const [central, aliases] of Object.entries(groups)) {
    const question = pool.find(item => item.id === Number(central));
    assert(question);
    for (const alias of aliases) {
      assert.equal(scope.LHUNDG_CORE.questionGroupId(alias), Number(central));
      assert(!pool.some(item => item.id === alias));
      assert(question.sourceReferences.some(ref => ref.id === alias));
    }
  }
  vm.runInContext(readFileSync(resolve(__dirname, '../learning/explanations.js'), 'utf8'), env.context);
  for (const question of law) {
    const entry = scope.LHUNDG_EXPLANATIONS[question.uid];
    assert(entry?.text || question.explanation, question.uid);
    const text = [entry?.text, entry?.caution, entry?.note, question.explanation].filter(Boolean).join(' ');
    for (const match of text.matchAll(/\bID (\d+)\b/gu)) {
      assert(pool.some(item => item.id === Number(match[1])), question.uid + ': ' + match[0]);
    }
    assert.doesNotMatch(text, /\b(?:Katalogschlüssel|Originalfrage|Kölner Fragenkatalog|Rhein-Erft|Rhein-Sieg)\b/u);
  }
  const rabiesArea = pool.find(question => question.id === 3963574175);
  assert.deepEqual(Array.from(rabiesArea.correct), ['A', 'D']);
  assert.match(rabiesArea.prompt, /spazieren.*zusätzlich.*Landeshundegesetzes NRW/);
  assert.match(scope.LHUNDG_EXPLANATIONS[rabiesArea.uid].text, /A beschreibt die allgemeine Regel, D die Ausnahme/);
  const rabiesVaccination = pool.find(question => question.id === 1050478809);
  assert.deepEqual(Array.from(rabiesVaccination.correct), ['D']);
  assert.match(rabiesVaccination.prompt, /Impfpass \(EU-Heimtierausweis\)/);
  const historic = pool.find(question => question.id === 2592664377);
  assert.deepEqual(Array.from(historic.correct), ['B', 'C']);
  assert.equal(historic.prompt, 'Für welche dieser Hunderassen galt nach der Landeshundeverordnung NRW von 2000 ein Zuchtverbot?');
  assert.match(scope.LHUNDG_EXPLANATIONS[historic.uid].text, /Anlage 1/);
  assert.match(historic.answers.C, /Staffordshire Bullterrier/);
  const disputed = pool.find(question => question.id === 766967669);
  assert.deepEqual(Array.from(disputed.correct), ['C']);
  assert.match(disputed.answers.B, /Dogo Argentino/);
  assert.match(scope.LHUNDG_EXPLANATIONS[disputed.uid].caution, /nicht mit der historischen Rechtslage identisch/);
  const statutory = pool.find(question => question.id === 1285984317);
  assert.match(statutory.answers.C, /Muskel-und Beißkraft/);
  assert.deepEqual(Array.from(statutory.correct), ['A', 'B', 'C']);
  for (const config of Object.values(env.trainer.profiles).filter(item => item.examCount)) {
    const questions = scope.LHUNDG_DATA[config.pool];
    const variants = scope.LHUNDG_REGIONAL_PACKS.examVariantGroups;
    const groupIds = questions.map(item => variants[item.id] ?? item.id);
    assert.equal(new Set(groupIds).size, groupIds.length, config.pool);
  }
});


test('Quellengebundene Rechtsfragen behalten Antwortoptionen, Bewertung und geprüfte Lernfassungen', () => {
  const env = setup();
  const { scope } = env;
  const originals = new Map([...scope.LHUNDG_QUESTIONS, ...scope.LHUNDG_REGIONAL_PACKS.questions,
    ...scope.LHUNDG_REGIONAL_PACKS.ownQuestions].map(question => [question.id, question]));
  for (const question of scope.LHUNDG_DATA.allPool.filter(item => item.topics.includes('Recht') && !item.example)) {
    const original = originals.get(question.id);
    assert(original, question.uid);
    const override = scope.LHUNDG_REGIONAL_PACKS.learningOverrides[question.id] || {};
    for (const field of ['options', 'correct']) {
      assert.deepEqual(question[field], original[field], `${question.id}: ${field}`);
    }
    for (const field of ['prompt', 'answers']) {
      assert.deepEqual(question[field], override[field] ?? original[field], `${question.id}: ${field}`);
    }
  }
  const audit = JSON.parse(readFileSync(resolve(__dirname, '../../docs/WORDING_AUDIT.json'), 'utf8'));
  const reviewed = audit.legalLanguageReview.questions;
  const active = scope.LHUNDG_DATA.allPool.filter(question => question.topics.includes('Recht'));
  assert.deepEqual(reviewed.map(question => question.id), Array.from(active, question => question.id));
  for (const [index, question] of active.entries()) {
    assert.equal(reviewed[index].uid, question.uid);
    assert.deepEqual(reviewed[index].correct, Array.from(question.correct));
    assert.deepEqual(Object.keys(question.answers), Array.from(question.options));
    for (const text of [question.prompt, ...Object.values(question.answers)]) {
      assert.doesNotMatch(text, /\b(?:Verpaarung(?:en)?|Halterperson|Grundfrequenz|befriedetes Besitztum)\b/u, question.uid);
    }
  }
  const byId = new Map(scope.LHUNDG_DATA.allPool.map(question => [question.id, question]));
  assert.equal(byId.get(35).prompt, 'Warum ist es sinnvoll, einen Hund mit einem Chip zu kennzeichnen?');
  assert.equal(byId.get(35).answers.A, 'Bei aktueller Registrierung kann der Hund über die Chipnummer seinem Halter zugeordnet werden. In NRW ist ein Chip für Hunde Pflicht, die ausgewachsen mindestens 40 cm Schulterhöhe oder 20 kg Gewicht erreichen.');
  assert.equal(byId.get(35).answers.B, 'Ein Chip nach ISO-Standard kann auch im Ausland mit einem passenden Lesegerät ausgelesen werden.');
  assert.equal(byId.get(35).answers.C, 'Im Vergleich zur Tätowierung ist das Einsetzen eines Chips in der Regel weniger schmerzhaft und ohne Narkose möglich.');
  assert.equal(byId.get(35).answers.D, 'Ein Chip schadet grundsätzlich der Gesundheit des Hundes und ist deshalb nicht sinnvoll.');
  assert.deepEqual(Array.from(byId.get(35).correct), ['A', 'B', 'C']);
  vm.runInContext(readFileSync(resolve(__dirname, '../learning/explanations.js'), 'utf8'), env.context);
  const chipExplanation = scope.LHUNDG_EXPLANATIONS['legacy-35'];
  assert.equal(chipExplanation.caution, undefined);
  assert.match(chipExplanation.text, /^Kreuze A, B und C an\./);
  assert.match(chipExplanation.text, /Kontaktdaten aktuell zu halten/);
  assert.doesNotMatch(chipExplanation.text, /zu pauschal|garantierte Zuordnung/);
  assert.equal(byId.get(60).prompt, "Welche Rechtsgebiete und Vorschriften sind für Hundehalter wichtig?");
  assert.deepEqual({ ...byId.get(60).answers }, {"A": "Strafrecht, Zivilrecht, Ordnungswidrigkeitenrecht und Tierschutzrecht.", "B": "Landeshundegesetze und kommunale Vorschriften.", "C": "Tierschutz-Hundeverordnung.", "D": "Keine. Wer die Gesetze nicht kennt, muss sie auch nicht beachten."});
  assert.deepEqual(Array.from(byId.get(60).correct), ['A', 'B', 'C']);
  assert.match(scope.LHUNDG_EXPLANATIONS['legacy-60'].text, /Strafrecht.*Zivilrecht.*Ordnungswidrigkeitenrecht.*Tierschutzrecht.*Tierschutz-Hundeverordnung/);
  assert.equal(byId.get(1036).prompt, 'Dein Hund entläuft vom umzäunten Grundstück und verursacht einen Schaden. Wer kann dafür haften?');
  assert.deepEqual({ ...byId.get(1036).answers }, {"A":"Automatisch der Eigentümer des Grundstücks, von dem der Hund entlaufen ist.","B":"Nur die Person, die eine Tür offen gelassen hat.","C":"Der Hundehalter oder die Person, die vertraglich die Aufsicht über den Hund übernommen hat.","D":"Nur der Hund selbst."});
  assert.deepEqual(Array.from(byId.get(1036).correct), ['C']);
  assert.match(scope.LHUNDG_EXPLANATIONS['r97-36'].text, /§ 833 BGB.*§ 834 BGB/);
  assert.equal(byId.get(2078).prompt, 'Wer trägt die Impfung deines Hundes in den Impfpass ein?');
  assert.deepEqual({ ...byId.get(2078).answers }, {"A":"Der Züchter des Hundes.","B":"Der Tierarzt, der den Hund geimpft hat.","C":"Das Veterinäramt, wenn du die Impfung meldest."});
  assert.deepEqual(Array.from(byId.get(2078).correct), ['B']);
  assert.match(scope.LHUNDG_EXPLANATIONS['koeln-b21'].text, /gelbe Impfpass.*blaue EU-Heimtierausweis.*Reisedokument/);
  assert.equal(byId.get(40).prompt, "Warum ist es wichtig, den Tollwutimpfschutz deines Hundes aktuell zu halten?");
  assert.deepEqual({ ...byId.get(40).answers }, {"A": "In Deutschland müssen alle Hunde gegen Tollwut geimpft sein.", "B": "Auch Menschen können sich bei tollwutkranken Tieren anstecken.", "C": "In Deutschland gibt es keine Tollwut mehr, deshalb ist die Impfung unnötig.", "D": "Hunde mit wirksamem Tollwutimpfschutz haben bei Ansteckungsverdacht rechtliche Vorteile. Für viele Auslandsreisen und die Rückkehr nach Deutschland ist ein gültiger Impfschutz nötig."});
  assert.deepEqual(Array.from(byId.get(40).correct), ["B", "D"]);
  assert.equal(byId.get(1220058311).prompt, "Welche Regeln gelten für gefährliche Hunde der in § 3 Abs. 2 LHundG NRW genannten Rassen?");
  assert.deepEqual({ ...byId.get(1220058311).answers }, {"A": "Es gilt grundsätzlich ein Einfuhr- und Verbringungsverbot.", "B": "Mit diesen Hunden darf nicht gezüchtet werden.", "C": "Außerhalb eines gesicherten Grundstücks gilt grundsätzlich Leinen- und Maulkorbpflicht. Nach bestandener amtlicher Verhaltensprüfung ist eine Befreiung möglich.", "D": "Für die Haltung ist eine Erlaubnis nötig. Dazu gehören unter anderem Volljährigkeit, ein Sachkundenachweis des amtlichen Tierarztes und eine ausbruchsichere Unterbringung."});
  assert.deepEqual(Array.from(byId.get(1220058311).correct), ['A', 'B', 'C', 'D']);
  assert.match(scope.LHUNDG_EXPLANATIONS['regional-q-20259589a117c654a0caf1f7'].text, /^Kreuze A, B, C und D an\./);
  assert.equal(byId.get(1821801111).prompt, "Gegen welche Krankheiten sollte dein Hund geimpft sein, auch im Hinblick auf Reisen innerhalb der EU?");
  assert.deepEqual({ ...byId.get(1821801111).answers }, {"A": "Staupe und Hepatitis.", "B": "Leptospirose und Parvovirose.", "C": "Tetanus.", "D": "Tollwut.", "E": "Leukose.", "F": "Salmonellose."});
  assert.deepEqual(Array.from(byId.get(1821801111).correct), ['A', 'B', 'D']);
  assert.match(scope.LHUNDG_EXPLANATIONS['regional-q-d606cd204db1086c5c79bba1'].text, /^Kreuze A, B und D an\./);
  assert.equal(byId.get(1509181342).prompt, "Wie weist du deine Zuverlässigkeit nach, wenn du einen gefährlichen Hund halten möchtest?");
  assert.deepEqual({ ...byId.get(1509181342).answers }, {"A": "Mit einem Führungszeugnis zur Vorlage bei der Behörde.", "B": "Nur mit deinem Personalausweis.", "C": "Mit einer schriftlichen Bestätigung einer Privatperson, die dir vertraut."});
  assert.deepEqual(Array.from(byId.get(1509181342).correct), ["A"]);
  assert.match(scope.LHUNDG_EXPLANATIONS['legacy-40'].text, /^Kreuze B und D an\./);
  assert.match(scope.LHUNDG_EXPLANATIONS['legacy-40'].text, /§ 9 Tollwut-Verordnung/);
  assert.match(scope.LHUNDG_EXPLANATIONS['regional-q-d3a3ac2ef25117e0c2ce369f'].text, /^Kreuze A an\./);
  assert.match(byId.get(1037).answers.A, /beantragt/);
  assert.match(byId.get(3800276647).prompt, /mit anderen Hunden paaren/);
  assert.deepEqual(Array.from(byId.get(3800276647).correct), ['B']);
  assert.match(scope.LHUNDG_EXPLANATIONS[byId.get(3800276647).uid].text, /§ 3 Abs\. 3/);
  assert.match(scope.LHUNDG_EXPLANATIONS[byId.get(3800276647).uid].text, /gar nicht erst zur Paarung kommt/);
  assert.match(scope.LHUNDG_EXPLANATIONS[byId.get(3800276647).uid].text, /wegen der Verletzungsgefahr nicht gewaltsam getrennt werden/);
  assert.match(scope.LHUNDG_EXPLANATIONS[byId.get(3690570233).uid].text, /§ 20 LHundG NRW/);
  assert.equal(byId.get(2084).prompt, "Wie oft solltest du den Zwinger oder andere Bereiche, in denen sich dein Hund regelmäßig aufhält, reinigen?");
  assert.equal(byId.get(2084).answers.A, "Mindestens einmal am Tag.");
  assert.deepEqual(Array.from(byId.get(2084).correct), ['A']);
  assert.match(scope.LHUNDG_EXPLANATIONS[byId.get(2084).uid].text, /Zwinger, Hundeauslauf.*Kot muss täglich entfernt werden/);
  assert.match(byId.get(1043).prompt, /Rottweilers/);
  assert.doesNotMatch(byId.get(1043).prompt, /65 cm/);
  assert.match(byId.get(2060).answers.B, /achten Lebenswoche/);
  for (const id of [822134745, 766967669, 2114, 1027769061, 60, 1351333889, 64, 1043, 2078797853, 167687431, 2060]) {
    assert(scope.LHUNDG_DATA.allPool.some(question => question.id === id));
  }
});
