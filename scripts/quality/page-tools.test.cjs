/* scripts/quality/page-tools.test.cjs */

/**
 * @file Regressionen für FAQ-Gruppen, Ortsinformationen und die Scrollaktion.
 * @description Prüft Bedienverhalten ohne Änderungen an Produktivdaten oder Browserpräferenzen.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');

/** Führt das bestehende UI-Modul im angegebenen isolierten Kontext aus. */
function load(name, scope) {
  vm.runInNewContext(readFileSync(resolve(__dirname, '../ui/' + name + '.js'), 'utf8'), scope);
}

/** Minimales natives Detail mit Summary und auslösbaren Ereignissen. */
function detail(group) {
  const summary = { handlers: {}, addEventListener(name, handler) { this.handlers[name] = handler; },
    setAttribute() {}, textContent: 'Stadt und Herkunft' };
  return { summary, open: false, handlers: {},
    getAttribute: name => name === 'name' ? group : null,
    removeAttribute() {}, querySelector: () => summary,
    addEventListener(name, handler) { this.handlers[name] = handler; },
    getBoundingClientRect() { return { height: this.open ? 160 : 40 }; },
    classList: { add() {}, remove() {} } };
}

/** Nativer Summary-Klick mit unverändertem Linkverhalten. */
function click() {
  return { defaultPrevented: false, button: 0, target: { closest: () => null }, preventDefault() {} };
}

test('FAQ öffnet stets nur einen Eintrag derselben Gruppe; andere Details bleiben unabhängig', () => {
  const entries = [detail('faq'), detail('faq'), detail(null)];
  const window = {};
  load('shared', { window, document: { querySelectorAll: () => entries }, matchMedia: () => ({ matches: true }) });
  window.LHUNDG_UI_PARTS.bindDetails();
  entries[0].summary.handlers.click(click());
  assert.equal(entries[0].open, true);
  entries[2].summary.handlers.click(click());
  entries[1].summary.handlers.click(click());
  assert.equal(entries[0].open, false);
  assert.equal(entries[1].open, true);
  assert.equal(entries[2].open, true);
});

/** Richtet eine Seite mit einem Ortsprofil und der gemeinsamen Scrollaktion ein. */
function page({ learning = false } = {}) {
  const city = detail(null);
  const content = {};
  city.querySelector = selector => selector === '.city-content' ? content : city.summary;
  city.append = node => { city.restored = node; };
  const listeners = {};
  const controls = [];
  const placements = [];
  const calls = [];
  const ui = { node: (tag, text) => ({ textContent: text, handlers: {}, setAttribute() {}, classList: { toggle() {} },
    addEventListener(name, handler) { this.handlers[name] = handler; } }) };
  const window = { LHUNDG_UI_PARTS: ui, scrollY: 0,
    addEventListener(name, handler) { listeners[name] = handler; },
    scrollTo(options) { calls.push(options); } };
  const document = { querySelectorAll: () => [city],
    getElementById: id => learning && id === 'learningScrollTop' ?
      { append(node) { controls.push(node); placements.push('learning'); } } : null,
    body: { append(node) { controls.push(node); placements.push('body'); } },
    querySelector: () => ({ focus() { calls.push('focus'); } }) };
  load('page-tools', { window, document, matchMedia: () => ({ matches: true }) });
  let close;
  let dialog;
  ui.bindPageTools({ open(options) { dialog = options; return new Promise(resolve => { close = resolve; }); } });
  return { window, city, content, controls, placements, calls, listeners, close: () => close('close'), get dialog() { return dialog; } };
}

test('Ortsinhalt öffnet im gemeinsamen Dialog und kehrt in den geschlossenen Eintrag zurück', async () => {
  const p = page();
  const pending = p.city.summary.handlers.click(click());
  assert.equal(p.city.open, false);
  assert.equal(p.dialog.content, p.content);
  assert.equal(p.dialog.closeButton, true);
  assert.equal(p.dialog.returnFocus, p.city.summary);
  p.close();
  await pending;
  assert.equal(p.city.restored, p.content);
  assert.equal(p.city.open, false);
});

