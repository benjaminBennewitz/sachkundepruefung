/* scripts/quality/regional-exams-setup.cjs */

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
    /** Löst IDs gegen die Testelemente auf. */
    getElementById: name => ({
      testSelect: { /** Bildet das Anhängen an den Testknoten ab. */ append: option => examOptions.push(option.value) }
    })[name] ?? null,
    /** Ersetzt die native Elementerzeugung durch einen Testknoten. */
    createElement: () => ({})
  };
  vm.runInContext(readFileSync(resolve(__dirname, '../learning/regional-catalogues.js'), 'utf8'), env.context);
  return { ...env, examOptions };
}

/** @returns {number[]} Geordnete Frage-IDs für die Wiederherstellung. */
function ids(questions) {
  return Array.from(questions, question => question.id);
}

module.exports = { assert, readFileSync, resolve, vm, test, fixtures, newProfiles, setup, ids };
