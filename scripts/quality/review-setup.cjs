/* scripts/quality/review-setup.cjs */

/**
 * @file Regressionen der dynamischen Fehlersammlung und frischen Wiederholung.
 * @description Prüft echte Filter, Renderer, Bewertung und Speicherung mit einem kleinen DOM-Ersatz.
 * @author Benjamin Bennewitz [B²]
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fixtures = require('./learning-fixtures.cjs');

/** Minimales DOM für die vorhandenen Karten, ohne Layout- oder Browseraussagen abzuleiten. */
class Node {
  /** @param {string} tag Elementname. */
  constructor(tag) {
    this.tag = tag;
    this.children = [];
    this.className = '';
    this.attributes = {};
    this.style = { /** Ersetzt den CSS-Zugriff durch den Testzustand. */ setProperty() {} };
    this.hidden = false;
    this.value = '';
    this.checked = false;
    this.events = {};
    this.textContent = '';
    this.classList = {
      /** Prüft die Zugehörigkeit im vereinfachten Testmodell. */
      contains: name => this.className.split(' ').includes(name),
      /** Simuliert das Hinzufügen zum aktuellen Bestand. */
      add: name => this.classList.toggle(name, true),
      /** Bildet den Zustandswechsel der getesteten Klasse ab. */
      toggle: (name, value = !this.classList.contains(name)) => {
        const classes = new Set(this.className.split(' ').filter(Boolean));
        if (value) classes.add(name);
        else classes.delete(name);
        this.className = [...classes].join(' ');
        return value;
      }
    };
  }
  /** @returns {Node|undefined} Erstes Kindelement. */
  get firstElementChild() {
    return this.children[0];
  }
  /** @param {...(Node|string)} nodes Elemente oder wie im Browser in Textknoten umzuwandelnde Zeichenfolgen. */
  append(...nodes) {
    for (const node of nodes) {
      const child = typeof node === 'string' ? new Node('#text') : node;
      if (typeof node === 'string') child.textContent = node;
      child.parent = this;
      this.children.push(child);
    }
  }
  /** Simuliert den vollständigen Austausch des Knoteninhalts. */
  replaceChildren(...nodes) {
    this.children = [];
    this.append(...nodes);
  }
  /** @param {string} name Attribut. @param {string} value Wert. */
  setAttribute(name, value) {
    this.attributes[name] = String(value);
  }
  /** Liest den Attributwert aus dem Testknoten. */
  getAttribute(name) {
    return this.attributes[name] ?? null;
  }
  /** Bildet boolesche DOM-Attribute im Test ab. */
  toggleAttribute(name, force = this.getAttribute(name) === null) {
    if (force) this.setAttribute(name, '');
    else this.removeAttribute(name);
    return force;
  }
  /** Simuliert die Aktivierung ohne Zeigergerät. */
  click() {
    this.events.click?.();
  }
  /** Ersetzt die Layoutmessung durch die Geometrie des Testfalls. */
  getBoundingClientRect() {
    return { top: 0 };
  }
  /** Ersetzt das native Scrollen zum Zielknoten. */
  scrollIntoView() {}
  /** @param {string} name Attribut. */
  removeAttribute(name) {
    delete this.attributes[name];
  }
  /** @param {string} name Ereignis. @param {Function} action Behandlung. */
  addEventListener(name, action) {
    this.events[name] = action;
  }
  /** @param {string} selector Einzelklasse oder Elementname. @returns {boolean} Treffer. */
  matches(selector) {
    return selector.startsWith('.') ? this.classList.contains(selector.slice(1)) : this.tag === selector;
  }
  /** @param {string} selector Einzelklasse oder Elementname. @returns {Node[]} Nachfahren. */
  querySelectorAll(selector) {
    return this.children.flatMap(node => [
      ...(node.matches(selector) ? [node] : []),
      ...node.querySelectorAll(selector)
    ]);
  }
  /** @param {string} selector Einzelklasse oder Elementname. @returns {Node|undefined} Erster Nachfahr. */
  querySelector(selector) {
    return this.querySelectorAll(selector)[0];
  }
  /** @param {string} selector Klasse. @returns {Node|undefined} Passender Vorfahr. */
  closest(selector) {
    return this.matches(selector) ? this : this.parent?.closest(selector);
  }
  /** Merkt den gezielt gesetzten Fokus. */
  focus() {
    this.focused = true;
  }
  /** Entfernt dieses Element aus seinem Elternknoten. */
  remove() {
    this.parent.children = this.parent.children.filter(node => node !== this);
  }
}

