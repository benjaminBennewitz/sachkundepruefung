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
  const prefix = pathname.startsWith('/nrw/hundeatlas/') ? '../' : '';
  const reset = trainer ? { id: 'reset' } : { href: 'lernen.html?action=reset' };
  const oldLink = { href: 'lernen.html?action=import' };
  /** Erzeugt ein kontrolliertes Navigationsziel. */
  const link = href => ({
    href,
    /** Liest den Attributwert aus dem Testknoten. */
    getAttribute(name) { return name === 'href' ? this.href : null; },
    /** Bildet das Setzen eines DOM-Attributs im Test ab. */
    setAttribute(name, value) {
      if (name === 'href') this.href = value;
      else attributes[this.href] = [name, value];
    }
  });
  const canonicalLinks = ['import', 'export', 'reset'].map(action => link(`lernen.html?action=${action}`));
  const controls = {
    children: [...canonicalLinks],
    /** Simuliert den vollständigen Austausch des Knoteninhalts. */
    replaceChildren(...children) { this.children = children; }
  };
  const display = { name: 'display' };
  const support = { name: 'support' };
  const actions = {
    children: [oldLink],
    classList: { /** Simuliert das Hinzufügen zum aktuellen Bestand. */ add() {} },
    /** Simuliert den vollständigen Austausch des Knoteninhalts. */
    replaceChildren(...children) { this.children = children; }
  };
  const slots = ['header', 'footer'].map(name => ({
    tagName: name.toUpperCase(),
    dataset: { layoutSrc: `${prefix}templates/site-${name}.html` },
    /** Prüft die Zugehörigkeit im vereinfachten Testmodell. */
    contains: () => false,
    /** Löst den im Test benötigten Selektor ohne Browser auf. */
    querySelector: () => trainer ? { children: [localControl, reset] } : null,
    /** Simuliert den vollständigen Austausch des Knoteninhalts. */
    replaceChildren(...nodes) { this.content = nodes; },
    /** Entfernt ein Attribut aus dem Testmodell. */
    removeAttribute() { delete this.dataset.layoutSrc; }
  }));
  const nav = ['./', 'lernen.html#trainer', 'grundlagen.html', 'gut-zu-wissen.html',
    'hundewissen.html', 'hundeatlas.html', 'quellen.html'].map(link);
  const footerLinks = ['./#geschichte', 'impressum.html', 'mailto:test@example.test', 'https://example.test/'].map(link);
  const fragments = ['header', 'footer'].map(name => ({
    /** Wertet die im Szenario benötigten Selektoren aus. */
    matches: selector => selector === `${name}.site-${name}`,
    /** Löst den im Test benötigten Selektor ohne Browser auf. */
    querySelector: () => actions,
    /** Bildet das Anhängen an den Testknoten ab. */
    append() {},
    /** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */
    querySelectorAll: selector => name === 'footer' ? footerLinks :
      selector === '[href], [src]' ? [...nav, ...controls.children] : nav,
    childNodes: [name]
  }));
  const requests = new Map();
  const errors = [];
  const window = {};
  const document = {
    documentElement: { dataset: { siteRoot: prefix } },
    /** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */
    querySelectorAll: () => slots,
    /** Ersetzt die native Elementerzeugung durch einen Testknoten. */
    createElement: tag => tag === 'template' ? {
      content: {},
      /** Ersetzt den HTML-Zugriff des Browsers im Test. */
      set innerHTML(value) {
        if (typeof value === 'string') {
          this.content.children = [support, display, controls];
        } else {
          this.content.firstElementChild = fragments[value];
        }
      }
    } : {
      children: [],
      /** Bildet das Anhängen an den Testknoten ab. */
      append(node) { this.children.push(node); }
    }
  };
  runInNewContext(script, {
    window, document, location: { href: 'https://example.test' + pathname },
    URL, AbortSignal, console: { /** Fängt die erwartete Fehlerausgabe des Testfalls ab. */ error: message => errors.push(message) },
    /** Liefert die vorgegebene Antwort ohne Netzwerkzugriff. */
    fetch: path => new Promise(/** Steuert den Abschluss des asynchronen Testschritts. */ resolve => requests.set(path, resolve))
  });
  return { window, requests, slots, controls, attributes, oldLink, localControl, errors, actions, reset, canonicalLinks, nav, footerLinks };
}

test('Beide Fragmente starten parallel; der Lerntrainer behält seine Originalcontrols', async () => {
  const layout = fixture('/nrw/lernen.html?mode=mg#trainer');
  const { requests, window, slots, attributes, controls, oldLink, localControl, actions, reset } = layout;
  assert.deepEqual([...requests.keys()], ['templates/site-header.html', 'templates/site-footer.html']);
  requests.get('templates/site-footer.html')({ ok: true,
    /** Extrahiert den für den Vergleich relevanten Text. */
    text: async () => 1 });
  requests.get('templates/site-header.html')({ ok: true,
    /** Extrahiert den für den Vergleich relevanten Text. */
    text: async () => 0 });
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
  requests.get('templates/site-header.html')({ ok: true,
    /** Extrahiert den für den Vergleich relevanten Text. */
    text: async () => 0 });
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
    requests.get('templates/site-header.html')({ ok: true,
      /** Extrahiert den für den Vergleich relevanten Text. */
      text: async () => 0 });
    requests.get('templates/site-footer.html')({ ok: true,
      /** Extrahiert den für den Vergleich relevanten Text. */
      text: async () => 1 });
    await window.LHUNDG_LAYOUT_READY;
    assert.deepEqual(attributes, expectedHref ? { [expectedHref]: ['aria-current', 'page'] } : {}, path);
    assert.deepEqual(errors, [], path);
  }
});


test('Verschachteltes Atlasprofil lädt beide Vorlagen, korrigiert lokale Links und markiert den Atlas', async () => {
  const { requests, window, attributes, nav, footerLinks, canonicalLinks, errors } = fixture('/nrw/hundeatlas/rottweiler.html');
  assert.deepEqual([...requests.keys()], ['../templates/site-header.html', '../templates/site-footer.html']);
  requests.get('../templates/site-header.html')({ ok: true,
    /** Extrahiert den für den Vergleich relevanten Text. */
    text: async () => 0 });
  requests.get('../templates/site-footer.html')({ ok: true,
    /** Extrahiert den für den Vergleich relevanten Text. */
    text: async () => 1 });
  await window.LHUNDG_LAYOUT_READY;
  assert.deepEqual(errors, []);
  assert.deepEqual(attributes, { '../hundeatlas.html': ['aria-current', 'location'] });
  assert(nav.every(item => item.href.startsWith('../')));
  assert(canonicalLinks.every(item => item.href.startsWith('../lernen.html?action=')));
  assert.deepEqual(footerLinks.map(item => item.href), ['.././#geschichte', '../impressum.html', 'mailto:test@example.test', 'https://example.test/']);
});
