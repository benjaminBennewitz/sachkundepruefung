/* scripts/quality/review-completion.test.cjs */

const { test, assert, setup, catalogueEnd } = require('./review-setup.cjs');

/** Prüft beide Darstellungen und die vollständige Merkmalliste unabhängig vom Viewport. */
test('Einreihige Schaubilder haben in beiden Layouts deckungsgleiche Merkmale', () => {
  const env = setup();
  for (const id of [2005, 1013, 2002]) {
    const featureCount = id === 2002 ? 6 : 5;
    const question = env.scope.LHUNDG_QUESTIONS.find(item => item.id === id);
    const card = env.view.cards.render(question);
    const source = question.images[0];
    const wide = env.scope.LHUNDG_IMAGE_WIDE[source];
    assert.ok(wide);
    assert.equal(source.split('#')[0], wide, 'Beide Layouts teilen dieselbe SVG-Datei');
    assert.ok(require('node:fs').existsSync(require('node:path').resolve(__dirname, '../..', wide)));
    const picture = card.querySelector('picture');
    assert.equal(picture.querySelector('source').srcset, `${wide}?v=28`);
    const features = env.scope.LHUNDG_IMAGE_FEATURES;
    assert.equal(features[source].length, featureCount);
    assert.equal(features[wide].length, featureCount);
    assert.deepEqual(
      features[source].map(item => item[4]),
      features[wide].map(item => item[4])
    );
    const overlays = card.querySelector('.feature-plate').querySelectorAll('svg');
    assert.equal(overlays.length, 2);
    assert.equal(card.querySelector('.feature-list').querySelectorAll('li').length, featureCount);
    for (const overlay of overlays) {
      assert.equal(overlay.querySelectorAll('g').length, id === 2002 ? 24 : featureCount);
      if (id === 2002) {
        assert.equal(overlay.querySelectorAll('text').filter(node => node.textContent).length, 6);
        assert.equal(features[source].filter(item => item[5]?.length === 3).length, 6);
        assert.equal(features[wide].filter(item => item[5]?.length === 3).length, 6);
      }
    }
    assert.ok(env.scope.LHUNDG_EXPLANATIONS[question.uid]?.text);
  }
});

test('Der Bilddialog übernimmt den Merkmalszustand, gibt aber im laufenden Test keine Lösung frei', () => {
  for (const mode of ['', '?mode=exam34']) {
    const env = setup(mode);
    /** Liefert die für den Test gewählte Medienbedingung. */
    env.scope.matchMedia = () => ({ matches: true });
    const question = env.scope.LHUNDG_QUESTIONS.find(item => item.id === 2005);
    let modal;
    /** Ersetzt den gemeinsamen Dialog für den aktuellen Testfall. */
    env.scope.LHUNDG_UI.modal = options => {
      modal = options;
      return Promise.resolve('close');
    };
    const images = env.view.cards.createImages(question);
    const toggle = images.querySelector('.feature-toggle');
    const zoom = images.querySelector('.image-zoom');
    if (!mode) toggle.click();
    zoom.click();
    assert.equal(modal.returnFocus, zoom);
    assert.equal(modal.closeButton, true);
    const dialogToggle = modal.content.querySelector('.feature-toggle');
    assert.equal(dialogToggle.hidden, Boolean(mode));
    assert.equal(dialogToggle.getAttribute('aria-expanded'), mode ? 'false' : 'true');
    const detail = modal.content.querySelector('.image-detail-zoom');
    detail.click();
    assert.equal(detail.getAttribute('aria-pressed'), 'true');
    assert.equal(modal.content.querySelector('.image-zoom-scroll').classList.contains('is-enlarged'), true);
    detail.click();
    assert.equal(detail.getAttribute('aria-pressed'), 'false');
    assert.equal(env.session.state.answers.size, 0);
  }
});

test('Alle Testprofile bieten auf der letzten Frage die aktive Auswertung statt Weiter', () => {
  for (const mode of ['exam34', 'mgexam', 'essenexam']) {
    const env = setup(`mode=${mode}`);
    const { state, questions } = env.session;
    state.items = questions;
    for (const pageSize of [1, 8]) {
      /** Legt die Anzahl sichtbarer Einträge für den Test fest. */
      env.view.pageSize = () => pageSize;
      state.index = Math.floor((questions.length - 1) / pageSize) * pageSize;
      env.view.filters.updatePagination();
      assert.equal(env.get('next').textContent, 'Test auswerten', mode);
      assert.equal(env.get('next').disabled, false, mode);
      state.index = 0;
      env.view.filters.updatePagination();
      assert.equal(env.get('next').textContent, 'Weiter', mode);
    }
  }
});

