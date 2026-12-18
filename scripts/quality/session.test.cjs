/* scripts/quality/session.test.cjs */

/**
 * @file Regressionstests für Lernzustand und Sicherungen.
 * @description Prüft Speicherschlüssel, Testisolation und validierten Import ohne Browserabhängigkeit.
 * @author Benjamin Bennewitz [B²]
 */
const { test } = require('node:test');

test('Themen-Direktlinks behalten den gemeinsamen Lernstand und setzen keine Prüfungsfilter', () => {
  const fixtures = require('./learning-fixtures.cjs');
  const assert = require('node:assert/strict');
  const env = fixtures.environment();
  const topic = fixtures.session(env, '?mode=all&run=beispiel-eins&thema=Verhalten');
  const all = fixtures.session(env, '?mode=all&run=beispiel-eins');
  const exam = fixtures.session(env, '?mode=exam34&thema=Verhalten');
  assert.equal(topic.state.category, 'Verhalten');
  assert.equal(topic.answerKey, all.answerKey);
  assert.equal(topic.questions.length, all.questions.length);
  assert.equal(exam.state.category, 'all');
  assert.equal(fixtures.session(env, '?mode=all&thema=Unbekannt').state.category, 'all');
});

test('Gesamtpool mischt pro Lauf und behält die Reihenfolge beim Fortsetzen', () => {
  const fixtures = require('./learning-fixtures.cjs');
  const env = fixtures.environment();
  const first = fixtures.session(env, '?mode=all&run=beispiel-eins');
  const resumed = fixtures.session(env, '?mode=all&run=beispiel-eins');
  const next = fixtures.session(env, '?mode=all&run=beispiel-zwei');
  /** Reduziert den Vergleich auf stabile Kennungen. */
  const ids = value => Array.from(value.questions, question => question.id);
  require('node:assert/strict').deepEqual(ids(first), ids(resumed));
  require('node:assert/strict').notDeepEqual(ids(first), ids(next));
  require('node:assert/strict').deepEqual([...ids(first)].sort(), [...ids(next)].sort());
});
const assert = require('node:assert/strict');
const { environment, session, save, plain } = require('./learning-fixtures.cjs');

test('Ein neuer Themenstart erbt keine Position aus einem anderen gemeinsamen Lernlauf', () => {
  const env = environment();
  const links = 'mode=all&thema=Verhalten';
  const uid = 'legacy-1';
  const old = session(env, links + '&run=alter-lauf');
  /** Liefert das Thema für den Filtertest. */
  const topic = question => env.scope.LHUNDG_CORE.learningTopics(question).includes('Verhalten');
  const stateQuestions = old.questions.filter(topic);
  old.state.items = stateQuestions;
  old.state.index = stateQuestions.findIndex(question => question.uid === uid);
  assert(old.state.index >= 0);
  old.persist();

  const current = session(env, links + '&run=neuer-lauf');
  const same = session(env, links + '&run=alter-lauf');
  assert.equal(current.state.index, 0);
  assert.equal(same.questions.filter(topic)[same.state.index].uid, uid);
  assert.equal(current.metaKey, old.metaKey);
  assert.equal(current.answerKey, old.answerKey);
});

test('Alle Fragen startet bei Frage eins und Weiterlernen stellt den gespeicherten Lauf wieder her', () => {
  const env = environment(['data', 'essen', 'core', 'profiles', 'session', 'insights']);
  const old = session(env, '?mode=all&run=alter-lauf');
  old.state.index = 242;
  const question = old.questions[old.state.index];
  old.state.answers.set(question.id, new Set(question.correct));
  old.state.bookmarks.add(question.id);
  old.persist();
  rememberCatalogue(env, old);

  const fresh = session(env, '?mode=all');
  assert.equal(fresh.state.index, 0);
  assert.notEqual(fresh.learningRun, old.learningRun);
  assert(fresh.state.answers.has(question.id));
  assert(fresh.state.bookmarks.has(question.id));

  for (const link of ['?mode=all&run=alter-lauf', '?mode=all&fortsetzen=1', '']) {
    const resumed = session(env, link);
    assert.equal(resumed.learningRun, old.learningRun);
    assert.equal(resumed.state.index, old.state.index);
    assert.equal(resumed.questions[resumed.state.index].id, question.id);
  }
});

