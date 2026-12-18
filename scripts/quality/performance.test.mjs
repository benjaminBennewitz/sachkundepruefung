/* scripts/quality/performance.test.mjs */

/**
 * @file Regressionstests für die Ressourcen und den verzögerten Release-Einstieg.
 * @description Sichert die Ladegrenzen, die Startseitenfreigabe und den manuellen Zugang.
 * @author Benjamin Bennewitz [B²]
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';
import { projectRoot, listPublicPages } from '../config.mjs';

const read = path => readFileSync(resolve(projectRoot, path), 'utf8');
const size = path => statSync(resolve(projectRoot, path)).size;

test('Nur die Startseite kann Neuigkeiten automatisch einplanen', () => {
  for (const page of listPublicPages()) {
    assert.equal(read(page).includes('data-auto-updates'), page === 'index.html', page);
  }
  assert.match(read('scripts/ui/common.js'), /automatic: document\.body\?\.hasAttribute\('data-auto-updates'\) === true/);
  assert.match(read('scripts/ui/common.js'), /delay: 3000/);
});

/** Bildet die vom Release-Modul benötigten Browserfunktionen gezielt nach. */
function fixture() {
  const values = new Map();
  const events = new Map();
  const opened = [];
  let timer;
  let active;
  const trigger = { addEventListener(name, callback) { this[name] = callback; } };
  const doc = { readyState: 'loading', hidden: false, querySelectorAll: () => [trigger],
    querySelector: () => active ? {} : null };
  const win = {
    LHUNDG_UI_PARTS: { node: () => ({ append() {}, setAttribute() {} }) },
    localStorage: { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) },
    location: { hash: '' },
    addEventListener: (name, callback) => events.set(name, callback),
    setTimeout: (callback, delay) => { assert.equal(delay, 3000); timer = callback; }
  };
  vm.runInNewContext(read('scripts/ui/release.js'), { window: win, document: doc, AbortController });
  const modal = { async open(options) { opened.push(options); } };
  return {
    bind: automatic => win.LHUNDG_UI_PARTS.bindRelease(modal, { automatic, delay: 3000 }),
    load: () => events.get('load')?.(),
    fire: () => timer?.(),
    interaction: () => events.get('pointerdown')?.(),
    activeDialog: () => { active = true; },
    trigger, opened, values
  };
}

test('Automatische Anzeige wartet auf das Ladeereignis und drei Sekunden', async () => {
  const f = fixture();
  await f.bind(true);
  f.fire();
  assert.equal(f.opened.length, 0);
  f.load();
  assert.equal(f.opened.length, 0);
  f.fire();
  assert.equal(f.opened.length, 1);
});

test('Bedienung oder ein offener Dialog unterdrücken den verspäteten Einstieg', async () => {
  for (const skip of ['interaction', 'activeDialog']) {
    const f = fixture();
    await f.bind(true);
    f.load();
    f[skip]();
    f.fire();
    assert.equal(f.opened.length, 0);
    assert.equal(f.values.size, 0);
  }
});

test('Manuelle Neuigkeiten bleiben verfügbar und verhindern die doppelte Anzeige', async () => {
  const f = fixture();
  await f.bind(true);
  f.load();
  await f.trigger.click({ preventDefault() {} });
  f.fire();
  assert.equal(f.opened.length, 1);
  const manual = fixture();
  await manual.bind(false);
  manual.load();
  manual.fire();
  assert.equal(manual.opened.length, 0);
  await manual.trigger.click({ preventDefault() {} });
  assert.equal(manual.opened.length, 1);
});

test('Regionale Daten werden erst durch den bestehenden Fragenloader nachgeladen', () => {
  const home = read('index.html');
  assert.doesNotMatch(home, /<script[^>]+src="scripts\/learning\/regional-packs\.js/);
  assert.match(home, /data-regional-script="scripts\/learning\/regional-packs\.js\?v=\d+"/);
  assert.match(read('scripts/ui/learning-overview.js'), /loadScript\(root\.dataset\.regionalScript\)/);
  assert.doesNotMatch(read('quellen.html'), /<script[^>]+src="scripts\/learning\/regional-packs\.js/);
  assert.match(read('lernen.html'), /<script[^>]+src="scripts\/learning\/regional-packs\.js/);
  const count = JSON.parse(read('docs/catalogues/regional-packs.json')).learningQuestionIds.length;
  assert.match(home, new RegExp('data-catalogue-mode="all" data-question-count="' + count + '"'));
});

test('Companion und lateinische Webfonts bleiben kleiner als ihre Originaldateien', () => {
  assert(size('assets/public/profilhunde.webp') < 100_000);
  assert.match(read('styles/studio.css'), /profilhunde\.webp/);
  for (const name of ['inter-variable','inter-italic-variable','fraunces-variable','fraunces-italic-variable']) {
    assert(size('assets/fonts/' + name + '-latin.woff2') < size('assets/fonts/' + name + '.woff2'));
    assert(read('styles/tokens.css').includes(name + '-latin.woff2'));
  }
  const cards = [...read('hundeatlas.html').matchAll(/class="atlas-card-image"><img src="([^"]+)"/g)];
  assert.equal(cards.length, 35);
  assert(cards.every(([, src]) => src.endsWith('-small.webp')));
});