test('Zum-Seitenanfang erscheint erst nach Scrollen und berücksichtigt reduzierte Bewegung', () => {
  const p = page();
  const button = p.controls[0];
  assert.equal(button.hidden, true);
  p.window.scrollY = 500;
  p.listeners.scroll();
  assert.equal(button.hidden, false);
  button.handlers.click();
  assert.equal(p.calls[0].top, 0);
  assert.equal(p.calls[0].behavior, 'instant');
  assert.equal(p.calls[1], 'focus');
});


test('Im Lernbereich liegt der Rückweg im vorgesehenen Footer-Platz statt über der Navigation', () => {
  const p = page({ learning: true });
  assert.deepEqual(p.placements, ['learning']);
  assert.equal(p.controls[0].textContent, '↑');
  p.window.scrollY = 500;
  p.listeners.scroll();
  assert.equal(p.controls[0].hidden, false);
});

/** @param {string} hash Fragment. @returns {object} Quellenkarten mit beobachtbaren Ereignissen und Scrollabschluss. */
function sourcePage(hash = '#rhein97') {
  const handlers = new Map();
  const timers = new Map();
  let nextTimer = 0;
  const cards = ['rhein97', 'koeln'].map(id => {
    const classes = new Set();
    return { id, classes, calls: [], classList: {
      add: name => classes.add(name), remove: name => classes.delete(name)
    }, scrollIntoView(options) { this.calls.push(options); } };
  });
  const window = { location: { hash }, scrollY: 0, LHUNDG_UI_PARTS: {
    node: () => ({ setAttribute() {}, addEventListener() {} })
  }, addEventListener(name, handler) {
    if (!handlers.has(name)) handlers.set(name, new Set());
    handlers.get(name).add(handler);
  }, removeEventListener(name, handler) { handlers.get(name)?.delete(handler); },
  setTimeout(handler) { timers.set(++nextTimer, handler); return nextTimer; },
  clearTimeout(id) { timers.delete(id); } };
  const document = {
    querySelectorAll: selector => selector === '.source-card[id]' ? cards : [],
    getElementById: () => null, body: { append() {} }
  };
  load('page-tools', { window, document, matchMedia: () => ({ matches: false }) });
  window.LHUNDG_UI_PARTS.bindPageTools({});
  return { window, cards,
    emit(name, event = {}) { for (const handler of [...handlers.get(name) || []]) handler(event); },
    settle() { const queued = [...timers.values()]; timers.clear(); queued.forEach(handler => handler()); }
  };
}

test('Ein Herkunftsfragment rahmt nur die passende Quelle ein und überlebt automatisches Ankerscrollen', () => {
  const p = sourcePage();
  assert.equal(p.cards[0].classes.has('source-target'), true);
  assert.equal(p.cards[1].classes.has('source-target'), false);
  assert.equal(p.cards[0].calls[0].behavior, 'smooth');
  p.emit('scroll');
  assert.equal(p.cards[0].classes.has('source-target'), true);
  p.settle();
  p.emit('scroll');
  assert.equal(p.cards[0].classes.has('source-target'), false);
});

test('Klick, Scrollabsicht und Scrolltasten entfernen den Quellenrahmen ohne Wartezeit', () => {
  for (const event of ['pointerdown', 'click', 'wheel', 'touchmove', 'keydown']) {
    const p = sourcePage();
    p.emit(event, { key: 'PageDown' });
    assert.equal(p.cards[0].classes.has('source-target'), false, event);
  }
});

test('Hashwechsel räumt den alten Rahmen auf; unbekannte und fehlerhafte Ziele bleiben ohne Markierung', () => {
  const p = sourcePage();
  p.window.location.hash = '#koeln';
  p.emit('hashchange');
  assert.equal(p.cards[0].classes.has('source-target'), false);
  assert.equal(p.cards[1].classes.has('source-target'), true);
  for (const hash of ['#unbekannt', '#%ZZ', '']) {
    p.window.location.hash = hash;
    p.emit('hashchange');
    assert.ok(p.cards.every(card => !card.classes.has('source-target')));
  }
});


