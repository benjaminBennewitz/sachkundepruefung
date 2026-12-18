/* scripts/quality/regional-catalogues.test.mjs */

/**
 * @file Regressionstests für regionale Lernkataloge.
 * @description Prüft Deduplizierung, Quellenreihenfolge, Importgrenzen und Laufzeitregistrierung.
 * @author Benjamin Bennewitz [B²]
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { compileCatalogues, readCatalogueBase, signature } from '../import-regional-catalogues.mjs';
import { projectRoot } from '../config.mjs';
import { checkQuestions } from './data-rules.mjs';
import fixtures from './learning-fixtures.cjs';

const original = {
  id: 21, uid: 'existing', sourceId: '4', sourceKey: 'existing', source: 'Vorlage',
  type: 'multi', prompt: 'Welche Aussage passt?', category: 'Alltag', options: ['A', 'B'],
  answers: { A: 'Erste Option', B: 'Zweite Option' }, correct: ['A'], requiresVisual: false, images: []
};
const sample = { ...original, prompt: 'Eine weitere Frage?' };
const base = {
  LHUNDG_REGIONAL_EDITIONS: { erste: { title: 'Erste', count: 2 }, zweite: { title: 'Zweite', count: 2 } },
  LHUNDG_QUESTIONS: [original]
};
/** Erstellt ein regionales Testpaket. */
const pack = (id, entries) => ({ id, permission: 'Interne Testfreigabe', entries });
/** Liefert die Katalogbeschreibung für den Vergleich. */
const descriptor = (sourceId, question) => ({ sourceId, sourcePage: 1, question });

test('Identische Inhalte teilen eine ID; Optionen, Wortlaut und Lösung bleiben eigenständig', () => {
  const first = pack('erste', [descriptor('B2', original), descriptor('A1', sample)]);
  const second = pack('zweite', [
    descriptor('11', { ...sample, prompt: 'Eine  weitere Frage.' }),
    descriptor('14', { ...original, correct: ['B'] })
  ]);
  const result = compileCatalogues([first, second], base);
  assert.deepEqual(result.catalogues.erste.map(entry => entry.sourceId), ['B2', 'A1']);
  assert.equal(result.catalogues.erste[0].id, original.id);
  assert.equal(result.catalogues.erste[1].id, result.catalogues.zweite[0].id);
  assert.equal(result.questions.length, 2);
  assert.notEqual(result.catalogues.erste[0].id, result.catalogues.zweite[1].id);
  assert.notEqual(result.catalogues.erste[1].id, result.catalogues.zweite[1].id);
  assert.equal(compileCatalogues([second, first], base).catalogues.erste[1].id, result.catalogues.erste[1].id);
});

test('Varianten von Formulierung, Antwortoptionen und Lösung werden nie zusammengefasst', () => {
  const result = compileCatalogues([
    pack('erste', [
      descriptor('A1', { ...original, prompt: 'Etwas anders formuliert?' }),
      descriptor('A2', { ...original, answers: { ...original.answers, B: 'Andere Option' } })
    ]),
    pack('zweite', [{ sourceId: 'X1', ref: original.uid }, descriptor('X2', { ...original, correct: ['B'] })])
  ], base);

  assert.equal(result.questions.length, 3);
  assert.equal(result.catalogues.zweite[0].id, original.id);
  assert.equal(new Set(Object.values(result.catalogues).flat().map(entry => entry.id)).size, 4);
});

test('Unklare Nutzungsgrundlage, unvollständige Liste oder defekte Frage bricht den Import ab', () => {
  assert.throws(() => compileCatalogues([{ id: 'erste', entries: [] }], base), /Nutzungsgrundlage/u);
  assert.throws(() => compileCatalogues([pack('erste', [descriptor('A1', original)])], base), /Unvollständiger Katalog/u);
  assert.throws(() => compileCatalogues([pack('erste', [
    { sourceId: '1', ref: 'fehlt' }, descriptor('2', sample)
  ])], base), /Unbekannte Fragenreferenz/u);
  assert.throws(() => compileCatalogues([pack('erste', [
    descriptor('1', original), descriptor('1', sample)
  ])], base), /Originalnummer/u);
  assert.throws(() => compileCatalogues([pack('erste', [
    descriptor('1', original), descriptor('2', { ...sample, correct: ['C'] })
  ])], base), /Ungültige Lösung/u);
});

