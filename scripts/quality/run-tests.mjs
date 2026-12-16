/* scripts/quality/run-tests.mjs */

/**
 * @file Separater Prüfeinstieg für die vollständige lokale Testsuite.
 * @description Prüft den aktuellen Projektstand und führt alle vorhandenen Regressionstests aus,
 * ohne Dateien zu veröffentlichen oder die CSP zu schreiben.
 * @author Benjamin Bennewitz [B²]
 */
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { projectRoot } from '../config.mjs';

const args = process.argv.slice(2);
const verbose = args.includes('--verbose');

/**
 * Startet einen lokalen Node-Prüfprozess und gibt Fehler unverändert weiter.
 *
 * @param {string[]} command Argumente des Prozesses.
 * @returns {void} Kein Rückgabewert.
 */
function run(command) {
  const result = spawnSync(process.execPath, command, { cwd: projectRoot, stdio: 'inherit' });

  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Prüfschritt fehlgeschlagen (Exitcode ${result.status ?? result.signal}).`);
}

/**
 * Führt die schreibfreie Vorprüfung sowie alle Tests im Qualitätsverzeichnis aus.
 *
 * @returns {void} Kein Rückgabewert.
 */
function main() {
  if (args.some(arg => arg !== '--verbose')) {
    throw new Error('Aufruf: node scripts/quality/run-tests.mjs [--verbose]');
  }

  const tests = readdirSync(resolve(projectRoot, 'scripts/quality'), { withFileTypes: true })
    .filter(entry => entry.isFile() && /\.test\.(?:cjs|mjs)$/.test(entry.name))
    .map(entry => `scripts/quality/${entry.name}`)
    .sort();

  if (!tests.length) throw new Error('Keine Testdateien vorhanden.');

  run(['scripts/prepare-deployment.mjs', '--check-only', ...args]);
  console.log(`[LHUNDG] Regressionstests (${tests.length} Dateien) ...`);
  run(['--test', `--test-reporter=${verbose ? 'spec' : 'dot'}`, ...tests]);
  console.log('[LHUNDG] Alle Tests erfolgreich.');
}

try {
  main();
} catch (error) {
  console.error(`[LHUNDG][FEHLER] ${error.message}`);
  process.exitCode = 1;
}
