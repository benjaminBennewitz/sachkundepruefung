/* scripts/quality/exam-timer.test.cjs */

/**
 * @file Regressionstests für zeitbegrenzte Prüfungsversuche.
 * @description Prüft den konkreten Zeitablauf mit kontrollierter Browseruhr und der vorhandenen Sitzungswertung.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { environment, session } = require('./learning-fixtures.cjs');

/** @returns {object} Echte Lernmodule mit Uhr, Terminwarteschlange und schlanken DOM-Ersatzobjekten. */
function fixture() {
  const env = environment([
    'data',
    'essen',
    'core',
    'profiles',
    'session',
    'results',
    'controller',
    'exam-navigation'
  ]);
  let now = 60_000;
  let next = 0;
  let url;
  let activeTasks = new Map();
  const events = new EventTarget();
  const document = new EventTarget();
  const nodes = new Map();
  const scores = [];

  Object.assign(env.scope, {
    Date: { /** Entkoppelt die Testzeit von der Systemuhr. */ now: () => now },
    AbortController,
    document,
    addEventListener: events.addEventListener.bind(events),
    removeEventListener: events.removeEventListener.bind(events),
    /** Ersetzt die echte Wartezeit durch die Zeitsteuerung des Tests. */
    setTimeout: callback => {
      const id = ++next;
      activeTasks.set(id, callback);
      return id;
    },
    /** Bildet den Abbruch eines geplanten Aufrufs ab. */
    clearTimeout: id => activeTasks.delete(id),
    history: {
      /** Simuliert die Aktualisierung des aktuellen Verlaufseintrags. */ replaceState: (
        state,
        title,
        target
      ) => {
        url = new URL(target);
        env.scope.location.href = url.href;
      }
    }
  });
  const dom = {
    /** Liefert den für das Szenario hinterlegten Wert. */ get(id) {
      if (!nodes.has(id))
        nodes.set(id, {
          hidden: true,
          /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */ addEventListener() {},
          /** Simuliert den Übergang in den modalen Zustand. */
          showModal() {
            this.open = true;
          },
          /** Simuliert das Schließen ohne nativen Browserdialog. */ close() {
            this.open = false;
          },
          /** Bildet boolesche DOM-Attribute im Test ab. */
          toggleAttribute(name, value) {
            this[name] = value;
          }
        });
      return nodes.get(id);
    }
  };
  env.trainer.dom = dom;
  const Timer = vm.runInContext('ExamTimer', env.context);
  env.trainer.profiles.timedTest = { ...env.trainer.profiles.exam34, durationMinutes: 45 };
  const confirmation = { signal: null, settle: null };
  /** Ersetzt die native Bestätigung durch die vorgegebene Testentscheidung. */
  env.scope.LHUNDG_UI.confirm = ({ signal }) =>
    new Promise(
      /** Steuert den Abschluss des asynchronen Testschritts. */ resolve => {
        confirmation.signal = signal;
        confirmation.settle = resolve;
        signal?.addEventListener('abort', () => resolve(false), { once: true });
      }
    );

  /** Erstellt eine unabhängige Umgebung für den jeweiligen Testfall. */
  function setup(query = '?mode=timedTest') {
    env.scope.location.href = new URL(query, env.scope.location.href).href;
    const current = session(env, query);
    const results = new env.trainer.Results(current, {
      /** Ersetzt die Darstellung durch eine im Test beobachtbare Aktion. */ render() {}
    });
    /** Ersetzt die Darstellung durch eine im Test beobachtbare Aktion. */
    results.render = score => scores.push(score);
    /** Simuliert das Einblenden der getesteten Ansicht. */
    results.show = () => {
      dom.get('result').hidden = false;
    };
    return { current, results, clock: new Timer(current, results, dom) };
  }

  return {
    setup,
    env,
    dom,
    scores,
    confirmation,
    /** Löst die Zieladresse im simulierten Seitenkontext auf. */
    url: () => url,
    /** Entkoppelt die Testzeit von der Systemuhr. */ now: () => now,
    /** Lässt die simulierte Zeit ohne reale Wartezeit verstreichen. */ advance: amount => {
      now += amount;
    },
    /** Ermittelt noch ausstehende Aktionen der Testuhr. */
    pending: () => activeTasks.size,
    /** Führt den nächsten Zeitschritt kontrolliert aus. */
    tick() {
      const tasks = activeTasks;
      activeTasks = new Map();
      for (const callback of tasks.values()) callback();
    },
    /** Simuliert das Ausblenden der Ansicht. */
    hide: () => events.dispatchEvent(new Event('pagehide')),
    /** Simuliert das Einblenden der getesteten Ansicht. */
    show: () => events.dispatchEvent(new Event('pageshow')),
    /** Simuliert den Sichtbarkeitswechsel des Dokuments. */
    visibility: () => document.dispatchEvent(new Event('visibilitychange'))
  };
}

