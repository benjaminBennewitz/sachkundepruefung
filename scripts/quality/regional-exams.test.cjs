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

test('Regionale Prüfungen registrieren zwölf Varianten und referenzieren den gemeinsamen Lernpool', () => {
  const env = setup();
  const data = env.scope.LHUNDG_DATA;
  const pool = data.allPool;
  const before = fixtures.environment(['data', 'regional-packs']);
  assert.deepEqual(ids(pool), Array.from(before.scope.LHUNDG_REGIONAL_PACKS.learningQuestionIds));
  assert.equal(pool.length, 587);
  assert.equal(pool.filter(question => question.requiresVisual).length, 26);
  assert.equal(new Set(env.examOptions).size, env.examOptions.length);
  assert.equal(Object.values(env.trainer.profiles).filter(config => config.examCount).length, 20);

  const sources = [...env.scope.LHUNDG_QUESTIONS, ...env.scope.LHUNDG_REGIONAL_PACKS.questions,
    ...data.essenExamples.filter(question => question.example), ...env.scope.LHUNDG_REGIONAL_PACKS.ownQuestions];
  const byId = new Map(sources.map(question => [question.id, question]));
  assert.equal(byId.size, 986);
  assert.equal(new Set(pool.flatMap(question => question.sourceReferences.map(ref => ref.id))).size, byId.size);
  for (const original of byId.values()) {
    const matches = pool.filter(question => question.sourceReferences.some(ref => ref.id === original.id &&
      ref.sourceKey === original.sourceKey && ref.sourceId === original.sourceId));
    assert.equal(matches.length, 1, original.uid);
  }
  assert(pool.every(question => question.topics.length));
  assert(pool.some(question => question.id === 2089));
  assert(pool.some(question => question.id === 1500506066));
  assert.equal(pool.filter(question => question.example).length, 16);
  assert.notEqual(env.scope.LHUNDG_CORE.questionGroupId(1003), env.scope.LHUNDG_CORE.questionGroupId(1020));
  for (const [mode, [count, required, minutes, sectionCount]] of Object.entries(newProfiles)) {
    assert(env.examOptions.includes(mode), mode);
    const current = fixtures.session(env, '?mode=' + mode);
    assert.equal(current.config.certificateScope, mode === 'neussexam' ? 'para3and10' : 'para3', mode);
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
      assert(question.images.every(path => path.endsWith('.svg')));
      if (sectionCount) {
        assert.equal(question.singleChoice, true);
        assert.equal(question.correct.length, 1);
        assert.equal(question.options.length, 4);
      }
    }
  }
  assert.equal(data.essenExamples.filter(question => question.example).length, 16);
  assert(!pool.some(question => question.singleChoice || question.examSection));
  assert(data['exam-dueren'].every(question => question.sourceReferences.some(ref => ref.sourceKey === 'koeln' &&
    !/^(?:A(?:38|41|49|52)|C\d+)$/u.test(ref.sourceId))));
  assert.deepEqual(ids(data['exam-koeln']), ids(data['exam-duesseldorf']));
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
  assert.equal(pool.length, 111);
  assert.equal(new Set(ids(pool)).size, pool.length);
  const excluded = new Set(['A9', 'A34', 'A38', 'A45', 'A52', 'B12', 'C10']);
  const groupId = env.scope.LHUNDG_CORE.questionGroupId;
  const expectedIds = new Set([...entries.filter(entry => !excluded.has(entry.sourceId)).map(entry => groupId(entry.id)),
    ...pack.ownQuestions.map(question => groupId(question.id))]);
  assert.deepEqual(new Set(ids(pool)), expectedIds);
  assert.deepEqual(ids(pool.filter(question => question.ownQuestion)), [5001, 5002, 5003, 5004]);
  assert.equal(session.config.examCount, 38);
  assert.equal(session.config.passCount, 28);
  assert.equal(session.config.durationMinutes, 60);
  for (const question of pack.ownQuestions) {
    assert(env.scope.LHUNDG_DATA.allPool.some(item => item.id === question.id));
    assert.equal(question.sourceKey, 'ownLearning');
    assert(question.explanation && new URL(question.sourceUrl).protocol === 'https:');
    if (question.topics.includes('Recht')) assert(question.legalReference);
  }
  assert.deepEqual(Array.from(pack.ownQuestions, question => Array.from(question.correct)), [['B'], ['A', 'C'], ['C'], ['B', 'C']]);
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