test('Echte Laufzeit registriert eine vollständige Ausgabe als interne Quelle', () => {
  const env = fixtures.environment(['data', 'essen', 'sources', 'core', 'profiles', 'session']);
  const before = Object.keys(env.trainer.profiles).filter(id => env.trainer.profiles[id].examCount);
  const actual = readCatalogueBase();
  const existing = actual.LHUNDG_QUESTIONS[0];
  const entries = actual.LHUNDG_QUESTIONS.slice(0, 123).map((question, index) => ({
    sourceId: `Z${index + 1}`,
    sourcePage: 9,
    ref: question.uid
  }));
  const compiled = compileCatalogues([{
    id: 'koeln-2019', permission: 'Interne Testfreigabe', entries
  }], actual);
  const select = { items: [],
    /** Bildet das Anhängen an den Testknoten ab. */
    append(value) { this.items.push(value); },
    /** Löst den im Test benötigten Selektor ohne Browser auf. */
    querySelector: () => null };
  env.scope.document = {
    /** Löst IDs gegen die Testelemente auf. */
    getElementById: name => name === 'testSelect' ? select : null,
    /** Ersetzt die native Elementerzeugung durch einen Testknoten. */
    createElement: () => ({})
  };
  env.scope.LHUNDG_REGIONAL_PACKS = compiled;
  vm.runInContext(readFileSync(resolve(projectRoot, 'scripts/learning/regional-catalogues.js'), 'utf8'), env.context);
  const session = fixtures.session(env, '?mode=regional-koeln-2019');
  assert.equal(session.isExam, false);
  assert.deepEqual(Array.from(session.questions, question => question.id),
    actual.LHUNDG_QUESTIONS.slice(0, 123).map(question => question.id));
  assert.equal(session.questions[0], env.scope.LHUNDG_QUESTIONS[0]);
  assert.equal(session.config.catalogueEntries[existing.id].sourceId, 'Z1');
  assert.equal(session.answerKey, 'lhundg-answers-regional-koeln-2019-v1');
  assert.equal(select.items.length, 0);
  assert.deepEqual(Object.keys(env.trainer.profiles).filter(id => env.trainer.profiles[id].examCount), before);
});