test('Prüfungen ohne Zeitlimit erhalten weder Frist noch Versuchskennung', () => {
  const f = fixture();
  const current = session(f.env, '?mode=exam34');
  current.startExamClock();
  current.persist();
  assert.equal(current.timeLimit, 0);
  assert.equal(f.url().searchParams.has('attempt'), false);
  assert.equal(Object.hasOwn(current.readMeta(), 'deadline'), false);
});

test('Start, Wiederinitialisierung und Neuladen behalten eine einzige Frist', () => {
  const f = fixture();
  const first = f.setup();
  assert.equal(first.current.deadline, null);
  f.advance(10_000);
  first.clock.start();
  first.clock.start();
  assert.equal(f.dom.get('examStartCountdown').open, true);
  assert.equal(f.dom.get('examStartDigit').textContent, '3');
  assert.equal(first.current.deadline, null);
  f.advance(1000);
  f.tick();
  assert.equal(f.dom.get('examStartDigit').textContent, '2');
  f.advance(1000);
  f.tick();
  assert.equal(f.dom.get('examStartDigit').textContent, '1');
  f.advance(1000);
  f.tick();
  assert.equal(f.dom.get('examStartDigit').textContent, 'Start!');
  const deadline = f.now() + 45 * 60_000;
  assert.equal(first.current.readMeta().deadline, deadline);
  assert.equal(f.dom.get('examClockValue').textContent, '45:00');
  assert.equal(f.pending(), 2);
  f.advance(1900);
  f.tick();
  assert.equal(f.dom.get('examClockValue').textContent, '44:59');
  const reload = f.url().search;
  f.hide();
  first.clock.stop(false);

  const second = f.setup(reload);
  second.clock.start();
  assert.equal(second.current.deadline, deadline);
  assert.equal(second.current.answerKey, first.current.answerKey);
  assert.equal(f.dom.get('examClockValue').textContent, '44:59');
});

test('Verzögerte Updates im Hintergrund werten einmal aus und behalten Antworten', () => {
  const f = fixture();
  const { current, clock } = f.setup();
  clock.start();
  f.advance(3000);
  f.tick();
  const first = current.questions[0];
  current.state.answers.set(first.id, new Set(first.correct));
  current.persist();

  f.advance(450);
  f.tick();
  f.hide();
  assert.equal(f.pending(), 0);
  f.advance(44 * 60_000);
  f.show();
  assert.equal(f.dom.get('examClockValue').textContent, '01:00');
  assert.equal(f.dom.get('examClock')['data-critical'], true);
  f.advance(75_000);
  f.visibility();
  f.tick();
  f.show();

  assert.equal(f.pending(), 0);
  assert.equal(f.scores.length, 1);
  assert.equal(f.scores[0].correct, 1);
  assert.equal(f.scores[0].total, 34);
  assert.equal(current.readMeta().finished, true);
  assert.equal(current.state.answers.size, 1);
  assert.equal(f.dom.get('examClockResult').hidden, false);
  assert.match(f.dom.get('examClockNotice').textContent, /abgelaufen/);

  const restored = f.setup(f.url().search);
  /** Ersetzt den dauerhaften Schreibzugriff für diese Sitzung. */
  restored.current.persist = () =>
    assert.fail('Ein abgeschlossener Versuch darf nicht erneut gesichert werden.');
  restored.clock.start();
  restored.clock.start();
  assert.equal(restored.current.state.timedOut, true);
  assert.equal(f.scores.length, 2);
  assert.equal(f.scores[1].correct, 1);
  assert.equal(f.pending(), 0);
});

