/* scripts/quality/regional-exams-sources.test.cjs */

const { assert, readFileSync, resolve, vm, test, fixtures, setup, ids } = require('./regional-exams-setup.cjs');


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
  /** Ersetzt die native Elementerzeugung durch einen Testknoten. */
  env.scope.document.createElement = () => ({
    /** Bildet das Anhängen an den Testknoten ab. */
    append(...children) { this.children = children; } });
  env.scope.LHUNDG_REGIONAL_EXAMS.appendShortcuts({
    /** Bildet das Anhängen an den Testknoten ab. */
    append: link => links.push(link) });
  for (const slug of ['solingen', 'oberhausen', 'neuss', 'paderborn', 'rhein-sieg']) assert.equal(links.filter(link => link.href === `lernen.html?mode=${slug}exam`).length, 1);
  /** Sucht den für die Prüfung benötigten Eintrag. */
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
  /** Ordnet Varianten für den Dublettentest einer Gruppe zu. */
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
  controller.view = {
    /** Simuliert den Sprung zur gewählten Frage. */
    goTo: (id, options) => { assert.equal(options.persist, false); jumps.push(id); } };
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
