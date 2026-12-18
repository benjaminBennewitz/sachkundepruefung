/* scripts/quality/workspace.test.cjs */

/**
 * @file Regressionstests für Lernrouting, Darstellungspräferenzen und lokale Sprachausgabe.
 * @description Prüft Speichergrenzen, Inhaltsauswahl und Menü-Kontext unabhängig von vorhandenen Bilddateien.
 * @author Benjamin Bennewitz [B²]
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');

/**
 * Führt ein echtes UI-Modul in einer isolierten Browserumgebung aus.
 * @param {string} name Dateiname ohne Erweiterung.
 * @param {object} scope Unterstützte Browser-Globals.
 * @returns {object} Ausführungsumgebung.
 */
function load(name, scope) {
  vm.runInNewContext(readFileSync(resolve(__dirname, `../ui/${name}.js`), 'utf8'), scope);
  return scope;
}

/**
 * Erzeugt isolierte Präferenzen mit optional gesperrtem Speicher.
 * @param {object} options Rohwert und Speicherschutz.
 * @returns {object} Zustand, Dokument und Speicherprotokoll.
 */
function preferences({ saved = null, blocked = false } = {}) {
  const values = new Map([['learning-progress', 'unverändert']]);
  if (saved !== null) values.set('lhundg-accessibility-v1', saved);
  const motion = {
    matches: false,
    /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */ addEventListener(name, handler) {
      this.changed = handler;
    }
  };
  const scope = {
    document: { documentElement: { dataset: {} } },
    localStorage: {
      /** Liest aus dem isolierten Testbestand. */ getItem: key => values.get(key) ?? null,
      /** Hält Schreibzugriffe im lokalen Testbestand. */
      setItem(key, value) {
        if (blocked) throw new Error('gesperrt');
        values.set(key, value);
      }
    },
    /** Liefert die für den Test gewählte Medienbedingung. */
    matchMedia: () => motion,
    CustomEvent: class CustomEvent {},
    /** Löst die nachgebildete Ereigniskette direkt aus. */ dispatchEvent() {}
  };
  scope.window = scope;
  load('accessibility-state', scope);
  return { access: scope.LHUNDG_ACCESS, document: scope.document, values, motion };
}

test('Ungültige Präferenzen und fremde Schlüssel werden nicht ins Dokument übernommen', () => {
  const env = preferences({ saved: '{"textSize":"huge","motion":"off","unknown":"bad","contrast":"high"}' });
  assert.equal(env.access.get().textSize, 'normal');
  assert.equal(env.document.documentElement.dataset.motion, undefined);
  assert.equal(env.document.documentElement.dataset.contrast, 'high');
  assert.equal(env.document.documentElement.dataset.unknown, undefined);
  assert.equal(env.values.get('learning-progress'), 'unverändert');
});

test('Gesperrter Speicher verhindert weder Schriftvergrößerung noch Zurücksetzen', () => {
  const env = preferences({ blocked: true });
  assert.equal(env.access.set({ textSize: 'larger' }), false);
  assert.equal(env.document.documentElement.dataset.textSize, 'larger');
  env.access.reset();
  assert.equal(env.document.documentElement.dataset.textSize, 'normal');
  assert.equal(env.values.get('learning-progress'), 'unverändert');
});

test('Entfernte Bewegungs- und Oberflächenoptionen werden auch aus alten Speicherständen verworfen', () => {
  const env = preferences({ saved: '{"textSize":"large","motion":"off","comfort":"simple"}' });
  assert.equal(env.access.get().textSize, 'large');
  assert.equal(env.access.get().motion, undefined);
  assert.equal(env.access.get().comfort, undefined);
  assert.equal(env.document.documentElement.dataset.motion, undefined);
  assert.equal(env.document.documentElement.dataset.comfort, undefined);
});

test('Alte Prüfungslinks behalten Modus, Fragenfolge und TV-Parameter', () => {
  let redirected;
  const href = 'https://hunde-sachkundetrainer.de/nrw/?mode=exam11&ids=4%2C9&tv=1#trainer';
  load('learning-entry', {
    URL,
    location: {
      href,
      /** Bildet den Austausch im simulierten Browserzustand ab. */ replace(value) {
        redirected = value;
      }
    }
  });
  const target = new URL(redirected);
  assert.equal(target.pathname, '/nrw/lernen.html');
  assert.equal(target.searchParams.get('ids'), '4,9');
  assert.equal(target.searchParams.get('tv'), '1');
  assert.equal(target.hash, '#trainer');
});

test('Startseite und persönliche Geschichte werden ohne Lernauftrag nicht weitergeleitet', () => {
  for (const suffix of ['', '#geschichte', '?utm_source=test']) {
    load('learning-entry', {
      URL,
      location: {
        href: `https://hunde-sachkundetrainer.de/nrw/${suffix}`,
        /** Bildet den Austausch im simulierten Browserzustand ab. */
        replace() {
          assert.fail('Unerwartete Weiterleitung');
        }
      }
    });
  }
});