test('Installierte Kataloge enthalten gültige Referenzen, Originalreihenfolgen und Bildzuordnungen', () => {
  const {
    LHUNDG_REGIONAL_EDITIONS: editions,
    LHUNDG_QUESTIONS: originals
  } = readCatalogueBase();
  const scope = { window: {} };
  vm.runInNewContext(readFileSync(resolve(projectRoot, 'scripts/learning/regional-packs.js'), 'utf8'), scope);
  const { questions, catalogues, allQuestionIds, ownQuestions } = fixtures.plain(scope.window.LHUNDG_REGIONAL_PACKS);
  const expectedSections = {
    'koeln-2019': [58, 49, 16],
    'bonn-historisch': [58, 48, 10],
    aachen: [58, 50, 16],
    'rhein-kreis-neuss': [58, 48, 10],
    'rhein-sieg': [66, 36, 12],
    'rhein-berg': [66, 36, 12],
    leverkusen: []
  };
  const mindenKeys = JSON.parse(readFileSync(resolve(projectRoot, 'scripts/quality/minden-keys.json'), 'utf8'));
  assert.deepEqual(Object.keys(catalogues).sort(), [...Object.keys(expectedSections), 'minden-luebbecke'].sort());
  const byId = new Map([...originals, ...questions].map(question => [question.id, question]));
  assert.equal(byId.size, originals.length + questions.length);
  checkQuestions([...originals, ...questions, ...ownQuestions], {}, projectRoot);
  const used = new Set();

  for (const [slug, entries] of Object.entries(catalogues)) {
    assert.equal(entries.length, editions[slug].count);
    assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
    const numbers = slug === 'minden-luebbecke' ? Object.keys(mindenKeys) : expectedSections[slug].length
      ? expectedSections[slug].flatMap((length, part) =>
        Array.from({ length }, (_, index) => `${'ABC'[part]}${index + 1}`))
      : Array.from({ length: entries.length }, (_, index) => String(index + 1));
    assert.deepEqual(entries.map(entry => entry.sourceId),
      numbers.filter(number => slug !== 'rhein-kreis-neuss' || number !== 'A11'));
    let page = 1;
    for (const entry of entries) {
      assert(entry.sourcePage >= page);
      assert(byId.has(entry.id), `${slug}/${entry.sourceId}`);
      used.add(entry.id);
      page = entry.sourcePage;
    }
  }

  assert(questions.every(question => used.has(question.id)));
  const baseIds = readCatalogueBase().LHUNDG_POOLS.allPool;
  const added = allQuestionIds.slice(baseIds.length);
  assert.deepEqual(allQuestionIds.slice(0, baseIds.length), baseIds);
  assert.equal(allQuestionIds.length, 747);
  assert.equal(new Set(allQuestionIds).size, allQuestionIds.length);
  const groups = fixtures.environment(['data']).scope.LHUNDG_QUESTION_GROUPS;
  /** Ordnet Varianten der gemeinsamen Fragenkennung zu. */
  const canonicalId = id => groups[id] ?? id;
  const known = new Map(baseIds.map(id => [signature(byId.get(id)), id]));
  for (const id of added) {
    assert(used.has(id));
    const key = signature(byId.get(id));
    if (known.has(key)) {
      assert.equal(canonicalId(id), canonicalId(known.get(key)), `Unverbundene Dublette im Quellenbestand: ${id}`);
    } else known.set(key, id);
  }
  for (const question of ownQuestions) {
    const key = signature(question);
    assert(!known.has(key), `Doppelte Signatur im Gesamtpool: ${question.id}`);
    known.set(key, question.id);
  }
  const learningIds = Object.entries(catalogues)
    .filter(([slug]) => !editions[slug].examOnly)
    .flatMap(([, entries]) => entries.map(entry => entry.id));
  assert(learningIds.every(id => known.has(signature(byId.get(id)))));
  const rbkOnly = catalogues['rhein-berg'].filter(entry => !learningIds.includes(entry.id));
  assert.deepEqual(rbkOnly.map(entry => entry.sourceId), ['A47', 'A54', 'B16', 'B21', 'C8', 'C11']);
  assert(rbkOnly.every(entry => !allQuestionIds.includes(entry.id)));

  assert.deepEqual(Object.fromEntries(catalogues['minden-luebbecke'].map(({ id, sourceId }) =>
    [sourceId, byId.get(id).correct])), mindenKeys);
  assert(catalogues['minden-luebbecke'].every(({ id }) => allQuestionIds.includes(id)));

  const rbkKeys = JSON.parse(readFileSync(resolve(projectRoot, 'scripts/quality/rbk-keys.json'), 'utf8'));
  const actualKeys = Object.fromEntries(catalogues['rhein-berg'].map(({ id, sourceId }) =>
    [sourceId, byId.get(id).correct]));
  assert.deepEqual(actualKeys, rbkKeys);
  /** Löst Referenzen im lokalen Testbestand auf. */
  const lookup = (slug, sourceId) => byId.get(catalogues[slug].find(entry => entry.sourceId === sourceId).id);
  assert.deepEqual(lookup('koeln-2019', 'A1').correct, ['A', 'B', 'C']);
  assert.deepEqual(lookup('bonn-historisch', 'A2').correct, ['A:1', 'B:6', 'C:3', 'D:4', 'E:2', 'F:5']);
  assert.deepEqual(lookup('rhein-sieg', 'B16').options, ['A', 'B', 'D']);
  assert.deepEqual(lookup('rhein-sieg', 'B16').correct, ['A', 'B']);
  assert.deepEqual(lookup('rhein-berg', 'B16').options, ['A', 'B', 'C']);
  assert.deepEqual(lookup('rhein-berg', 'B16').correct, ['A', 'B']);
  assert.notDeepEqual(lookup('koeln-2019', 'A2').images, lookup('bonn-historisch', 'A2').images);
});

