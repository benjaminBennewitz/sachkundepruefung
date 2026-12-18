/* scripts/quality/navigation.test.cjs */

/**
 * @file Zustands- und Fokusprüfung der bildschirmfüllenden Hauptnavigation.
 * @description Prüft Originalelemente, Dialogabschluss und Rückkehr zum Desktop ohne zusätzliche DOM-Abhängigkeit.
 * @author Benjamin Bennewitz [B²]
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');

/**
 * Erzeugt die für echte Menüereignisse benötigten DOM-Knoten mit beweglichen Originalreferenzen.
 * @returns {object} Menüumgebung mit Ereignissen und veränderbarer MediaQuery.
 */
function setup() {
  let document;
  class Node {
    /** Initialisiert eine unabhängige Testinstanz. */
    constructor(tag, className = '') {
      this.tag = tag;
      this.className = className;
      this.children = [];
      this.listeners = {};
      this.attributes = {};
      this.hidden = false;
      const classes = new Set();
      this.classList = {
        /** Bildet den Zustandswechsel der getesteten Klasse ab. */
        toggle: (name, active) => (active ? classes.add(name) : classes.delete(name)),
        /** Prüft die Zugehörigkeit im vereinfachten Testmodell. */
        contains: name => classes.has(name)
      };
    }
    /** Bildet das Anhängen an den Testknoten ab. */
    append(...nodes) {
      for (const node of nodes) this.insertBefore(node, null);
    }
    /** Bildet die Reihenfolge der Geschwisterknoten ab. */
    insertBefore(node, sibling) {
      if (node.parent) node.parent.children.splice(node.parent.children.indexOf(node), 1);
      const index = sibling ? this.children.indexOf(sibling) : this.children.length;
      this.children.splice(index, 0, node);
      node.parent = this;
    }
    /** Simuliert das Einfügen vor dem ersten Kind. */
    prepend(node) {
      this.insertBefore(node, this.children[0]);
    }
    /** Simuliert das Einfügen vor dem Bezugsknoten. */
    before(node) {
      this.parent.insertBefore(node, this);
    }
    /** Simuliert das Einfügen nach dem Bezugsknoten. */
    after(node) {
      this.parent.insertBefore(node, this.parent.children[this.parent.children.indexOf(this) + 1]);
    }
    /** Wertet die im Szenario benötigten Selektoren aus. */
    matches(selector) {
      return (
        selector === this.tag ||
        selector === '.' + this.className ||
        (selector === '[data-open-support]' && this.support)
      );
    }
    /** Löst den im Test benötigten Selektor ohne Browser auf. */
    querySelector(selector) {
      for (const child of this.children) {
        if (child.matches(selector)) return child;
        const found = child.querySelector(selector);
        if (found) return found;
      }
      return null;
    }
    /** Liefert den im Test relevanten Vorfahren des Ereignisziels. */
    closest(selector) {
      return this.matches(selector) ? this : this.parent?.closest(selector);
    }
    /** Prüft die Zugehörigkeit im vereinfachten Testmodell. */
    contains(node) {
      return Boolean(node && (node === this || this.children.some(child => child.contains(node))));
    }
    /** Bildet das Setzen eines DOM-Attributs im Test ab. */
    setAttribute(name, value) {
      this.attributes[name] = value;
    }
    /** Liest den Attributwert aus dem Testknoten. */
    getAttribute(name) {
      return this.attributes[name];
    }
    /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */
    addEventListener(name, handler) {
      this.listeners[name] = handler;
    }
    /** Simuliert den Fokuswechsel ohne Browserfenster. */
    focus() {
      document.activeElement = this;
    }
    /** Simuliert den Übergang in den modalen Zustand. */
    showModal() {
      this.open = true;
    }
    /** Simuliert das Schließen ohne nativen Browserdialog. */
    close() {
      this.open = false;
    }
  }
  const header = new Node('header', 'site-header');
  const brand = new Node('div', 'header-brand-group');
  const project = new Node('div', 'header-project');
  const navigation = new Node('nav', 'header-nav');
  navigation.append(new Node('a'));
  const actions = new Node('div', 'header-actions');
  const tools = new Node('div', 'header-utilities');
  const support = new Node('button');
  support.support = true;
  const theme = new Node('button');
  const accessibility = new Node('button');
  const display = new Node('div', 'header-display-tools');
  display.append(theme, accessibility);
  tools.append(support);
  const learningTools = new Node('div', 'header-learning-tools');
  actions.append(tools, learningTools, display);
  brand.append(project);
  header.append(brand, navigation, actions);
  document = {
    activeElement: null,
    listeners: {},
    body: new Node('body'),
    documentElement: new Node('html'),
    /** Löst den im Test benötigten Selektor ohne Browser auf. */
    querySelector: () => header,
    /** Ersetzt die native Elementerzeugung durch einen Testknoten. */
    createElement: tag => new Node(tag),
    /** Erstellt eine Positionsmarke für spätere DOM-Verschiebungen. */
    createComment: () => new Node('comment'),
    /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */
    addEventListener(name, handler) {
      this.listeners[name] = handler;
    }
  };
  const viewport = {
    matches: true,
    /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */ addEventListener(name, handler) {
      this.change = handler;
    }
  };
  const scope = {
    document,
    window: { /** Liefert die für den Test gewählte Medienbedingung. */ matchMedia: () => viewport }
  };
  vm.runInNewContext(readFileSync(resolve(__dirname, '../ui/shared.js'), 'utf8'), scope);
  vm.runInNewContext(readFileSync(resolve(__dirname, '../ui/navigation.js'), 'utf8'), scope);
  return {
    header,
    brand,
    project,
    navigation,
    tools,
    support,
    theme,
    accessibility,
    display,
    learningTools,
    actions,
    document,
    viewport,
    panel: header.querySelector('.header-navigation-panel'),
    toggle: header.querySelector('.icon-button header-menu-toggle'),
    overlay: document.body.querySelector('.mobile-navigation-overlay'),
    close: document.body.querySelector('.mobile-navigation-close'),
    Node
  };
}

