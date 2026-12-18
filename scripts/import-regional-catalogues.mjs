/* scripts/import-regional-catalogues.mjs */

/**
 * @file Sammelimport für regionale Lernkataloge.
 * @description Prüft autorisierte Quelldaten, dedupliziert Fragen und schreibt ein gemeinsames Datenmodul.
 * @author Benjamin Bennewitz [B²]
 */
import { regionalModule } from './build-catalogues.mjs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { projectRoot } from './config.mjs';
import { checkQuestions } from './quality/data-rules.mjs';

const root = projectRoot;
const target = resolve(root, 'scripts/learning/regional-packs.js');

/**
 * Liest die echten Fragen und die zugelassenen Katalogkennungen ohne Browser.
 * @returns {object} Gemeinsamer Bestand und regionale Vorlagen.
 */
export function readCatalogueBase() {
  const scope = vm.createContext({ window: {} });
  for (const name of ['data', 'regional-catalogues']) {
    vm.runInContext(readFileSync(resolve(root, 'scripts/learning', `${name}.js`), 'utf8'), scope);
  }
  return JSON.parse(JSON.stringify(scope.window));
}

/** @param {*} value Element der Signatur. @returns {*} Normalisierter Vergleichswert. */
function normalize(value) {
  if (typeof value === 'string') {
    // Typografie am Satzende und im Leerraum ist kein fachlicher Unterschied.
    return value.normalize('NFC').replace(/\s+/gu, ' ').trim().replace(/[.!?]+$/u, '');
  }
  if (Array.isArray(value)) return value.map(normalize);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, normalize(value[key])]));
  }
  return value;
}

/** @param {object} question Frage. @returns {string} Vergleich ohne Identität und Quellenmetadaten. */
export function signature(question) {
  const { type, prompt, options, answers, correct, requiresVisual, images,
    mappingKeys, mappingChoices, mappingLabels, mappingTargets } = question;
  return JSON.stringify(normalize({
    type, prompt, options, answers, correct: [...correct].sort(), requiresVisual,
    // Bildpfade bleiben exakt. Abweichende Abbildungen werden nicht stillschweigend zusammengelegt.
    images: JSON.stringify(images), mappingKeys, mappingChoices, mappingLabels, mappingTargets
  }));
}

/** @param {string} uid Stabile Quell-ID. @returns {number} Deterministische ID im reservierten Bereich. */
function numericId(uid) {
  return 1_000_000 + createHash('sha256').update(uid).digest().readUInt32LE(0);
}

/** @param {*} value Quellennummer. @returns {boolean} Erlaubtes Originalnummerformat. */
function validSourceId(value) {
  return typeof value === 'string' && /^[A-Z0-9][A-Z0-9._-]{0,29}$/u.test(value);
}

/** Prüft die Freigabe und die erwartete Anzahl vor der ersten Übernahme. */
function checkPack(pack, editions, result) {
  assert(Object.hasOwn(editions, pack.id), `Unbekannter Katalog: ${pack.id}`);
  assert(!Object.hasOwn(result.catalogues, pack.id), `Katalog doppelt: ${pack.id}`);
  assert(typeof pack.permission === 'string' && Boolean(pack.permission.trim()), `Nutzungsgrundlage fehlt: ${pack.id}`);
  assert(Array.isArray(pack.entries) && pack.entries.length, `Leerer Katalog: ${pack.id}`);
  const edition = editions[pack.id];
  const expected = edition.count ?? pack.expectedCount;
  assert(Number.isInteger(expected) && expected > 0 && pack.entries.length === expected,
    `Unvollständiger Katalog ${pack.id}: erwartet ${expected}, gefunden ${pack.entries.length}`);
  return edition;
}

