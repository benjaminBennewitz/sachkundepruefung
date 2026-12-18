/* scripts/quality/explanations-setup.cjs */

/**
 * @file Sicherheitsgrenzen der ergänzenden Lernhinweise.
 * @description Prüft Freigabe nach Bewertung, Quellbindung und den getrennten Hinweiszustand.
 * @author Benjamin Bennewitz [B²]
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { environment, session } = require('./learning-fixtures.cjs');

/**
 * Lädt echte Lernmodule und die minimal benötigten DOM-Ziele.
 * @param {string} [query] Gewählter Lern- oder Prüfungsmodus.
 * @returns {object} Sitzung, Feedback und zugängliche Kartenfelder.
 */
function setup(query = '') {
  const env = environment([
    'data',
    'essen',
    'core',
    'profiles',
    'session',
    'regional-packs',
    'explanations',
    'question-feedback',
    'foundations'
  ]);
  const current = session(env, query || '?mode=mg');
  env.trainer.dom = {
    /** Erzeugt einen vereinfachten Knoten für die getestete Ansicht. */ node: (
      tag,
      textContent,
      className
    ) => ({ tag, textContent, className })
  };
  const feedbackNode = {
    children: [],
    /** Bildet den Textzugriff unabhängig vom Browserlayout ab. */
    set textContent(text) {
      this.children = [text];
    },
    /** Bildet den Textzugriff unabhängig vom Browserlayout ab. */
    get textContent() {
      return this.children.map(node => (typeof node === 'string' ? node : node.textContent)).join('');
    },
    /** Bildet das Anhängen an den Testknoten ab. */
    append(node) {
      this.children.push(node);
    }
  };
  const fields = {
    '.status-pill': {},
    '.question-check': {},
    '.feedback': feedbackNode,
    '.answer-solution': {},
    '.question-explanation': { hidden: true, open: false }
  };
  const classes = new Set();
  const card = {
    /** Löst den im Test benötigten Selektor ohne Browser auf. */
    querySelector: name => fields[name],
    /** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */
    querySelectorAll: () => [],
    classList: {
      /** Bildet den Zustandswechsel der getesteten Klasse ab. */ toggle: (name, active) =>
        active ? classes.add(name) : classes.delete(name)
    }
  };
  return { ...env, current, fields, classes, card, feedback: new env.trainer.QuestionFeedback(current) };
}

/**
 * Verbindet den echten Einstieg mit einem beobachtbaren Modalabschluss.
 * @param {object} env Isolierte Lernumgebung.
 * @returns {object} Aufrufe, Linkaktion und Abschlussfunktion.
 */
function bindWelcome(env) {
  let click;
  const calls = [];
  const resolvers = [];
  const link = {
    /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */ addEventListener: (
      event,
      handler
    ) => {
      click = handler;
    }
  };
  const trainer = {};
  env.scope.document = {
    /** Löst IDs gegen die Testelemente auf. */ getElementById: id =>
      id === 'foundationsLink' ? link : trainer
  };
  /** Ersetzt den gemeinsamen Dialog für den aktuellen Testfall. */
  env.scope.LHUNDG_UI.modal = options => {
    calls.push(options);
    return new Promise(
      /** Steuert den Abschluss des asynchronen Testschritts. */ resolve => resolvers.push(resolve)
    );
  };
  env.trainer.bindFoundations(env.current);
  return {
    calls,
    link,
    /** Simuliert die Aktivierung ohne Zeigergerät. */ click: event => click(event),
    /** Simuliert das Schließen ohne nativen Browserdialog. */ close: value => resolvers.shift()(value)
  };
}

/** @returns {Promise<void>} Wartet auf den Abschluss der asynchronen Modalbehandlung. */
function settle() {
  return new Promise(
    /** Steuert den Abschluss des asynchronen Testschritts. */ resolve => setImmediate(resolve)
  );
}

/** Erzeugt auswählbare Antwortfelder für die tatsächliche Feedbacksteuerung. */
function answerFields(env, selected = ['A', 'B', 'C']) {
  const options = ['A', 'B', 'C', 'D', 'E'].map(value => {
    const classes = new Set();
    const input = { value, checked: selected.includes(value) };
    return {
      input,
      classes,
      children: [],
      classList: {
        /** Bildet den Zustandswechsel der getesteten Klasse ab. */ toggle: (name, active) =>
          active ? classes.add(name) : classes.delete(name)
      },
      /** Löst den im Test benötigten Selektor ohne Browser auf. */
      querySelector(name) {
        return name === 'input' ? input : this.children[0];
      },
      /** Bildet das Anhängen an den Testknoten ab. */
      append(node) {
        node.parent = this;
        this.children.push(node);
      }
    };
  });
  /** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */
  env.card.querySelectorAll = () => options;
  env.feedback.dom = {
    /** Erzeugt einen vereinfachten Knoten für die getestete Ansicht. */ node: () => ({
      textContent: '',
      attributes: {},
      /** Bildet das Setzen eines DOM-Attributs im Test ab. */ setAttribute(name, value) {
        this.attributes[name] = value;
      },
      /** Simuliert das Entfernen aus dem Testzustand. */ remove() {
        this.parent.children.length = 0;
      }
    })
  };
  const question = {
    id: 99999,
    uid: 'test-feedback',
    type: 'multiple',
    correct: ['A', 'B', 'C', 'D'],
    answers: { A: 'Alpha', B: 'Beta', C: 'Gamma', D: 'Delta', E: 'Epsilon' }
  };
  env.current.state.answers.set(question.id, new Set(selected));
  return { options, question };
}

/** @param {object} paragraph Minimales Test-DOM. @returns {string} Sichtbarer Absatztext. */
function paragraphText(paragraph) {
  return paragraph.children.map(node => (typeof node === 'string' ? node : node.text)).join('');
}

module.exports = {
  test,
  assert,
  environment,
  session,
  setup,
  bindWelcome,
  settle,
  answerFields,
  paragraphText
};