/**
 * Erzeugt lokale und entfernte Stimmen sowie sichtbare und verborgene Antworttexte.
 * @returns {object} Sprachausgabe, Protokoll und beobachteter Fragenwechsel.
 */
function speechEnvironment() {
  const spoken = [];
  let cancelled = 0;
  let changedQuestion;
  const voices = [
    { lang: 'de-DE', localService: false, name: 'Remote' },
    { lang: 'en-US', localService: true, name: 'English' },
    { lang: 'de-DE', localService: true, name: 'Deutsch lokal' }
  ];
  /** Extrahiert den für den Vergleich relevanten Text. */
  const text = (innerText, hidden = false) => ({
    innerText,
    /** Liefert den im Test relevanten Vorfahren des Ereignisziels. */ closest: () => (hidden ? {} : null),
    /** Simuliert die für den Fokus relevante Sichtbarkeit. */
    getClientRects: () => (hidden ? [] : [{}]),
    parentElement: { /** Liefert den im Test relevanten Vorfahren des Ereignisziels. */ closest: () => null }
  });
  const question = {
    /** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */ querySelectorAll: selector => {
      assert(!selector.includes('correct') && !selector.includes('feedback'));
      return [
        text('Frage 1'),
        text('Wie handelt man?'),
        text('A: Ruhig bleiben'),
        text('B: Abstand halten'),
        text('Versteckte Lösung', true)
      ];
    }
  };
  const scope = {
    LHUNDG_ACCESS: {},
    /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */ addEventListener() {},
    document: {
      /** Löst IDs gegen die Testelemente auf. */ getElementById: () => ({}),
      /** Löst den im Test benötigten Selektor ohne Browser auf. */ querySelector: () => question
    },
    /** Liefert Stilwerte ohne Rendering-Engine. */
    getComputedStyle: () => ({ visibility: 'visible' }),
    SpeechSynthesisUtterance: class SpeechSynthesisUtterance {
      /** Initialisiert eine unabhängige Testinstanz. */ constructor(value) {
        this.text = value;
      }
    },
    speechSynthesis: {
      /** Stellt die simulierten Systemstimmen bereit. */ getVoices: () => voices,
      /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */ addEventListener() {},
      /** Simuliert die Ausgabe ohne Audiogerät. */
      speak(value) {
        spoken.push(value);
      },
      /** Bildet den Abbruch der Sprachausgabe ab. */ cancel() {
        cancelled += 1;
      },
      /** Simuliert eine Unterbrechung der Wiedergabe. */ pause() {},
      /** Simuliert das Fortsetzen der Wiedergabe. */ resume() {}
    },
    MutationObserver: class MutationObserver {
      /** Initialisiert eine unabhängige Testinstanz. */ constructor(callback) {
        changedQuestion = callback;
      }
      /** Ersetzt die native Änderungsbeobachtung. */ observe() {}
    }
  };
  scope.window = scope;
  load('accessibility-speech', scope);
  return {
    speech: new scope.LHUNDG_ACCESS.Speech(
      /** Erstellt eine Sprachausgabe für die simulierte Warteschlange. */ () => {}
    ),
    voices,
    spoken,
    /** Liefert den Abbruchzustand des Testfalls. */
    cancelled: () => cancelled,
    /** Simuliert den Wechsel der aktuellen Frage. */ changeQuestion: () => changedQuestion()
  };
}

test('Vorlesen nutzt ausschließlich lokale deutsche Stimmen und keine verborgenen Lösungen', () => {
  const env = speechEnvironment();
  assert.equal(env.speech.voice().name, 'Deutsch lokal');
  assert(!env.speech.paragraphs().join(' ').includes('Versteckte Lösung'));
  env.voices.pop();
  assert.equal(env.speech.voice(), undefined);
});

test('Ein Fragenwechsel stoppt Vorlesen und verhindert nachlaufende alte Sprachaufträge', () => {
  const env = speechEnvironment();
  env.speech.start();
  const first = env.spoken[0];
  assert.equal(env.speech.active, true);
  env.changeQuestion();
  assert.equal(env.cancelled(), 1);
  first.onend();
  assert.equal(env.spoken.length, 1);
  assert.equal(env.speech.active, false);
});

test('Lange Vorlesetexte werden vollständig in kurze Abschnitte aufgeteilt', () => {
  const env = speechEnvironment();
  const paragraph = Array.from({ length: 200 }, (_, i) => `Wort${i}`).join(' ');
  const chunks = env.speech.chunks([paragraph]);
  assert(chunks.every(chunk => chunk.length <= 221));
  assert.equal(chunks.join(' ').replace(/\s+/g, ' ').trim(), paragraph);
});