test('Ablauf während der manuellen Bestätigung schließt diese und wertet genau einmal', async () => {
  const f = fixture();
  const item = f.setup();
  item.clock.start();
  f.advance(3000);
  f.tick();
  const pending = item.results.evaluate();
  assert.equal(f.confirmation.signal.aborted, false);
  f.advance(45 * 60_000);
  f.tick();
  await pending;
  assert.equal(f.confirmation.signal.aborted, true);
  assert.equal(f.scores.length, 1);
});

test('Manueller Abschluss stoppt die Uhr; eine neue Kennung startet selbst bei gleicher Fragenfolge frisch', async () => {
  const f = fixture();
  const item = f.setup();
  item.clock.start();
  f.advance(3000);
  f.tick();
  const ending = item.results.evaluate();
  f.confirmation.settle(true);
  await ending;
  const nextUrl = f.url();
  nextUrl.searchParams.delete('attempt');
  f.advance(50 * 60_000);
  f.tick();
  assert.equal(f.scores.length, 1);
  assert.equal(f.pending(), 0);
  assert.equal(f.dom.get('examClock').hidden, true);

  const next = f.setup(nextUrl.search);
  next.clock.start();
  f.advance(3000);
  f.tick();
  assert.notEqual(next.current.answerKey, item.current.answerKey);
  assert.equal(next.current.readMeta().deadline, f.now() + 45 * 60_000);
  assert.equal(next.current.state.finished, false);
  assert.equal(f.dom.get('examClockValue').textContent, '45:00');
});

test('Expliziter Testabbruch fragt nach und stoppt die Uhr ohne Bewertung oder Lernstandverlust', async () => {
  const f = fixture();
  const item = f.setup();
  item.clock.start();
  f.advance(3000);
  f.tick();
  const { current } = item;
  current.state.answers.set(current.questions[0].id, new Set(current.questions[0].correct));
  current.persist();
  const navigation = new f.env.trainer.ExamNavigation(current);
  /** Bildet das Verwerfen im Test der Prüfungssteuerung ab. */
  navigation.onDiscard = () => item.clock.stop(false);
  let destination;
  /** Bildet den Austausch im simulierten Browserzustand ab. */
  f.env.scope.location.replace = url => {
    destination = new URL(url);
  };
  f.env.scope.localStorage.setItem('test-learning', 'unverändert');
  const keys = navigation.keys();

  const declined = navigation.abort();
  f.confirmation.settle(false);
  assert.equal(await declined, false);
  assert.equal(navigation.active, true);
  assert(f.env.scope.sessionStorage.getItem(keys.answers));
  assert(f.pending() > 0);
  assert.equal(destination, undefined);

  const accepted = navigation.abort();
  f.confirmation.settle(true);
  assert.equal(await accepted, true);
  assert.equal(navigation.active, false);
  assert.equal(destination.pathname, '/nrw/index.html');
  assert.equal(destination.hash, '#pruefungssimulationen');
  for (const key of [keys.answers, keys.meta, keys.current])
    assert.equal(f.env.scope.sessionStorage.getItem(key), null);
  assert.equal(f.env.scope.localStorage.getItem('test-learning'), 'unverändert');
  assert.equal(f.pending(), 0);
  f.advance(60 * 60_000);
  f.tick();
  assert.equal(f.scores.length, 0);
});

test('Ein bereits durch Zeitablauf abgeschlossener Versuch wird nicht nachträglich abgebrochen', async () => {
  const f = fixture();
  const item = f.setup();
  item.clock.start();
  f.advance(3000);
  f.tick();
  const navigation = new f.env.trainer.ExamNavigation(item.current);
  /** Bildet den Austausch im simulierten Browserzustand ab. */
  f.env.scope.location.replace = () => assert.fail('Ein abgeschlossenes Ergebnis muss sichtbar bleiben.');
  const pending = navigation.abort();
  f.advance(45 * 60_000);
  f.tick();
  f.confirmation.settle(true);
  assert.equal(await pending, false);
  assert.equal(item.current.state.finished, true);
  assert.equal(f.scores.length, 1);
  assert.equal(item.current.readMeta().finished, true);
});