test('Die Aufgabe zur Rutenhaltung teilt ein Schaubild und erscheint im Gesamtpool einmal', () => {
  const scope = { window: {} };
  vm.runInNewContext(readFileSync(resolve(projectRoot, 'scripts/learning/regional-packs.js'), 'utf8'), scope);
  const { questions, catalogues, allQuestionIds } = fixtures.plain(scope.window.LHUNDG_REGIONAL_PACKS);
  const byId = new Map(questions.map(question => [question.id, question]));
  /** Löst Referenzen im lokalen Testbestand auf. */
  const lookup = (slug, sourceId) => byId.get(catalogues[slug].find(entry => entry.sourceId === sourceId).id);
  const koeln = lookup('koeln-2019', 'A5');
  for (const slug of ['rhein-sieg', 'rhein-berg']) {
    const question = lookup(slug, 'A4');
    assert.deepEqual(question.images, koeln.images);
    assert.deepEqual(question.correct, koeln.correct);
    assert(!allQuestionIds.includes(question.id));
  }
  assert(allQuestionIds.includes(koeln.id));
});

test('Rheinisch-Bergischer Kreis verwendet die bestehende Prüfungswertung und Sitzungstrennung', () => {
  const env = fixtures.environment(['data', 'essen', 'sources', 'core', 'profiles', 'regional-packs', 'session', 'results']);
  const before = fixtures.plain(env.trainer.profiles);
  const examOptions = [];
  env.scope.document = {
    /** Löst IDs gegen die Testelemente auf. */
    getElementById: name => ({ testSelect: {
      /** Bildet das Anhängen an den Testknoten ab. */
      append: option => examOptions.push(option) } })[name] ?? null,
    /** Ersetzt die native Elementerzeugung durch einen Testknoten. */
    createElement: () => ({})
  };
  vm.runInContext(readFileSync(resolve(projectRoot, 'scripts/learning/regional-catalogues.js'), 'utf8'), env.context);
  assert.deepEqual(Object.keys(env.trainer.profiles).filter(mode => env.trainer.profiles[mode].examCount && !['aachenexam', 'rbkexam', 'mindenexam', 'recklinghausenexam'].includes(mode)),
    Object.keys(before).filter(mode => before[mode].examCount));
  for (const [mode, profile] of Object.entries(before)) assert.deepEqual(fixtures.plain(env.trainer.profiles[mode]), profile);

  const first = fixtures.session(env, '?mode=rbkexam');
  const pool = env.scope.LHUNDG_DATA[first.config.pool];
  assert.equal(first.answerKey.startsWith('lhundg-rbkexam-v1:'), true);
  assert.equal(first.metaKey.startsWith('lhundg-rbkexam-meta-v2:'), true);
  assert.equal(first.kind, 'sessionStorage');
  assert.equal(first.questions.length, 38);
  assert.equal(new Set(first.questions.map(question => question.id)).size, 38);
  assert.equal(pool.length, 113);
  assert.equal(new Set(Object.values(first.config.catalogueEntries).map(entry => entry.sourceId[0])).size, 3);
  assert.deepEqual(examOptions.map(option => option.value), ['aachenexam', 'rbkexam', 'mindenexam', 'recklinghausenexam']);

  const ordered = Array.from(pool);
  const multiple = ordered.find(question => question.type === 'multi' && question.correct.length > 1);
  const selectedIds = [multiple, ...ordered.filter(question => question !== multiple)].slice(0, 38).map(question => question.id);
  const query = `?mode=rbkexam&ids=${selectedIds.join(',')}`;
  const exam = fixtures.session(env, query);
  const results = new env.trainer.Results(exam, {});
  for (const question of exam.questions.slice(1, 27)) exam.state.answers.set(question.id, new Set(question.correct));
  exam.state.answers.set(multiple.id, new Set(multiple.correct.slice(0, 1)));
  const incomplete = results.calculate(exam.questions);
  assert.equal(incomplete.correct, 26);
  assert.equal(results.title(incomplete, false), 'Noch ein bisschen üben.');
  exam.state.answers.set(multiple.id, new Set(multiple.correct));
  const complete = results.calculate(exam.questions);
  assert.equal(complete.correct, 27);
  assert.equal(results.title(complete, false), 'Übungstest bestanden.');
  exam.persist();

  const restored = fixtures.session(env, query);
  assert.equal(restored.state.answers.size, 27);
  assert.equal(env.scope.localStorage.getItem(exam.answerKey), null);
  assert.equal(fixtures.session(env, '?mode=all').questions.length, 531);
});