test('Alle Kataloge behalten ihre Antwort- und Metadatenschlüssel', () => {
  const env = environment(); // Frischer VM-Kontext mit getrennten Speicherersatzobjekten je Test.

  // Unveränderte historische Antwortschlüssel in derselben Reihenfolge wie die Katalogprofile.
  const keys = [
    'lhundg-answers-all-v1',
    'lhundg-answers-mg-v1',
    'lhundg-answers-v1',
    'lhundg-answers-rhein97-v1',
    'lhundg-answers-koeln-v1',
    'lhundg-answers-kammer197-v1'
  ];

  // Jeder Katalog besitzt einen eigenen dauerhaften Antwort- und Metadatenbereich.
  ['all', 'mg', 'legacy203', 'rhein97', 'koeln', 'kammer197'].forEach((mode, index) => {
    const current = session(env, `mode=${mode}`); // Reales Profil mit seinem unveränderten Speicherschlüssel.

    assert.equal(current.answerKey, keys[index]);
    assert.equal(current.metaKey, `lhundg-meta-${mode}-v2`);
    assert.equal(current.kind, 'localStorage');
  });
});

test('Gesamtpool übernimmt alte Basispool-Antworten nur ohne eigenen Lernstand', () => {
  const env = environment(); // Frischer VM-Kontext mit getrennten Speicherersatzobjekten je Test.

  save(env.scope.localStorage, 'lhundg-answers-mg-v1', { 1: ['A'] });

  assert.deepEqual(plain(session(env).serializeAnswers()), { 1: ['A'] });
  // Auch ein absichtlich leerer eigener Stand verhindert die erneute Übernahme alter Antworten.
  save(env.scope.localStorage, 'lhundg-answers-all-v1', {});

  assert.deepEqual(plain(session(env).serializeAnswers()), {});
});

test('Bewertungen werden nur für dieselbe Auswahl, bekannte Merker und Positionen wiederhergestellt', () => {
  const env = environment(); // Frischer VM-Kontext mit getrennten Speicherersatzobjekten je Test.
  const uid = env.scope.LHUNDG_DATA.legacy203[1].uid; // Zweite Katalogfrage als wiederherzustellende Leseposition.

  save(env.scope.localStorage, 'lhundg-answers-v1', { 1: ['A', 'B'], 2: ['C'] });
  save(env.scope.localStorage, 'lhundg-meta-legacy203-v2', {
    checked: { 1: 'A|B', 2: 'A' },
    bookmarks: [1, 999999],
    position: uid,
    view: 'list'
  });

  const current = session(env, 'mode=legacy203'); // Aktiver Katalog mit dauerhaftem Lernstand.

  assert.equal(current.state.checked.get(1), 'A|B');
  assert.equal(current.state.checked.has(2), false);
  assert.deepEqual([...current.state.bookmarks], [1]);
  assert.equal(current.state.index, 1);
  assert.equal(current.state.view, 'list');
});

test('Jedes Prüfungsprofil sichert ausschließlich sitzungsbezogen und erhält seine Testfolge', () => {
  const env = environment(); // Frischer VM-Kontext mit getrennten Speicherersatzobjekten je Test.

  // Alle Prüfungsprofile müssen ihre Auswahl ausschließlich im Sitzungsspeicher ablegen.
  for (const mode of ['exam34', 'mgexam', 'essenexam']) {
    const current = session(env, `mode=${mode}`); // Reales Profil mit seinem unveränderten Speicherschlüssel.
    const ids = current.questions.map(question => question.id).join(','); // Die Reihenfolge wird über die URL wiederhergestellt.
    const restored = session(env, `mode=${mode}&ids=${ids}`); // Zweiter Aufruf derselben Testfolge.

    assert.equal(restored.answerKey, current.answerKey);
    assert.equal(current.kind, 'sessionStorage');

    // Das historische MG-Präfix lautet exam und muss für vorhandene Sitzungen erhalten bleiben.
    const metaMode = mode === 'mgexam' ? 'exam' : mode; // Historisches Metadatenpräfix; MG-Simulationen verwenden weiterhin exam.

    assert(current.metaKey.startsWith(`lhundg-${metaMode}-meta-v2:`));
    current.persist();
  }

  assert.equal(env.scope.localStorage.values.size, 0);
});