test('Abgeschlossene Tests und bloße Filterenden bleiben normale Navigation', () => {
  for (const mode of ['', 'mode=exam34']) {
    const env = setup(mode);
    const { state, questions } = env.session;
    state.items = questions.slice(0, 2);
    state.index = 1;
    assert.equal(env.view.filters.canCompleteExam(), false);
    state.items = questions;
    state.index = questions.length - 1;
    state.finished = true;
    if (!env.session.isExam) state.status = 'bookmarked';
    env.view.filters.updatePagination();
    assert.equal(env.get('next').textContent, 'Weiter');
    assert.equal(env.get('next').disabled, true);
  }
});

test('Weiter auf der letzten Testfrage ruft die bestehende Gesamtauswertung auf', () => {
  const env = setup('mode=exam34');
  const calls = [];
  /** Simuliert einen einzelnen Navigationsschritt. */
  env.view.step = direction => calls.push(['step', direction]);
  const controller = Object.create(env.trainer.Controller.prototype);
  Object.assign(controller, {
    session: env.session,
    view: env.view,
    dom: env.trainer.dom,
    results: {
      /** Löst die Bewertung für die vorbereitete Antwort aus. */ evaluate: intermediate =>
        calls.push(['evaluate', intermediate])
    }
  });
  controller.bindNavigation();
  env.session.state.items = env.session.questions;
  env.session.state.index = 0;
  env.get('next').events.click();
  env.session.state.index = env.session.questions.length - 1;
  env.get('next').events.click();
  assert.deepEqual(calls, [
    ['step', 1],
    ['evaluate', false]
  ]);
});

/** Prüft die sichtbaren Buchstaben unabhängig vom Lern- oder Testlauf. */
test('Antwortbuchstaben bleiben in Lern- und Testläufen alphabetisch', () => {
  for (const mode of ['?mode=all&run=alphabet', '?mode=exam34']) {
    const env = setup(mode);
    const source = env.scope.LHUNDG_QUESTIONS.find(question => question.id === 56);
    const question = { ...source, options: ['D', 'B', 'A', 'C'] };
    const grid = env.view.cards.createAnswerGrid(question);
    const options = grid.querySelectorAll('.answer-option');
    assert.deepEqual(
      options.map(option => option.querySelector('input').value),
      ['A', 'B', 'C', 'D']
    );
    assert.deepEqual(
      options.map(option => option.querySelector('.answer-letter').textContent),
      ['A', 'B', 'C', 'D']
    );
    assert.deepEqual(question.options, ['D', 'B', 'A', 'C']);
  }
});

test('Katalogabschluss erscheint im vollständigen Thema und in der letzten Listenansicht, nicht bei Such- oder Statusfiltern', () => {
  const env = catalogueEnd();
  const { state } = env.session;
  for (const pageSize of [1, 8]) {
    /** Legt die Anzahl sichtbarer Einträge für den Test fest. */
    env.view.pageSize = () => pageSize;
    state.index = Math.floor((env.questions.length - 1) / pageSize) * pageSize;
    env.view.filters.updatePagination();
    assert.equal(env.get('next').textContent, 'Lernstand ansehen');
    assert.equal(env.get('next').disabled, false);
    state.search = 'hund';
    assert.equal(env.view.filters.canCompleteCatalogue(), false);
    state.search = '';
    for (const status of ['bookmarked', 'open', 'answered', 'wrong']) {
      state.status = status;
      assert.equal(env.view.filters.canCompleteCatalogue(), false);
    }
    state.status = 'all';
    env.review.active = true;
    assert.equal(env.view.filters.canCompleteCatalogue(), false);
    env.review.active = false;
    state.index = 0;
    assert.equal(env.view.filters.canCompleteCatalogue(), false);
  }
});