test('Mobil öffnet die Originalnavigation als nativen Dialog mit eigenem Schließen-Button', () => {
  const ui = setup();
  assert.equal(ui.panel.hidden, true);
  assert.equal(ui.display.parent, ui.actions);
  assert.equal(ui.actions.parent, ui.panel);
  assert.equal(ui.support.parent, ui.tools);
  assert.deepEqual(ui.actions.children, [ui.display, ui.tools, ui.learningTools]);
  assert.equal(ui.display.children[0].textContent, 'Einstellungen');
  assert.equal(ui.learningTools.children[0].textContent, 'Lernstand verwalten');
  assert.equal(ui.display.children[0].getAttribute('aria-hidden'), 'true');
  assert.equal(ui.project.parent, ui.panel);
  ui.toggle.listeners.click();
  assert.equal(ui.overlay.open, true);
  assert.equal(ui.panel.parent, ui.overlay);
  assert.equal(ui.actions.parent, ui.panel);
  assert.equal(ui.panel.hidden, false);
  assert.equal(ui.toggle.getAttribute('aria-expanded'), 'true');
  assert.equal(ui.toggle.getAttribute('aria-haspopup'), 'dialog');
  assert.equal(ui.document.documentElement.classList.contains('navigation-open'), true);
  assert.equal(ui.document.activeElement, ui.close);
});

test('Escape hebt die Scrollsperre auf und gibt den Fokus zum Burger zurück', () => {
  const ui = setup();
  ui.toggle.listeners.click();
  let prevented = false;
  ui.overlay.listeners.cancel({
    /** Ersetzt die native Unterdrückung der Standardaktion. */ preventDefault() {
      prevented = true;
    }
  });
  assert.equal(prevented, true);
  assert.equal(ui.overlay.open, false);
  assert.equal(ui.panel.hidden, true);
  assert.equal(ui.panel.parent, ui.header);
  assert.equal(ui.document.documentElement.classList.contains('navigation-open'), false);
  assert.equal(ui.document.activeElement, ui.toggle);
});

test('Schließen-Taste und Seitennavigation schließen den Dialog ohne Werkzeugkopien', () => {
  const ui = setup();
  ui.toggle.listeners.click();
  ui.close.listeners.click();
  assert.equal(ui.overlay.open, false);
  assert.equal(ui.document.activeElement, ui.toggle);
  ui.toggle.listeners.click();
  ui.panel.listeners.click({
    target: {
      /** Liefert den im Test relevanten Vorfahren des Ereignisziels. */ closest: selector =>
        selector === 'a[href]'
    }
  });
  assert.equal(ui.overlay.open, false);
  assert.equal(ui.toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(ui.theme.parent, ui.display);
  assert.equal(ui.accessibility.parent, ui.display);
});

test('Desktop schließt den Dialog, entsperrt die Seite und erhält die Originalelemente zurück', () => {
  const ui = setup();
  ui.toggle.listeners.click();
  ui.viewport.matches = false;
  ui.viewport.change();
  assert.equal(ui.overlay.open, false);
  assert.equal(ui.panel.hidden, false);
  assert.equal(ui.support.parent, ui.tools);
  assert.equal(ui.display.parent, ui.actions);
  assert.equal(ui.tools.parent, ui.actions);
  assert.deepEqual(ui.actions.children, [ui.tools, ui.learningTools, ui.display]);
  assert(ui.header.children.indexOf(ui.panel) < ui.header.children.indexOf(ui.actions));
  assert.equal(ui.project.parent, ui.brand);
  assert.equal(ui.document.documentElement.classList.contains('navigation-open'), false);
  assert.equal(ui.document.activeElement, ui.navigation.querySelector('a'));
  ui.theme.focus();
  ui.viewport.matches = true;
  ui.viewport.change();
  assert.equal(ui.panel.hidden, true);
  assert.deepEqual(ui.actions.children, [ui.display, ui.tools, ui.learningTools]);
  assert.equal(ui.document.activeElement, ui.toggle);
});

test('Ein verspätetes natives close-Ereignis schließt ein erneut geöffnetes Menü nicht', () => {
  const ui = setup();
  ui.toggle.listeners.click();
  ui.close.listeners.click();
  ui.toggle.listeners.click();
  ui.overlay.listeners.close();
  assert.equal(ui.overlay.open, true);
  assert.equal(ui.document.documentElement.classList.contains('navigation-open'), true);
});