test('Ungültige und doppelte Test-IDs werden vollständig durch eine eindeutige Auswahl ersetzt', () => {
  const env = environment(); // Frischer VM-Kontext mit getrennten Speicherersatzobjekten je Test.

  // Zu kurze, doppelte und unbekannte ID-Folgen dürfen keine unvollständige Prüfung erzeugen.
  for (const ids of ['1,2', Array(34).fill(1).join(','), Array(34).fill(999999).join(',')]) {
    const current = session(env, `mode=exam34&ids=${ids}`); // Ungültige Parameter lösen eine vollständige Neuauswahl aus.

    assert.equal(current.questions.length, 34);
    assert.equal(new Set(current.questions.map(question => question.id)).size, 34);
    assert(current.questions.every(question => env.scope.LHUNDG_DATA.legacy203.includes(question)));
  }
});

test('Ein laufender Test zeigt keine gespeicherten Bewertungen vor dem Abschluss', () => {
  const env = environment(); // Frischer VM-Kontext mit getrennten Speicherersatzobjekten je Test.
  const current = session(env, 'mode=exam34'); // Sitzung mit zufällig bestimmter 34er-Testfolge.
  const question = current.questions[0]; // Eine einzige beantwortete Frage genügt für den Wiederherstellungstest.
  const query = `mode=exam34&ids=${current.questions.map(item => item.id).join(',')}`; // Identische Auswahl vor und nach Abschluss.

  current.state.answers.set(question.id, new Set(question.correct));
  current.state.checked.set(question.id, current.signature(question));
  current.persist();

  assert.equal(session(env, query).state.checked.size, 0);
  current.state.finished = true; // Erst der abgeschlossene Test darf seine gespeicherten Bewertungen zeigen.
  current.persist();

  assert.equal(session(env, query).state.checked.size, 1);
});

test('Gesperrter Speicher unterbricht Lernen nicht und meldet sich nur einmal', () => {
  const env = environment(); // Frischer VM-Kontext mit getrennten Speicherersatzobjekten je Test.

  /** Liest aus dem isolierten Testbestand. */
  env.scope.localStorage.getItem = () => {
    throw new Error('blocked');
  }; // Simuliert verweigerten Browserzugriff.
  /** Hält Schreibzugriffe im lokalen Testbestand. */
  env.scope.localStorage.setItem = () => {
    throw new Error('blocked');
  };

  const current = session(env); // Lernen muss trotz gesperrtem Speicher weiterlaufen.

  current.state.answers.set(1, new Set(['A']));
  current.persist(); // Erster Speicherfehler meldet die Warnung.
  current.persist(); // Wiederholter Fehler darf keine zweite identische Meldung erzeugen.

  assert.equal(current.state.answers.get(1).has('A'), true);
  assert.equal(env.messages.length, 1);
  assert.equal(env.messages[0][1].key, 'storage-failed');
});

test('Ungültiger Import wird vor jeder Speicheränderung verworfen', async () => {
  const env = environment(); // Frischer VM-Kontext mit getrennten Speicherersatzobjekten je Test.
  const progress = new env.trainer.Progress(session(env), {}); // Importvalidierung benötigt keine echte DOM-Ansicht.
  // Ein gültiger erster Katalog darf bei ungültigem zweitem Katalog noch nicht gespeichert werden.
  // Gültiger erster und ungültiger zweiter Importkatalog zur Prüfung atomarer Validierung.
  const data = {
    format: 'lhundg-learning',
    version: 1,
    catalogues: {
      legacy203: { answers: { 1: ['A'] }, bookmarks: [] },
      koeln: { answers: { 999999: ['X'] }, bookmarks: [] }
    }
  };

  await assert.rejects(
    progress.readFile({
      size: 100,
      /** Extrahiert den für den Vergleich relevanten Text. */ text: async () => JSON.stringify(data)
    }),
    /ungültige/
  );
  await assert.rejects(
    progress.readFile({
      size: 4,
      /** Extrahiert den für den Vergleich relevanten Text. */ text: async () => 'null'
    }),
    /unterstützte/
  );

  assert.equal(env.scope.localStorage.values.size, 0);
});

test('Import ersetzt gleiche Antworten, vereinigt Merker und setzt Bewertungen zurück', () => {
  const env = environment(); // Frischer VM-Kontext mit getrennten Speicherersatzobjekten je Test.
  const current = session(env, 'mode=legacy203'); // Aktiver Katalog mit dauerhaftem Lernstand.

  save(env.scope.localStorage, current.answerKey, { 1: ['A'], 2: ['B'] });
  save(env.scope.localStorage, current.metaKey, { checked: { 1: 'A' }, bookmarks: [2], view: 'list' });

  const progress = new env.trainer.Progress(current, {}); // Prüft den echten Import-/Exportdienst ohne Rendering.

  progress.merge(
    progress.validateCatalogue('legacy203', current.config, { answers: { 1: ['C'] }, bookmarks: [1] })
  );

  assert.deepEqual(plain(current.serializeAnswers()), { 1: ['C'], 2: ['B'] });
  assert.deepEqual([...current.state.bookmarks], [2, 1]);

  const meta = JSON.parse(env.scope.localStorage.getItem(current.metaKey)); // Kontrolliert den gespeicherten Zustand nach dem Merge.

  assert.deepEqual(meta.checked, {});
  assert.equal(meta.view, 'list');
});