test('Aachen teilt den Lernpool und besteht ab 35 exakt gelösten Aufgaben', () => {
  const env = fixtures.environment(['data', 'essen', 'sources', 'core', 'profiles', 'regional-packs', 'session', 'results']);
  const examOptions = [];
  env.scope.document = {
    /** Löst IDs gegen die Testelemente auf. */
    getElementById: name => ({
      testSelect: { /** Bildet das Anhängen an den Testknoten ab. */ append: option => examOptions.push(option) }
    })[name] ?? null,
    /** Ersetzt die native Elementerzeugung durch einen Testknoten. */
    createElement: () => ({})
  };
  vm.runInContext(readFileSync(resolve(projectRoot, 'scripts/learning/regional-catalogues.js'), 'utf8'), env.context);
  const study = fixtures.session(env, '?mode=regional-aachen');
  const generated = fixtures.session(env, '?mode=aachenexam');
  assert.equal(study.questions.length, 124);
  assert.equal(study.config.defaultExam, 'aachenexam');
  assert(study.questions.some(question => question.type === 'mapping'));
  assert.equal(generated.timeLimit, 0);
  assert.equal(generated.kind, 'sessionStorage');
  assert.match(generated.answerKey, /^lhundg-aachenexam-v1:/);
  assert.equal(generated.config.learningMode, 'regional-aachen');
  assert.equal(generated.config.catalogueEntries, study.config.catalogueEntries);
  assert.equal(generated.questions.length, 50);
  assert.equal(new Set(generated.questions.map(question => question.id)).size, 50);
  assert(generated.questions.every(question => study.questions.includes(question)));
  assert(examOptions.some(option => option.value === 'aachenexam'));

  const multiple = study.questions.find(question => question.type === 'multi' && question.correct.length > 1);
  const mapping = study.questions.find(question => question.type === 'mapping');
  const selectedIds = [multiple, mapping, ...study.questions.filter(question => question !== multiple && question !== mapping)]
    .slice(0, 50).map(question => question.id);
  const exam = fixtures.session(env, `?mode=aachenexam&ids=${selectedIds.join(',')}`);
  const results = new env.trainer.Results(exam, {});
  for (const question of exam.questions.slice(1, 35)) exam.state.answers.set(question.id, new Set(question.correct));
  exam.state.answers.set(multiple.id, new Set(multiple.correct.slice(0, -1)));
  const incomplete = results.calculate(exam.questions);
  assert.equal(incomplete.correct, 34);
  assert.equal(results.title(incomplete, false), 'Noch ein bisschen üben.');
  exam.state.answers.set(multiple.id, new Set(multiple.correct));
  const complete = results.calculate(exam.questions);
  assert.equal(complete.correct, 35);
  assert.equal(results.title(complete, false), 'Übungstest bestanden.');
});