/** @returns {object} Kapitel mit Fragment, Tastaturereignissen und beobachtbarer Auswahl. */
function foundationsPage(hash = '', group = 'foundations') {
  const listeners = new Map();
  const chapters = group === 'atlasProfile' ? ['eigenschaften', 'merkmale', 'groesse', 'haltung', 'gesundheit', 'recht', 'sachkunde'] :
    group === 'travel' ? ['bundeslaender', 'ausland', 'rueckreise'] :
    group === 'guide' ? ['bewertung', 'lernstand', 'tastatur'] : group === 'sources' ?
    ['katalogquellen', 'regionale-kataloge', 'gesetze', 'pruefstellenauskuenfte', 'abbildungen'] :
    ['einzug', 'lernen-verstehen', 'begegnungen', 'unterwegs', 'gesundheit'];
  const element = () => ({ attributes: {}, handlers: {},
    setAttribute(name, value) { this.attributes[name] = value; },
    addEventListener(name, handler) { this.handlers[name] = handler; },
    focus() { this.focused = true; }
  });
  const tabs = chapters.map((id, index) => ({ ...element(), hash: `#${id}`,
    getBoundingClientRect() { return { left: index * 150 - nav.scrollLeft, right: (index + 1) * 150 - nav.scrollLeft }; }
  }));
  const nestedTargets = group === 'sources' ? {
    'regional-koeln-2019': { panelIndex: 1, scrollIntoView() { this.scrolled = true; } },
    'auskunft-aachen': { panelIndex: 3, scrollIntoView() { this.scrolled = true; } }
  } : group === 'travel' ? {
    'reise-nl': { panelIndex: 1, scrollIntoView() { this.scrolled = true; } }
  } : {};
  const panels = chapters.map((id, index) => ({ ...element(), id: `chapter-${id}`,
    contains: target => target.panelIndex === index }));
  const nav = { ...element(), querySelectorAll: () => tabs, scrollWidth: tabs.length * 150, clientWidth: 320, scrollLeft: 0,
    scrollIntoView() { this.scrolled = true; },
    getBoundingClientRect: () => ({ left: 0, right: 320 }) };
  const links = chapters.map(id => ({ ...element(), hash: `#${id}` }));
  const content = { querySelectorAll: () => panels, classList: { add() {} } };
  const window = {
    location: { hash }, scrollY: 0,
    history: { pushState(_state, _title, next) { window.location.hash = next; } },
    LHUNDG_UI_PARTS: { node: element },
    addEventListener(name, handler) { listeners.set(name, handler); }
  };
  const document = {
    getElementById: id => ({ [`${group}Tabs`]: nav, [`${group}Chapters`]: content, ...nestedTargets })[id],
    querySelectorAll: selector => (group === 'guide' && selector.includes('.masthead-quicklinks')) || (group === 'atlasProfile' && selector.includes('[data-chapter-link="atlasProfile"]')) ? links : [], body: { append() {} }
  };
  load('page-tools', { window, document, matchMedia: () => ({ matches: true }) });
  window.LHUNDG_UI_PARTS.bindPageTools({});
  return { window, tabs, panels, nav, links, nestedTargets, emit: name => listeners.get(name)?.() };
}

test('Grundlagen zeigen beim direkten Kapitelaufruf genau das passende Tabpanel', () => {
  const p = foundationsPage('#gesundheit');
  assert.equal(p.nav.attributes.role, 'tablist');
  assert.deepEqual(p.panels.map(panel => panel.hidden), [true, true, true, true, false]);
  assert.equal(p.tabs[4].attributes['aria-selected'], 'true');
  assert.equal(p.tabs[4].attributes['aria-controls'], p.panels[4].id);
  assert.equal(p.tabs[4].tabIndex, 0);
  assert.ok(p.tabs.slice(0, 4).every(tab => tab.tabIndex === -1));
});

test('Kapitelwechsel per Pfeiltaste und URL-Historie aktualisieren Auswahl und Sichtbarkeit', () => {
  const p = foundationsPage();
  const event = { key: 'ArrowRight', preventDefault() {} };
  p.tabs[0].handlers.keydown(event);
  assert.equal(p.window.location.hash, '#lernen-verstehen');
  assert.equal(p.tabs[1].focused, true);
  assert.deepEqual(p.panels.map(panel => panel.hidden), [true, false, true, true, true]);
  p.window.location.hash = '#unterwegs';
  p.emit('popstate');
  assert.equal(p.tabs[3].attributes['aria-selected'], 'true');
  assert.deepEqual(p.panels.map(panel => panel.hidden), [true, true, true, false, true]);
});


