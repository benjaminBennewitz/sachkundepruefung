/* scripts/quality/atlas-comparison.test.mjs */

/**
 * @file Prüft die dynamische Anzahl der Vergleichsspalten.
 * @description Sichert Rassenwahl, Reihenfolge, Entfernen und kompakten Auswahlzugang.
 * @author Benjamin Bennewitz [B²]
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';
import { projectRoot } from '../config.mjs';

const read = path => readFileSync(resolve(projectRoot, path), 'utf8');

/** Stellt die vom Vergleich verwendeten DOM-Operationen ohne Browser bereit. */
class Element {
  constructor(tag = '') {
    this.tag = tag;
    this.children = [];
    this.attributes = {};
    this.dataset = {};
    this.textContent = '';
    this.value = '';
    this.className = '';
  }
  append(child) { this.children.push(child); }
  replaceChildren() { this.children = []; }
  setAttribute(name, value) { this.attributes[name] = value; }
  addEventListener(name, callback) { this['on' + name] = callback; }
  focus() {}
  showModal() { this.open = true; }
  close() { this.open = false; }
  /** Liefert Elemente anhand eines CSS-Klassennamens innerhalb des Teilbaums. */
  byClass(name) {
    return this.children.flatMap(child => [
      ...(child.className.split(' ').includes(name) ? [child] : []),
      ...child.byClass(name)
    ]);
  }
}

/** Lädt produktive Skalendaten und den unveränderten Ereigniseinstieg. */
function fixture() {
  const values = new Map();
  const body = new Element('body');
  const root = new Element('html');
  const button = new Element('button');
  button.dataset.compare = 'beagle';
  const scope = {
    window: {},
    document: {
      body, documentElement: root,
      createElement: tag => new Element(tag),
      querySelector: () => null,
      querySelectorAll: () => [button]
    },
    sessionStorage: {
      getItem: key => values.get(key),
      setItem: (key, value) => values.set(key, value)
    },
    matchMedia: () => ({ matches: false })
  };
  vm.runInNewContext(read('scripts/atlas/scales.js'), scope);
  vm.runInNewContext(read('scripts/atlas/compare.js'), scope);
  button.onclick();
  return { dialog: body.children[0], values };
}

/** Stellt sicher, dass jede Merkmalzeile ausschließlich echte Rassen enthält. */
function assertColumns(dialog, count) {
  const slots = dialog.byClass('compare-slots')[0];
  assert.equal(slots.children.length, count);
  assert(slots.children.every(child => child.className === 'compare-slot'));
  const rows = dialog.byClass('compare-row');
  assert.equal(rows.length, 6);
  for (const row of rows) {
    const columns = row.byClass('compare-columns')[0];
    assert.equal(columns.children.length, count);
    assert(columns.children.every(child => child.className === 'compare-cell'));
  }
  assert.equal(dialog.byClass('compare-add').length, count < 3 ? 1 : 0);
  assert.equal(slots.byClass('compare-add').length, 0);
}

/** Wählt eine weitere Rasse über die echte Auswahlliste im Dialog aus. */
function addBreed(dialog, name) {
  dialog.byClass('compare-add')[0].onclick();
  const option = dialog.byClass('compare-list')[0].children.find(
    button => button.children.some(child => child.textContent === name)
  );
  assert(option, name);
  option.onclick();
}

test('Vergleich wächst von einer auf drei gleich zählende Rassenspalten und wieder zurück', () => {
  const { dialog, values } = fixture();
  assertColumns(dialog, 1);
  addBreed(dialog, 'Chihuahua');
  assertColumns(dialog, 2);
  assert.equal(dialog.byClass('compare-promote').length, 1);
  addBreed(dialog, 'Rottweiler');
  assertColumns(dialog, 3);
  assert.equal(dialog.byClass('compare-promote').length, 2);
  dialog.byClass('compare-promote')[1].onclick();
  assert.equal(dialog.byClass('compare-change')[0].children[1].textContent, 'Rottweiler');
  dialog.byClass('compare-remove')[2].onclick();
  assertColumns(dialog, 2);
  assert.deepEqual(JSON.parse(values.get('lhundg-atlas-comparison')), ['rottweiler', 'chihuahua']);
  dialog.byClass('compare-remove')[1].onclick();
  assertColumns(dialog, 1);
});

test('Raster verteilt die vorhandene Breite ohne reservierte Leerspalten', () => {
  const css = read('styles/atlas-studio.css');
  const grid = css.match(/\.compare-columns\s*\{([^}]+)\}/)[1];
  assert.match(grid, /grid-auto-flow:\s*column/);
  assert.match(grid, /grid-auto-columns:\s*minmax\(0,\s*1fr\)/);
  assert.doesNotMatch(grid, /grid-template-columns/);
  assert.doesNotMatch(css, /compare-add:nth-child/);
});