/** Prüft Antwortschlüssel, Bildquellen und Pflichtfelder einer neuen Frage. */
function validateInput(entry, sourceId, originals) {
  const input = entry.question;
  const { type, prompt, category, options, answers, correct, requiresVisual, images,
    mappingKeys, mappingChoices, mappingLabels, mappingTargets, note } = input;
  const asset = /^assets\/questions\/regional\/[a-z0-9][a-z0-9._-]*\.(?:webp|png|jpg|jpeg)$/iu;
  assert(typeof prompt === 'string' && prompt.trim() && typeof category === 'string' && category.trim(),
    `Fragetext oder Thema fehlt: ${sourceId}`);
  assert(type === 'multi' || type === 'mapping', `Ungültiger Fragetyp: ${sourceId}`);
  assert(Array.isArray(options) && options.every(value => /^[A-G]$/u.test(value)) &&
    (type === 'mapping' || options.length), `Ungültige Antwortoptionen: ${sourceId}`);
  assert(answers && options.every(value => Object.hasOwn(answers, value) && typeof answers[value] === 'string' && answers[value].trim()),
    `Fehlender Antworttext: ${sourceId}`);
  assert(Array.isArray(correct) && correct.length && new Set(correct).size === correct.length,
    `Fehlender oder doppelter Lösungsschlüssel: ${sourceId}`);
  assert(typeof requiresVisual === 'boolean' && Array.isArray(images) && images.every(path => asset.test(path) ||
    originals.some(original => original.images?.includes(path))), `Ungültiger Bildpfad: ${sourceId}`);
  assert(note === undefined || typeof note === 'string', `Ungültiger Quellenhinweis: ${sourceId}`);
}

/** Berechnet die dauerhafte Kennung unabhängig von der Position im Katalog. */
function buildCandidate(entry, pack, edition, originals) {
  const { sourceId, sourcePage } = entry;
  const input = entry.question;
  const { type, prompt, category, options, answers, correct, requiresVisual, images,
    mappingKeys, mappingChoices, mappingLabels, mappingTargets, note } = input;
  validateInput(entry, sourceId, originals);
  const content = {
    type, prompt, options, answers, correct, requiresVisual, images,
    mappingKeys, mappingChoices, mappingLabels, mappingTargets
  };
  const key = signature(content);
  const uid = `regional-q-${createHash('sha256').update(key).digest('hex').slice(0, 24)}`;
  const candidate = {
    id: numericId(uid), uid, source: edition.title, sourceKey: `regional-${pack.id}`, sourceId, sourcePage,
    type, prompt, category, options, answers, correct, requiresVisual, images,
    mappingKeys, mappingChoices, mappingLabels, mappingTargets, note
  };
  // Auch Kandidaten, die auf eine vorhandene Frage verweisen sollen, müssen strukturell vollständig sein.
  checkQuestions([candidate], {}, root);
  return { candidate, key };
}

/** Verwendet bei identischem Inhalt die vorhandene ID und aktualisiert beide Indizes gemeinsam. */
function registerCandidate(entry, pack, edition, state) {
  const { originals, bySignature, byUid, ids, result } = state;
  const { candidate, key } = buildCandidate(entry, pack, edition, originals);
  let question = bySignature.get(key);
  if (!question) {
    question = candidate;
    assert(!ids.has(question.id), `Kollidierende Fragen-ID: ${question.uid}`);
    ids.add(question.id);
    result.questions.push(question);
    byUid.set(question.uid, question);
    bySignature.set(key, question);
  }
  return question;
}

/** Prüft doppelte Quellnummern und doppelte Fragen getrennt je Katalog. */
function compileEntries(pack, edition, state) {
  const numbers = new Set();
  const localIds = new Set();
  const { byUid } = state;
  return pack.entries.map(
    /** Verknüpft eine Quellposition mit genau einer geprüften Frage. */
    entry => {
      const { sourceId, sourcePage } = entry;
      assert(validSourceId(sourceId) && !numbers.has(sourceId), `Ungültige oder doppelte Originalnummer: ${pack.id}/${sourceId}`);
      assert(sourcePage === undefined || (Number.isInteger(sourcePage) && sourcePage > 0), `Ungültige PDF-Seite: ${sourceId}`);
      assert(Boolean(entry.ref) !== Boolean(entry.question), `Genau eine Referenz oder Frage nötig: ${sourceId}`);
      numbers.add(sourceId);

      let question = byUid.get(entry.ref);
      if (entry.ref) {
        assert(question, `Unbekannte Fragenreferenz: ${entry.ref}`);
      } else {
        question = registerCandidate(entry, pack, edition, state);
      }
      assert(!localIds.has(question.id), `Dieselbe Frage steht zweimal in einem Katalog: ${pack.id}/${sourceId}`);
      localIds.add(question.id);
      return { id: question.id, sourceId, sourcePage };
    });
}

