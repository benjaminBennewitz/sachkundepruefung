/* scripts/quality/regional-exams.test.cjs */

const { assert, readFileSync, resolve, test, fixtures, newProfiles, setup, ids } = require('./regional-exams-setup.cjs');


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
  /** Erzeugt einen vereinfachten Knoten für die getestete Ansicht. */
  const node = () => ({ children: [],
    /** Bildet das Anhängen an den Testknoten ab. */
    append(...children) { this.children.push(...children); } });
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