/** @param {string} [mode] Katalog oder Prüfung. @returns {object} Echte Module und isolierte Oberfläche. */
function setup(mode = '') {
  const env = fixtures.environment([
    'data',
    'essen',
    'sources',
    'core',
    'profiles',
    'dom',
    'session',
    'explanations',
    'question-feedback',
    'question-view',
    'filter-view',
    'review',
    'controller',
    'learning-view',
    'results'
  ]);
  const controls = new Map();
  env.scope.clearTimeout = clearTimeout;
  env.scope.LHUNDG_UI_PARTS = { /** Bildet die Anbindung der Detailansicht ab. */ bindDetails() {} };
  env.scope.document = {
    /** Ersetzt die native Elementerzeugung durch einen Testknoten. */ createElement: tag => new Node(tag),
    /** Erstellt einen Testknoten für die SVG-Darstellung. */ createElementNS: (_, tag) => new Node(tag),
    /** Bündelt Testknoten ohne zusätzliches sichtbares Element. */ createDocumentFragment: () =>
      new Node('fragment'),
    /** Löst IDs gegen die Testelemente auf. */
    getElementById: id => {
      if (!controls.has(id)) controls.set(id, new Node('div'));
      return controls.get(id);
    }
  };
  const session = fixtures.session(env, mode);
  if (!mode) {
    // Die Fachbeispiele dieser Tests beziehen sich auf feste Nummern des Basispools.
    session.questions = env.scope.LHUNDG_DATA.allPool;
    session.state.items = session.questions;
  }
  const view = {
    session,
    state: session.state,
    dom: env.trainer.dom,
    navButtons: new Map(),
    /** Legt die Anzahl sichtbarer Einträge für den Test fest. */ pageSize: () => 1,
    /** Ersetzt die Darstellung durch eine im Test beobachtbare Aktion. */
    render() {
      this.review.update();
    },
    /** Ersetzt das Aktualisieren der Lernübersicht. */ updateOverview() {},
    /** Simuliert die Anwendung der gewählten Filter. */
    applyFilters(options) {
      this.filters.apply(options);
    }
  };
  /** Bildet die Aktualisierung des Hinweisschalters ab. */
  view.updateFeedbackToggle = () => env.trainer.LearningView.prototype.updateFeedbackToggle.call(view);
  view.cards = new env.trainer.QuestionView(
    session,
    /** Ersetzt die Fragenansicht durch das Testmodell. */ () => {}
  );
  view.filters = new env.trainer.FilterView(session, view);
  view.review = new env.trainer.Review(session, view);
  return { ...env, session, view, review: view.review, get: env.trainer.dom.get };
}

/** @param {object} env Umgebung. @param {number} index Frageposition. @param {string[]} values Auswahl. @returns {object} Frage. */
function checkedAnswer(env, index, values) {
  const question = env.session.questions[index];
  env.session.state.answers.set(question.id, new Set(values));
  env.session.state.checked.set(question.id, env.session.signature(question));
  return question;
}

/** @param {object} env Umgebung. @param {object} question Frage. @param {string[]} values Neuer Entwurf. */
function draft(env, question, values) {
  env.review.practice.state.answers.set(question.id, new Set(values));
  env.review.practice.state.checked.delete(question.id);
  env.review.practice.persist();
}

/** Erzeugt einen echten Themenkatalog für die neuen Abschlussaktionen. */
function catalogueEnd() {
  const env = setup();
  const { session, view } = env;
  session.state.category = 'Recht';
  view.filters.apply();
  const questions = view.filters.catalogueQuestions();
  assert(questions.length >= 5 && questions.length < session.questions.length);
  session.state.index = questions.length - 1;
  /** Simuliert die Freigabe der Auswertung. */
  view.reveal = () => {};
  view.closeCatalogueEnd = env.trainer.LearningView.prototype.closeCatalogueEnd.bind(view);
  return { ...env, questions, results: new env.trainer.Results(session, view) };
}

module.exports = { test, assert, fixtures, Node, setup, checkedAnswer, draft, catalogueEnd };