test('Registerleiste hält den aktiven Reiter auch bei direktem Aufruf und Tastaturwechsel sichtbar', () => {
  const p = foundationsPage('#gesundheit');
  assert.equal(p.nav.scrollLeft, 430);
  p.tabs[4].handlers.keydown({ key: 'Home', preventDefault() {} });
  assert.equal(p.nav.scrollLeft, 0);
  assert.equal(p.tabs[0].attributes['aria-selected'], 'true');
});


test('Gut zu wissen öffnet bei einem direkten Sprung das passende Register und positioniert die Leiste', () => {
  const p = foundationsPage('#lernstand', 'guide');
  assert.equal(p.nav.attributes.role, 'tablist');
  assert.deepEqual(p.panels.map(panel => panel.hidden), [true, false, true]);
  assert.equal(p.tabs[1].attributes['aria-selected'], 'true');
  assert.equal(p.nav.scrolled, true);
});

test('Sprunglinks außerhalb der Registerleiste öffnen das gewählte Hilfethema mit Fokus', () => {
  const p = foundationsPage('', 'guide');
  p.links[2].handlers.click({ preventDefault() {} });
  assert.equal(p.window.location.hash, '#tastatur');
  assert.deepEqual(p.panels.map(panel => panel.hidden), [true, true, false]);
  assert.equal(p.tabs[2].focused, true);
  assert.equal(p.nav.scrolled, true);
  p.window.location.hash = '#bewertung';
  p.emit('popstate');
  assert.deepEqual(p.panels.map(panel => panel.hidden), [false, true, true]);
});


test('Ein bereits aktiver Reiter aktualisiert das Fragment nach einem Sprung in einen anderen Abschnitt', () => {
  const p = foundationsPage('#bewertung', 'guide');
  p.window.location.hash = '#reise';
  p.links[0].handlers.click({ preventDefault() {} });
  assert.equal(p.window.location.hash, '#bewertung');
  assert.equal(p.tabs[0].attributes['aria-selected'], 'true');
  assert.equal(p.nav.scrolled, true);
});


test('Quellenregister öffnet beim direkten Aufruf einer einzelnen Quelle das richtige Panel', () => {
  const p = foundationsPage('#regional-koeln-2019', 'sources');
  assert.deepEqual(p.panels.map(panel => panel.hidden), [true, false, true, true, true]);
  assert.equal(p.tabs[1].attributes['aria-selected'], 'true');
  assert.equal(p.nestedTargets['regional-koeln-2019'].scrolled, true);
});

test('Querverweise und Browser-Historie öffnen das Register des untergeordneten Sprungziels', () => {
  const p = foundationsPage('#katalogquellen', 'sources');
  p.window.location.hash = '#auskunft-aachen';
  p.emit('hashchange');
  assert.deepEqual(p.panels.map(panel => panel.hidden), [true, true, true, false, true]);
  assert.equal(p.nestedTargets['auskunft-aachen'].scrolled, true);
  p.window.location.hash = '#regional-koeln-2019';
  p.emit('popstate');
  assert.deepEqual(p.panels.map(panel => panel.hidden), [true, false, true, true, true]);
});


test('Reiseregister öffnet auch direkt verlinkte Reiseziele und reagiert auf die Historie', () => {
  const p = foundationsPage('#reise-nl', 'travel');
  assert.deepEqual(p.panels.map(panel => panel.hidden), [true, false, true]);
  assert.equal(p.nestedTargets['reise-nl'].scrolled, true);
  p.window.location.hash = '#rueckreise';
  p.emit('popstate');
  assert.deepEqual(p.panels.map(panel => panel.hidden), [true, true, false]);
});


test('Atlasregister öffnet direkte Sprungziele und den Rechtslink aus dem Steckbrief', () => {
  const p = foundationsPage('#groesse', 'atlasProfile');
  assert.equal(p.nav.attributes.role, 'tablist');
  assert.deepEqual(p.panels.map(panel => panel.hidden), [true, true, false, true, true, true, true]);
  p.links[5].handlers.click({ preventDefault() {} });
  assert.equal(p.window.location.hash, '#recht');
  assert.equal(p.tabs[5].focused, true);
  assert.equal(p.panels[5].hidden, false);
  p.tabs[5].handlers.keydown({ key: 'Home', preventDefault() {} });
  assert.equal(p.panels[0].hidden, false);
  assert.equal(p.panels[5].hidden, true);
});