/**
 * Prüft einen vollständig erfassten Satz Kataloge und teilt identische Fragen über Referenzen.
 * @param {object[]} packs Autorisierte Kataloge; Originalnummern und Reihenfolge stammen aus der Vorlage.
 * @param {object} base Kanonische Trainerdaten und zugelassene regionale Kataloge.
 * @returns {object} Serialisierbare Ergänzung ohne Duplikate im Fragenbestand.
 */
export function compileCatalogues(packs, base = readCatalogueBase()) {
  assert(Array.isArray(packs) && packs.length, 'Mindestens einen vollständigen Katalog übergeben.');
  const editions = base.LHUNDG_REGIONAL_EDITIONS;
  const originals = base.LHUNDG_QUESTIONS;
  const byUid = new Map(originals.map(question => [question.uid, question]));
  const bySignature = new Map();
  const ids = new Set(originals.map(question => question.id));
  const result = { questions: [], catalogues: {} };

  // Der bestehende Fragenbestand und seine Speicherschlüssel bleiben unberührt.
  for (const question of originals) {
    const key = signature(question);
    if (!bySignature.has(key)) bySignature.set(key, question);
  }

  const state = { originals, bySignature, byUid, ids, result };
  for (const pack of packs) {
    const edition = checkPack(pack, editions, result);
    result.catalogues[pack.id] = compileEntries(pack, edition, state);
  }
  result.allQuestionIds = extendAllPool(base, result);
  return result;
}

/**
 * Ergänzt die bisherige Reihenfolge um regional belegte Fragen mit neuer Signatur.
 * @param {object} base Bestehender Fragenbestand mit dem bisherigen Gesamtpool.
 * @param {object} regional Zusammengeführte regionale Fragen und Katalogreferenzen.
 * @returns {number[]} Stabile Fragen-IDs für den erweiterten Gesamtpool.
 */
function extendAllPool(base, regional) {
  const originalPool = base.LHUNDG_DATA?.allPool ?? [];
  const byId = new Map([...base.LHUNDG_QUESTIONS, ...regional.questions].map(question => [question.id, question]));
  const known = new Set(originalPool.map(signature));
  const allQuestionIds = originalPool.map(question => question.id);
  const learningCatalogues = Object.entries(regional.catalogues)
    .filter(([slug]) => !base.LHUNDG_REGIONAL_EDITIONS[slug].exam)
    .flatMap(([, entries]) => entries);
  for (const { id } of learningCatalogues) {
    const key = signature(byId.get(id));
    if (known.has(key)) continue;
    known.add(key);
    allQuestionIds.push(id);
  }

  return allQuestionIds;
}

/** @param {string[]} files Eingabedateien, optional mit --check-only. @returns {void} Kein Rückgabewert. */
function start(files) {
  const check = files.includes('--check-only');
  const inputs = files.filter(value => value !== '--check-only');
  assert(inputs.length, 'Aufruf: node scripts/import-regional-catalogues.mjs <katalog.json> […] [--check-only]');
  const packs = inputs.flatMap(name => JSON.parse(readFileSync(resolve(name), 'utf8')));
  const result = compileCatalogues(packs);
  if (!check) {
    /* Eigenständige Lernfragen sind kein Importbestand und bleiben beim Neuaufbau erhalten. */
    const existing = { window: {} };
    if (existsSync(target)) {
      vm.runInNewContext(readFileSync(target, 'utf8'), existing);
      if (existing.window.LHUNDG_REGIONAL_PACKS?.ownQuestions) {
        result.ownQuestions = existing.window.LHUNDG_REGIONAL_PACKS.ownQuestions;
        checkQuestions([...readCatalogueBase().LHUNDG_QUESTIONS, ...result.questions, ...result.ownQuestions], {}, root);
      }
    }
    const source = resolve(root, 'docs/catalogues/regional-packs.json');
    writeFileSync(source, JSON.stringify(result, null, 2) + '\n');
    const temp = `${target}.${process.pid}.tmp`;
    writeFileSync(temp, regionalModule(result).replace(/\n/gu, '\r\n'), { flag: 'wx' });
    renameSync(temp, target);
  }
  const total = Object.values(result.catalogues).reduce((sum, entries) => sum + entries.length, 0);
  console.log(`${Object.keys(result.catalogues).length} Kataloge, ${total} Referenzen, ${result.questions.length} eigenständige neue Fragen${check ? ' (Vorprüfung)' : ''}.`);
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try {
    start(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
