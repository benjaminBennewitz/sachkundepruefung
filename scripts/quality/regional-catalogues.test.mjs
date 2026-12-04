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
const pack = (id, entries) => ({ id, permission: 'Interne Testfreigabe', entries });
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

test('Echte Laufzeit registriert eine vollständige Ausgabe nur als Lernprofil', () => {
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
  const select = { items: [], append(value) { this.items.push(value); }, querySelector: () => null };
  env.scope.document = {
    getElementById: name => name === 'modeSelect' ? select : null,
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
  assert.equal(select.items.length, 1);
  assert.deepEqual(Object.keys(env.trainer.profiles).filter(id => env.trainer.profiles[id].examCount), before);
});

test('Installierte Kataloge enthalten gültige Referenzen, Originalreihenfolgen und Bildzuordnungen', () => {
  const {
    LHUNDG_REGIONAL_EDITIONS: editions,
    LHUNDG_QUESTIONS: originals
  } = readCatalogueBase();
  const scope = { window: {} };
  vm.runInNewContext(readFileSync(resolve(projectRoot, 'scripts/learning/regional-packs.js'), 'utf8'), scope);
  const { questions, catalogues, allQuestionIds } = fixtures.plain(scope.window.LHUNDG_REGIONAL_PACKS);
  const expectedSections = {
    'koeln-2019': [58, 49, 16],
    'bonn-historisch': [58, 48, 10],
    aachen: [58, 50, 16],
    'rhein-kreis-neuss': [58, 48, 10],
    'rhein-sieg': [66, 36, 12],
    leverkusen: []
  };
  assert.deepEqual(Object.keys(catalogues).sort(), Object.keys(expectedSections).sort());
  const byId = new Map([...originals, ...questions].map(question => [question.id, question]));
  assert.equal(byId.size, originals.length + questions.length);
  checkQuestions(questions, {}, projectRoot);
  const used = new Set();

  for (const [slug, entries] of Object.entries(catalogues)) {
    assert.equal(entries.length, editions[slug].count);
    assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
    const numbers = expectedSections[slug].length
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
  assert.equal(allQuestionIds.length, 750);
  assert.equal(new Set(allQuestionIds).size, allQuestionIds.length);
  const known = new Set(baseIds.map(id => signature(byId.get(id))));
  for (const id of added) {
    assert(used.has(id));
    const key = signature(byId.get(id));
    assert(!known.has(key), `Doppelte Signatur im Gesamtpool: ${id}`);
    known.add(key);
  }
  assert([...used].every(id => known.has(signature(byId.get(id)))));
  const lookup = (slug, sourceId) => byId.get(catalogues[slug].find(entry => entry.sourceId === sourceId).id);
  assert.deepEqual(lookup('koeln-2019', 'A1').correct, ['A', 'B', 'C']);
  assert.deepEqual(lookup('bonn-historisch', 'A2').correct, ['A:1', 'B:6', 'C:3', 'D:4', 'E:2', 'F:5']);
  assert.deepEqual(lookup('rhein-sieg', 'B16').options, ['A', 'B', 'D']);
  assert.deepEqual(lookup('rhein-sieg', 'B16').correct, ['A', 'B']);
  assert.notDeepEqual(lookup('koeln-2019', 'A2').images, lookup('bonn-historisch', 'A2').images);
});