test('Minden-Lübbecke verwendet 50 verschiedene Aufgaben ohne Zeitlimit und besteht ab 35 exakt gelösten Aufgaben', () => {
  const env = fixtures.environment(['data', 'essen', 'sources', 'core', 'profiles', 'regional-packs', 'session', 'results']);
  env.scope.document = {
    /** Löst IDs gegen die Testelemente auf. */
    getElementById: name => ({
      testSelect: { /** Bildet das Anhängen an den Testknoten ab. */ append() {} }
    })[name] ?? null,
    /** Ersetzt die native Elementerzeugung durch einen Testknoten. */
    createElement: () => ({})
  };
  vm.runInContext(readFileSync(resolve(projectRoot, 'scripts/learning/regional-catalogues.js'), 'utf8'), env.context);
  const study = fixtures.session(env, '?mode=regional-minden-luebbecke');
  const generated = fixtures.session(env, '?mode=mindenexam');
  assert.equal(study.questions.length, 52);
  assert(study.questions.some(question => question.type === 'mapping' && question.images.length));
  assert.equal(generated.timeLimit, 0);
  assert.equal(generated.kind, 'sessionStorage');
  assert.match(generated.answerKey, /^lhundg-mindenexam-v1:/);
  assert.equal(study.config.defaultExam, 'mindenexam');
  assert.equal(generated.config.learningMode, 'regional-minden-luebbecke');
  assert.equal(generated.questions.length, 50);
  assert.equal(new Set(generated.questions.map(question => question.id)).size, 50);
  assert(generated.questions.every(question => study.questions.includes(question)));

  const multiple = study.questions.find(question => question.type === 'multi' && question.correct.length > 1);
  const mapping = study.questions.find(question => question.type === 'mapping');
  const selectedIds = [multiple, mapping, ...study.questions.filter(question => question !== multiple && question !== mapping)]
    .slice(0, 50).map(question => question.id);
  const exam = fixtures.session(env, `?mode=mindenexam&ids=${selectedIds.join(',')}`);
  const results = new env.trainer.Results(exam, {});
  for (const question of exam.questions.slice(1, 35)) exam.state.answers.set(question.id, new Set(question.correct));
  exam.state.answers.set(multiple.id, new Set(multiple.correct.slice(0, -1)));
  const incomplete = results.calculate(exam.questions);
  assert.equal(incomplete.correct, 34);
  assert.equal(results.title(incomplete, false), 'Noch ein bisschen üben.');
  exam.state.answers.set(multiple.id, new Set(multiple.correct));
  const complete = results.calculate(exam.questions);
  assert.equal(complete.correct, 35);
  assert.equal(results.title(complete, false), 'Übungstest bestanden.');
  for (const question of exam.questions) exam.state.answers.set(question.id, new Set(question.correct));
  const perfect = results.calculate(exam.questions);
  assert.equal(perfect.correct, 50);
  assert.equal(results.title(perfect, false), 'Übungstest bestanden.');
});


test('Kammer und Recklinghausen verwenden ihre redaktionellen Fragen, Quellen und Testbedingungen', () => {
  const env = fixtures.environment(['data', 'essen', 'sources', 'core', 'profiles', 'regional-packs', 'session']);
  const select = {
    /** Bildet das Anhängen an den Testknoten ab. */
    append() {},
    /** Löst den im Test benötigten Selektor ohne Browser auf. */
    querySelector: () => null };
  env.scope.document = {
    /** Löst IDs gegen die Testelemente auf. */
    getElementById: name => name === 'testSelect' ? select : null,
    /** Ersetzt die native Elementerzeugung durch einen Testknoten. */
    createElement: () => ({})
  };
  vm.runInContext(readFileSync(resolve(projectRoot, 'scripts/learning/regional-catalogues.js'), 'utf8'), env.context);
  const kammer = fixtures.session(env, '?mode=kammer197');
  assert.equal(kammer.questions.length, 197);
  assert(kammer.questions.every(question => question.sourceReferences.some(ref => ref.sourceKey === 'kammer197') && (question.reworded || question.example || question.ownQuestion)));
  assert.deepEqual(Array.from(kammer.questions, question => Number(question.sourceReferences.find(ref => ref.sourceKey === 'kammer197').sourceId)),
    Array.from({ length: 197 }, (_, index) => index + 1));
  assert(kammer.questions.every(question => env.scope.LHUNDG_DATA.allPool.includes(question)));

  const para11 = fixtures.session(env, '?mode=exam11');
  assert.equal(para11.questions.length, 30);
  assert.equal(para11.config.passCount, null);
  assert(para11.questions.every(question => kammer.questions.includes(question)));

  const recklinghausen = fixtures.session(env, '?mode=recklinghausenexam');
  assert.equal(recklinghausen.questions.length, 60);
  assert.equal(new Set(recklinghausen.questions.map(question => question.id)).size, 60);
  assert.equal(recklinghausen.timeLimit, 60 * 60_000);
  assert.equal(recklinghausen.config.passCount, 36);
  assert(recklinghausen.questions.some(question => kammer.questions.includes(question)));
  for (const group of recklinghausen.config.requiredQuestionGroups) {
    assert(recklinghausen.questions.some(question => group.includes(question.id)));
  }
});