test('Export schließt Prüfungsdaten aus und nutzt bei Speichersperren den aktiven Zustand', () => {
  const env = environment(); // Frischer VM-Kontext mit getrennten Speicherersatzobjekten je Test.
  const current = session(env, 'mode=legacy203'); // Aktiver Katalog mit dauerhaftem Lernstand.

  current.state.answers.set(1, new Set(['B']));

  const progress = new env.trainer.Progress(current, {}); // Prüft den echten Import-/Exportdienst ohne Rendering.

  // Der Export muss bei tatsächlich blockiertem Lesen den aktiven Lernstand weiter bereitstellen.
  /** Liest aus dem isolierten Testbestand. */
  env.scope.localStorage.getItem = () => {
    throw new Error('blocked');
  }; // Simuliert verweigerten Browserzugriff.

  const data = progress.collectCatalogues(); // Ausschließlich dauerhafte Kataloge gehören in die Sicherung.

  assert.equal(current.storageFailed, true);
  assert.deepEqual(plain(data.legacy203.answers), { 1: ['B'] });
  assert.deepEqual(Object.keys(data), ['all', 'mg', 'legacy203', 'rhein97', 'koeln', 'kammer197']);
});

test('Katalogauswertung zählt offene Fragen, zeigt Lösungen aber nur für vollständige Antworten', () => {
  const env = environment(['data', 'essen', 'core', 'profiles', 'session', 'results']);
  const current = session(env);
  const answered = current.questions.find(question => question.type !== 'mapping');
  const partial = current.questions.find(
    question => question.type === 'mapping' && question.mappingKeys.length > 1
  );
  const open = current.questions.find(question => question !== answered && question !== partial);
  current.state.answers.set(answered.id, new Set(answered.correct));
  current.state.answers.set(partial.id, new Set([partial.correct[0]]));

  const results = new env.trainer.Results(current, {
    /** Ersetzt die Darstellung durch eine im Test beobachtbare Aktion. */ render() {}
  });
  const chosen = results.questionsToEvaluate(false);
  results.markEvaluated(chosen);
  const score = results.calculate(chosen);
  assert.equal(score.total, current.questions.length);
  assert.equal(score.correct, 1);
  assert.deepEqual([...current.state.checked.keys()], [answered.id]);

  /* Simuliert alte Lernstände mit irrtümlich gespeicherten Bewertungen. */
  current.state.checked.set(open.id, '');
  current.state.checked.set(partial.id, current.signature(partial));
  current.persist();
  const restored = session(env);
  assert.deepEqual([...restored.state.checked.keys()], [answered.id]);
  assert.equal(restored.signature(partial), current.signature(partial));
});

/** @param {object} env Testumgebung. @param {object} current Sitzung. @returns {void} Speichert die echte Katalogübersicht. */
function rememberCatalogue(env, current) {
  const fields = {};
  env.scope.document = {
    /** Löst IDs gegen die Testelemente auf. */ getElementById: () => ({
      hidden: false,
      /** Löst den im Test benötigten Selektor ohne Browser auf. */
      querySelector: selector => (fields[selector] ||= {})
    })
  };
  env.trainer.Insights.refresh(current);
}

test('Ohne Modus stellt Weiterlernen den letzten Katalog samt Position, Antworten und URL wieder her', () => {
  const env = environment(['data', 'essen', 'core', 'profiles', 'session', 'insights']);
  const previous = session(env, 'mode=rhein97');
  previous.state.index = 12;
  const question = previous.questions[0];
  previous.state.answers.set(question.id, new Set(question.correct));
  previous.persist();
  rememberCatalogue(env, previous);
  let restoredUrl;
  /** Simuliert die Aktualisierung des aktuellen Verlaufseintrags. */
  env.scope.history.replaceState = (state, title, url) => {
    restoredUrl = url;
  };
  const resumed = session(env);
  assert.equal(resumed.mode, 'rhein97');
  assert.equal(resumed.questions.length, 97);
  assert.equal(resumed.state.index, 12);
  assert.deepEqual([...resumed.state.answers.get(question.id)], [...question.correct]);
  assert.equal(restoredUrl.searchParams.get('mode'), 'rhein97');
  assert.equal(resumed.params.get('mode'), 'rhein97');
});