test('Select-Menüs verbleiben im geöffneten Dialog und übernehmen ihre Kontextfarbe', () => {
  const scope = {
    LHUNDG_UI_PARTS: {},
    document: {
      body: {
        /** Bildet das Anhängen an den Testknoten ab. */ append(menu) {
          menu.parentElement = this;
        }
      }
    }
  };
  scope.window = scope;
  load('select-view', scope);
  const dialog = {
    /** Bildet das Anhängen an den Testknoten ab. */ append(menu) {
      menu.parentElement = this;
    }
  };
  const menu = { parentElement: scope.document.body, dataset: {} };
  const view = {
    menu,
    trigger: {
      /** Liefert den im Test relevanten Vorfahren des Ereignisziels. */ closest: selector =>
        selector.startsWith('dialog') ? dialog : {}
    }
  };
  scope.LHUNDG_UI_PARTS.SelectView.prototype.mountMenu.call(view);
  assert.equal(menu.parentElement, dialog);
  assert.equal(menu.dataset.palette, 'forest');
  /** Liefert den im Test relevanten Vorfahren des Ereignisziels. */
  view.trigger.closest = () => null;
  scope.LHUNDG_UI_PARTS.SelectView.prototype.mountMenu.call(view);
  assert.equal(menu.parentElement, scope.document.body);
  assert.equal(menu.dataset.palette, 'default');
});

/** Prüft den gespeicherten Farbmodus unabhängig von einer sichtbaren Fragenbewertung. */
test('Blau/Orange wird als aktive Statuspalette angewendet und beim nächsten Laden erhalten', () => {
  const first = preferences();
  first.access.set({ colorVision: 'blue-amber' });
  assert.equal(first.document.documentElement.dataset.colorVision, 'blue-amber');
  const next = preferences({ saved: first.values.get('lhundg-accessibility-v1') });
  assert.equal(next.document.documentElement.dataset.colorVision, 'blue-amber');
  next.access.set({ colorVision: 'default' });
  assert.equal(next.document.documentElement.dataset.colorVision, 'default');
  assert.equal(next.values.get('learning-progress'), 'unverändert');
});

/** Prüft den neuen Schließen-Zugang mit der tatsächlichen gemeinsamen Modalimplementierung. */
test('Optionaler Dialog-Schließen-Button ist beschriftet und schließt dieselbe native Instanz', () => {
  const ui = {
    /** Erzeugt einen vereinfachten Knoten für die getestete Ansicht. */
    node(tag, text = '', className = '') {
      return {
        tag,
        text,
        className,
        children: [],
        attributes: {},
        handlers: {},
        /** Bildet das Anhängen an den Testknoten ab. */
        append(...items) {
          this.children.push(...items);
        },
        /** Bildet das Setzen eines DOM-Attributs im Test ab. */
        setAttribute(name, value) {
          this.attributes[name] = value;
        },
        /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */
        addEventListener(name, handler) {
          this.handlers[name] = handler;
        }
      };
    }
  };
  /** Ersetzt das grafische Schließsymbol im Testdialog. */
  ui.closeIcon = () => ui.node('span', '', 'ui-close-icon');
  load('modal', { window: { LHUNDG_UI_PARTS: ui } });
  const modal = Object.create(ui.Modal.prototype);
  let closed;
  modal.dialog = {
    /** Simuliert das Schließen ohne nativen Browserdialog. */ close(value) {
      closed = value;
    }
  };
  const card = modal.buildCard({
    title: 'Fragenübersicht',
    message: 'Frage wählen.',
    closeButton: true,
    actions: []
  });
  const close = card.children[0].children.find(child => child.tag === 'button');
  assert.equal(close.attributes['aria-label'], 'Dialog schließen');
  assert.equal(close.type, 'button');
  assert.equal(close.children[0].className, 'ui-close-icon');
  close.handlers.click();
  assert.equal(closed, 'close');
  const regular = modal.buildCard({ title: 'Hinweis', message: 'Weiterlernen.', actions: [] });
  assert.equal(regular.children[0].tag, 'h2');
  const legend = ui.node('div', '', 'nav-legend');
  const sticky = modal.buildCard({
    title: 'Fragenübersicht',
    message: 'Frage wählen.',
    closeButton: true,
    stickyHeader: legend,
    content: ui.node('div', '', 'learning-tool-content'),
    actions: []
  });
  assert.equal(sticky.children[0].className, 'ui-modal-sticky-header');
  assert.equal(sticky.children[0].children.at(-1), legend);
  assert.equal(sticky.children[1].className, 'learning-tool-content');
});

/** Prüft die gemeinsame Sticky-Regel unabhängig von Bildtyp, ID und geöffneten Merkmalen. */
test('Schaubilder verwenden eine zustandsunabhängige Fixierung und begrenzen lange Merkmallisten', () => {
  const css = readFileSync(resolve(__dirname, '../../styles/workspace.css'), 'utf8');
  const stickyRules = [...css.matchAll(/([^{}]+)\{([^{}]*position:\s*sticky;[^{}]*)\}/g)].filter(
    ([, selector]) => selector.includes('.question-images')
  );
  assert.equal(stickyRules.length, 1);
  assert.equal(stickyRules[0][1].trim(), '.learning-page .question-images');
  assert.match(stickyRules[0][2], /top:\s*var\(--image-sticky-top\)/);
  assert.match(
    css,
    /\.question-images \.feature-panel:not\(\[inert\]\) \.feature-list\s*\{[^}]*max-block-size:[^}]*overflow-y:\s*auto;/
  );
  assert.doesNotMatch(css, /#q-\d+[^{}]*\{/);
});