test('Katalogabschluss bewertet nichts automatisch und prüft auf Wunsch nur vollständige ungeprüfte Themenantworten', () => {
  const env = catalogueEnd();
  const { session, questions, view, results } = env;
  const { state } = session;
  const [right, wrong, pending] = questions;
  const outside = session.questions.find(q => !questions.includes(q));
  state.answers.set(right.id, new Set(right.correct));
  state.checked.set(right.id, session.signature(right));
  const incorrect = Object.keys(wrong.answers).filter(key => !wrong.correct.includes(key));
  assert(incorrect.length);
  // Für die Prüfung wird eine vollständige, aber falsche Auswahl benötigt.
  state.answers.set(wrong.id, new Set(wrong.singleChoice ? [incorrect[0]] : Object.keys(wrong.answers)));
  state.checked.set(wrong.id, session.signature(wrong));
  state.answers.set(pending.id, new Set(pending.correct));
  state.answers.set(outside.id, new Set(outside.correct));
  assert(env.scope.LHUNDG_CORE.complete(wrong, state.answers.get(wrong.id)));
  assert(!env.scope.LHUNDG_CORE.exact(state.answers.get(wrong.id), wrong.correct));
  results.showCatalogueEnd();
  const panel = env.get('result');
  /** Fasst den Testzustand in vergleichbaren Zählern zusammen. */
  const counts = () =>
    panel.querySelectorAll('.result-stat').map(stat => Number(stat.children[0].textContent));
  assert.deepEqual(counts(), [1, 1, 1, questions.length - 3]);
  assert.equal(state.checked.size, 2);
  assert.equal(panel.hidden, false);
  assert.equal(panel.focused, true);
  panel
    .querySelectorAll('button')
    .find(button => button.textContent.startsWith('Antworten auswerten'))
    .click();
  assert.equal(state.checked.get(pending.id), session.signature(pending));
  assert.equal(state.checked.has(outside.id), false);
  assert.equal(state.checked.size, 3);
  assert.deepEqual(counts(), [2, 1, 0, questions.length - 3]);
  let destination;
  /** Simuliert den Sprung zur gewählten Frage. */
  view.goTo = (id, options) => {
    destination = { id, options };
  };
  panel
    .querySelectorAll('button')
    .find(button => button.textContent.startsWith('Offene Fragen'))
    .click();
  assert.equal(destination.id, questions[3].id);
  assert.equal(destination.options.keepFilters, true);
  let selected;
  /** Ersetzt das Öffnen des Konfigurators im Navigationstest. */
  env.trainer.openFreeExamConfigurator = (origin, topic) => {
    selected = { origin, topic };
  };
  const practice = panel
    .querySelectorAll('button')
    .find(button => button.textContent === 'Wissen im Übungstest prüfen');
  practice.click();
  assert.equal(selected.topic, 'Recht');
  assert.equal(selected.origin, practice);
  panel
    .querySelectorAll('button')
    .find(button => button.textContent === 'Zur letzten Fragenseite')
    .click();
  assert.equal(panel.hidden, true);
  assert.equal(env.get('next').focused, true);
});

test('Gezielte Fehlerrunde übernimmt nur Fehler des gewählten Themenkatalogs', () => {
  const env = catalogueEnd();
  const { session, questions } = env;
  /** Erzeugt eine gezielt falsche Auswahl für die Wiederholung. */
  const wrongAnswer = question =>
    question.singleChoice
      ? [Object.keys(question.answers).find(key => !question.correct.includes(key))]
      : Object.keys(question.answers);
  const candidates = session.questions.filter(
    q => !q.mapping && Object.keys(q.answers).some(key => !q.correct.includes(key))
  );
  const inside = candidates.find(q => questions.includes(q));
  const outside = candidates.find(q => !questions.includes(q));
  for (const q of [inside, outside]) {
    session.state.answers.set(q.id, new Set(wrongAnswer(q)));
    session.state.checked.set(q.id, session.signature(q));
    assert(env.review.isError(q));
  }
  env.review.start('Recht');
  assert.deepEqual(
    Array.from(env.review.questions, q => q.id),
    [inside.id]
  );
  assert.equal(session.state.category, 'Recht');
  env.review.finish();
  assert.equal(session.state.category, 'Recht');
  assert.equal(env.review.isError(outside), true);
});

test('Weiter am Themenende öffnet den Lernabschluss statt einer Gesamtwertung', () => {
  const env = catalogueEnd();
  const calls = [];
  /** Simuliert einen einzelnen Navigationsschritt. */
  env.view.step = direction => calls.push(direction);
  const controller = Object.create(env.trainer.Controller.prototype);
  Object.assign(controller, {
    session: env.session,
    view: env.view,
    dom: env.trainer.dom,
    results: {
      /** Simuliert den Abschluss des Katalogs. */ showCatalogueEnd: () => calls.push('Abschluss'),
      /** Löst die Bewertung für die vorbereitete Antwort aus. */ evaluate: () =>
        assert.fail('Keine Gesamtwertung')
    }
  });
  controller.bindNavigation();
  env.session.state.index = 0;
  env.get('next').events.click();
  env.session.state.index = env.questions.length - 1;
  env.get('next').events.click();
  assert.deepEqual(calls, [1, 'Abschluss']);
});
