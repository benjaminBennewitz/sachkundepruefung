/* scripts/quality/conventions.test.mjs */

/** @file Prüft Quelltextgrenzen und die Navigation innerhalb der Stylesheets. */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { dataModule, explanationsModule, regionalModule } from '../build-catalogues.mjs';
import { projectRoot } from '../config.mjs';

/** Liefert auch verschachtelte Projektdateien unabhängig vom aktuellen Arbeitsverzeichnis. */
function* sources(directory, extension) {
  const root = resolve(projectRoot, directory);
  for (const name of readdirSync(root, { recursive: true })) {
    if (!extension.test(name)) continue;
    const source = readFileSync(resolve(root, name), 'utf8').replace(/\r\n/g, '\n');
    yield [name, source];
  }
}

test('Skripte bleiben einschließlich Dokumentation bei höchstens 450 Zeilen', () => {
  for (const [name, text] of sources('scripts', /\.[cm]?[jt]s$/)) {
    const count = text.replace(/\n$/, '').split('\n').length;
    assert.ok(count <= 450, name + ' umfasst ' + count + ' Zeilen');
  }
});

test('Entwicklerkopf, Inhaltsverzeichnis und Abschnittstitel stimmen überein', () => {
  for (const [name, text] of sources('styles', /\.s?css$/)) {
    const header = text.split('*/', 1)[0];
    assert.ok(header.includes(name) && header.includes('AUTHOR: Benjamin Bennewitz'), name);
    const start = text.indexOf('INHALTSVERZEICHNIS');
    assert.ok(start > 0, name);
    const end = text.indexOf('*/', start);
    const entry = /^   \d{2}   .+$/gm;
    const expected = text.slice(start, end).match(entry);
    assert.ok(expected?.length, name);
    assert.deepEqual(text.slice(end).match(entry), expected, name);
  }
});

test('Laufzeitmodule stimmen mit ihren redaktionellen JSON-Quellen überein', () => {
  const formats = { data: dataModule, explanations: explanationsModule, 'regional-packs': regionalModule };
  for (const [name, format] of Object.entries(formats)) {
    const source = resolve(projectRoot, 'docs/catalogues/' + name + '.json');
    const target = resolve(projectRoot, 'scripts/learning/' + name + '.js');
    const data = JSON.parse(readFileSync(source, 'utf8'));
    const actual = readFileSync(target, 'utf8').replace(/\r\n/g, '\n');
    assert.ok(actual === format(data), name + ' mit node scripts/build-catalogues.mjs erneuern');
  }
});
