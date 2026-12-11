/* scripts/quality/include.test.cjs */

/**
 * @file Regressionstests der Browser-Includes.
 * @description Prüft paralleles Laden, Navigation, Originalcontrols und den Fehlerpfad.
 * @author Benjamin Bennewitz [B²]
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { runInNewContext } = require('node:vm');

const script = readFileSync(resolve(__dirname, '../ui/include.js'), 'utf8');

/**
 * Führt den Browsercode mit kontrollierbaren Antworten und den benötigten DOM-Schnittstellen aus.
 * @param {string} pathname Aufgerufene Seite einschließlich optionaler Query und Fragment.
 * @returns {object} Eingefügte Fragmente, Netzantworten und Bereitschaftssignal.
 */
function fixture(pathname) {
  const attributes = {};
  const localControl = { id: 'importTrigger' };
  const trainer = pathname.startsWith('/nrw/lernen.html');
  const reset = trainer ? { id: 'reset' } : { href: 'lernen.html?action=reset' };
  const oldLink = { href: 'lernen.html?action=import' };
  const link = href => ({
    getAttribute: () => href,
    setAttribute: (name, value) => { attributes[href] = [name, value]; }
  });
  const canonicalLinks = ['import', 'export', 'reset'].map(action => ({
    href: `lernen.html?action=${action}`
  }));
  const controls = {
    children: [...canonicalLinks],
    replaceChildren(...children) { this.children = children; }
  };
  const display = { name: 'display' };
  const support = { name: 'support' };
  const actions = {
    children: [oldLink],
    classList: { add() {} },
    replaceChildren(...children) { this.children = children; }
  };
  const slots = ['header', 'footer'].map(name => ({
    tagName: name.toUpperCase(),
    dataset: { layoutSrc: `templates/site-${name}.html` },
    contains: () => false,
    querySelector: () => trainer ? { children: [localControl, reset] } : null,
    replaceChildren(...nodes) { this.content = nodes; },
    removeAttribute() { delete this.dataset.layoutSrc; }
  }));
  const fragments = ['header', 'footer'].map(name => ({
    matches: selector => selector === `${name}.site-${name}`,
    querySelector: () => actions,
    append() {},
    querySelectorAll: () => ['./', 'lernen.html#trainer', 'grundlagen.html', 'gut-zu-wissen.html',
      'hundewissen.html', 'quellen.html'].map(link),
    childNodes: [name]
  }));
  const requests = new Map();
  const errors = [];
  const window = {};
  const document = {
    querySelectorAll: () => slots,
    createElement: tag => tag === 'template' ? {
      content: {},
      set innerHTML(value) {
        if (typeof value === 'string') {
          this.content.children = [support, display, controls];
        } else {
          this.content.firstElementChild = fragments[value];
        }
      }
    } : {
      children: [],
      append(node) { this.children.push(node); }
    }
  };
  runInNewContext(script, {
    window, document, location: { href: 'https://example.test' + pathname },
    URL, AbortSignal, console: { error: message => errors.push(message) },
    fetch: path => new Promise(resolve => requests.set(path, resolve))
  });
  return { window, requests, slots, controls, attributes, oldLink, localControl, errors, actions, reset, canonicalLinks };
}

test('Beide Fragmente starten parallel; der Lerntrainer behält seine Originalcontrols', async () => {
  const layout = fixture('/nrw/lernen.html?mode=mg#trainer');
  const { requests, window, slots, attributes, controls, oldLink, localControl, actions, reset } = layout;
  assert.deepEqual([...requests.keys()], ['templates/site-header.html', 'templates/site-footer.html']);
  requests.get('templates/site-footer.html')({ ok: true, text: async () => 1 });
  requests.get('templates/site-header.html')({ ok: true, text: async () => 0 });
  await window.LHUNDG_LAYOUT_READY;
  assert.deepEqual(slots.map(slot => slot.content[0]), ['header', 'footer']);
  assert.deepEqual(attributes, { 'lernen.html#trainer': ['aria-current', 'page'] });
  assert.deepEqual(controls.children, [localControl, reset]);
  assert.equal(actions.children[0].children[0].name, 'support');
  assert.equal(actions.children[1], controls);
  assert.equal(actions.children[2].name, 'display');
  assert(!actions.children.includes(oldLink));
});

test('Ein fehlendes Fragment lässt seine Ersatzlinks stehen und blockiert die Bereitschaft nicht', async () => {
  const { requests, window, slots, errors, attributes, actions, canonicalLinks, controls } = fixture('/nrw/index.html');
  requests.get('templates/site-header.html')({ ok: true, text: async () => 0 });
  requests.get('templates/site-footer.html')({ ok: false, status: 404 });
  await window.LHUNDG_LAYOUT_READY;
  assert.deepEqual(attributes, { './': ['aria-current', 'page'] });
  assert.equal(actions.children[1], controls);
  assert.deepEqual(controls.children, canonicalLinks);
  assert.match(controls.children[2].href, /action=reset/);
  assert.equal(slots[1].content, undefined);
  assert.equal(slots[1].dataset.layoutFailed, '');
  assert.match(errors[0], /site-footer\.html/);
});


test('Die Hauptnavigation markiert auf allen Routen ausschließlich den passenden Link', async () => {
  const cases = [
    ['/nrw/', './'],
    ['/nrw/index.html', './'],
    ['/nrw/lernen.html?mode=mg#trainer', 'lernen.html#trainer'],
    ['/nrw/grundlagen.html', 'grundlagen.html'],
    ['/nrw/gut-zu-wissen.html', 'gut-zu-wissen.html'],
    ['/nrw/hundewissen.html', 'hundewissen.html'],
    ['/nrw/quellen.html', 'quellen.html'],
    ['/nrw/impressum.html', null],
    ['/nrw/datenschutz.html', null]
  ];
  for (const [path, expectedHref] of cases) {
    const { requests, window, attributes, errors } = fixture(path);
    requests.get('templates/site-header.html')({ ok: true, text: async () => 0 });
    requests.get('templates/site-footer.html')({ ok: true, text: async () => 1 });
    await window.LHUNDG_LAYOUT_READY;
    assert.deepEqual(attributes, expectedHref ? { [expectedHref]: ['aria-current', 'page'] } : {}, path);
    assert.deepEqual(errors, [], path);
  }
});