test('Eine ausdrückliche Katalogwahl einschließlich Alle Quellen hat Vorrang', () => {
  const env = environment(['data', 'essen', 'core', 'profiles', 'session', 'insights', 'controller']);
  rememberCatalogue(env, session(env, 'mode=rhein97'));
  assert.equal(session(env, 'mode=all').mode, 'all');
  assert.equal(session(env, 'mode=koeln').mode, 'koeln');
  assert.equal(session(env, 'mode=unbekannt').mode, 'all');
});

test('Öffentliche Einstiege bieten den Themenpool und Simulationen statt einzelner Quellkataloge', () => {
  const env = environment(['data', 'essen', 'core', 'profiles', 'session', 'insights']);
  rememberCatalogue(env, session(env, 'mode=kammer197'));
  for (const mode of ['kammer197', 'legacy203', 'rhein97', 'koeln', 'mg', 'regional-aachen']) {
    const current = new env.trainer.Session(new URLSearchParams(`mode=${mode}`));
    assert.equal(current.mode, 'all');
    assert.equal(current.params.get('mode'), 'all');
    assert.equal(current.state.index, 0);
  }
  assert.equal(new env.trainer.Session(new URLSearchParams()).mode, 'all');
  assert(new env.trainer.Session(new URLSearchParams('mode=exam11')).isExam);
  assert(new env.trainer.Session(new URLSearchParams('mode=exam34')).isExam);
});

test('Wiederaufnahme bleibt pro Person getrennt und übernimmt keine fremde Katalogwahl', () => {
  const env = environment(['data', 'essen', 'core', 'profiles', 'session', 'insights']);
  let active = 'person-a';
  env.scope.LHUNDG_LEARNERS = {
    /** Gibt das im Szenario aktive Profil zurück. */
    current: () => ({ id: active, generation: 'v1' }),
    /** Prüft die Existenz im lokalen Testbestand. */ has: () => true,
    /** Erzeugt den Speicherschlüssel für den simulierten Profilkontext. */
    key: (base, id = active) => `lhundg-person:${id}:${base}`
  };
  rememberCatalogue(env, session(env, 'mode=rhein97'));
  active = 'person-b';
  assert.equal(session(env).mode, 'all');
  rememberCatalogue(env, session(env, 'mode=koeln'));
  active = 'person-a';
  assert.equal(session(env).mode, 'rhein97');
  active = 'person-b';
  assert.equal(session(env).mode, 'koeln');
});

test('Simulationen überschreiben keinen Lernkatalog und werden nicht aus Übersichten gestartet', () => {
  const env = environment(['data', 'essen', 'core', 'profiles', 'session', 'insights']);
  rememberCatalogue(env, session(env, 'mode=rhein97'));
  const before = env.scope.localStorage.getItem('lhundg-overview-v1');
  const exam = session(env, 'mode=exam34');
  rememberCatalogue(env, exam);
  exam.persist();
  assert.equal(env.scope.localStorage.getItem('lhundg-overview-v1'), before);
  assert.equal(session(env).mode, 'rhein97');
  for (const value of [
    { version: 1, mode: 'exam34', total: 203 },
    { version: 1, mode: 'rhein97', total: 400 },
    { version: 1, mode: 'constructor', total: 97 }
  ]) {
    save(env.scope.localStorage, 'lhundg-overview-v1', value);
    assert.equal(session(env).mode, 'all');
  }
});

test('Ältere Gesamtpool-Sicherungen behalten aktive Antworten trotz pausierter Kammerfragen', () => {
  const env = environment();
  const current = session(env, 'mode=all');
  const progress = new env.trainer.Progress(current, {});
  const result = progress.validateCatalogue('all', current.config, {
    answers: { 1: ['A'], 3158: ['B'], 3173: ['C'] },
    bookmarks: [1, 3158, 3173]
  });
  assert.deepEqual([...result.answers.keys()], [1]);
  assert.deepEqual(plain(result.bookmarks), [1]);
  assert.throws(
    () =>
      progress.validateCatalogue('all', current.config, {
        answers: { 999999: ['A'] },
        bookmarks: []
      }),
    /ungültige Antworten oder Fragen/
  );
});
