/* scripts/quality/explanations.test.cjs */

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
  const env = environment(['data', 'essen', 'core', 'profiles', 'session', 'regional-packs', 'explanations', 'question-feedback', 'foundations']);
  const current = session(env, query || '?mode=mg');
  env.trainer.dom = { node: (tag, textContent, className) => ({ tag, textContent, className }) };
  const feedbackNode = {
    children: [],
    set textContent(text) { this.children = [text]; },
    get textContent() { return this.children.map(node => typeof node === 'string' ? node : node.textContent).join(''); },
    append(node) { this.children.push(node); }
  };
  const fields = {
    '.status-pill': {}, '.question-check': {}, '.feedback': feedbackNode, '.answer-solution': {},
    '.question-explanation': { hidden: true, open: false }
  };
  const classes = new Set();
  const card = {
    querySelector: name => fields[name],
    querySelectorAll: () => [],
    classList: { toggle: (name, active) => active ? classes.add(name) : classes.delete(name) }
  };
  return { ...env, current, fields, classes, card, feedback: new env.trainer.QuestionFeedback(current) };
}

test('Erklärungen und Quellenlösung erscheinen erst nach ausdrücklicher Prüfung', () => {
  const env = setup();
  const question = env.current.questions[1];
  env.current.state.answers.set(question.id, new Set(['B']));
  env.feedback.update(question, env.card);
  assert.equal(env.fields['.question-explanation'].hidden, true);
  assert.equal(env.fields['.feedback'].hidden, true);
  env.current.state.checked.set(question.id, env.current.signature(question));
  env.feedback.update(question, env.card);
  assert.equal(env.fields['.question-explanation'].hidden, false);
  assert.equal(env.classes.has('correct'), true);
  assert.equal(env.fields['.feedback'].textContent, 'Richtig!');
});

test('Antwortänderung verwirft und schließt den bisherigen Lernhinweis', () => {
  const env = setup();
  const question = env.current.questions[1];
  env.current.state.answers.set(question.id, new Set(['B', 'C']));
  env.current.state.checked.set(question.id, env.current.signature(question));
  env.feedback.update(question, env.card);
  assert.equal(env.classes.has('wrong'), true);
  assert.match(env.fields['.answer-solution'].textContent, /Lösung:\nB:/);
  env.fields['.question-explanation'].open = true;
  env.current.state.checked.delete(question.id);
  env.feedback.update(question, env.card);
  assert.equal(env.fields['.question-explanation'].hidden, true);
  assert.equal(env.fields['.question-explanation'].open, false);
});

test('Laufende Tests geben auch bei vorhandenem Bewertungszustand keine Erklärung frei', () => {
  const env = setup('mode=exam34');
  const question = env.current.questions[0];
  env.current.state.answers.set(question.id, new Set(question.correct));
  env.current.state.checked.set(question.id, env.current.signature(question));
  env.feedback.update(question, env.card);
  assert.equal(env.fields['.question-explanation'].hidden, true);
  assert.equal(env.fields['.feedback'].hidden, true);
  env.current.state.finished = true;
  env.feedback.update(question, env.card);
  assert.equal(env.fields['.question-explanation'].hidden, false);
  assert.equal(env.fields['.feedback'].hidden, false);
});

test('Alle Erklärungen sind an vorhandene Original-UIDs gebunden und ändern keine Lösungen', () => {
  const env = setup();
  const before = JSON.stringify(env.scope.LHUNDG_QUESTIONS);
  const entries = Object.entries(env.scope.LHUNDG_EXPLANATIONS);
  const known = [...env.scope.LHUNDG_QUESTIONS, ...env.scope.LHUNDG_REGIONAL_PACKS.questions];
  for (const [uid, entry] of entries) {
    const question = known.find(item => item.uid === uid);
    assert.ok(question, uid);
    assert.ok(entry.text.length > 0);
    if (entry.extra && !question.requiresVisual) assert.ok(entry.sourceUrl || entry.references?.length, `Zusatzwissen ohne Quelle: ${uid}`);
    if (entry.sourceUrl) assert.equal(new URL(entry.sourceUrl).protocol, 'https:');
    for (const reference of entry.references || []) {
      assert.equal(new URL(reference.url).protocol, 'https:');
      assert.ok(reference.label.length > 0);
    }
    env.feedback.feedbackText(question, new Set(question.correct));
  }
  assert.equal(env.feedback.createExplanation({ uid: 'unbekannt' }), null);
  assert.equal(JSON.stringify(env.scope.LHUNDG_QUESTIONS), before);
});

test('Der Bildvergleich zeigt beide Lernfragen mit verlinkten IDs ohne Katalognamen', () => {
  const env = setup();
  env.feedback.dom = {
    node: (tag, text, className) => ({ tag, text, className, children: [], append(...nodes) { this.children.push(...nodes); } })
  };
  for (const uid of ['koeln-a7', 'koeln-a8']) {
    const question = env.scope.LHUNDG_QUESTIONS.find(item => item.uid === uid);
    const details = env.feedback.createExplanation(question);
    assert.equal(details.hidden, true);
    const comparison = details.children[1].children.find(node => node.className === 'explanation-comparison');
    assert.equal(comparison.children.length, 2);
    for (const figure of comparison.children) {
      assert.ok(figure.children[0].src.startsWith('assets/sources/koeln/'));
      assert.equal(figure.children[1].tag, 'figcaption');
      assert.doesNotMatch(paragraphText(figure.children[1]), /Köln|Vorlage/u);
      const link = figure.children[1].children.find(node => node.tag === 'a');
      assert.match(link.href, /^lernen\.html\?mode=all&frage=200[78]#trainer$/); assert.equal(link.target, '_blank');
    }
  }
});

test('Schaubild 1092 markiert alle vier Körperbereiche pro Figur; Erklärungen nennen keine Katalognamen', () => {
  const { scope } = setup();
  const features = scope.LHUNDG_IMAGE_FEATURES['assets/sources/rhein97/92-v2.svg'];
  assert.equal(features.length, 3);
  assert(features.every(feature => feature[5].length === 3));
  const catalogueName = /Köln(?:er)?|Rhein-Erft|Rhein-Sieg|StädteRegion Aachen|Mönchengladbach|Tierärztekammern|Rheinisch-Bergischer Kreis/u;
  for (const entry of Object.values(scope.LHUNDG_EXPLANATIONS)) {
    const visible = [entry.text, entry.caution, entry.note, entry.extra?.note,
      ...Array.from(entry.comparisons || [], item => item.caption)];
    for (const text of visible.filter(Boolean)) assert.doesNotMatch(text, catalogueName);
  }
  assert.match(scope.LHUNDG_EXPLANATIONS['koeln-a8'].note, /ID 2543630663/u);
  assert.match(scope.LHUNDG_EXPLANATIONS['regional-q-f0bae70dae7440f7f89a7463'].note, /ID 2008/u);
});

test('Problematische Schlüssel werden als Katalogtreffer eingeordnet und verraten im Test keine Lösung', () => {
  const env = setup('mode=exam34');
  const question = env.scope.LHUNDG_QUESTIONS.find(item => item.uid === 'r97-58');
  const selected = new Set(question.correct);
  env.feedback.dom = { node: (tag, textContent, className) => ({ tag, textContent, className }) };
  env.current.state.answers.set(question.id, selected);
  env.current.state.checked.set(question.id, env.current.signature(question));
  env.feedback.update(question, env.card);
  assert.equal(env.fields['.feedback'].hidden, true);
  assert.equal(env.fields['.question-explanation'].hidden, true);
  env.current.state.finished = true;
  env.feedback.update(question, env.card);
  const feedback = env.fields['.feedback'];
  const solution = env.fields['.answer-solution'];
  assert.equal(feedback.textContent, 'Richtig! Lies auch den fachlichen Hinweis unter „Antwort verstehen“.');
  assert.equal(feedback.children[1].className, 'feedback-hint');
  assert.equal(solution.hidden, true);
  assert.equal(env.fields['.question-explanation'].hidden, false);
  env.feedback.update(question, env.card);
  assert.equal(feedback.children.length, 2);
  env.current.state.answers.set(question.id, new Set());
  env.feedback.update(question, env.card);
  assert.equal(feedback.textContent, 'Falsch.');
  assert.equal(solution.hidden, false);
  assert.match(solution.textContent, /Lösung:/);
  env.current.state.checked.delete(question.id);
  env.feedback.update(question, env.card);
  assert.equal(feedback.hidden, true);
  assert.equal(feedback.textContent, '');
  assert.equal(solution.hidden, true);
});

test('Quellenhinweise bleiben getrennt von Originalantworten und verlinken benannte Fachquellen', () => {
  const env = setup();
  env.feedback.dom = {
    node: (tag, text, className) => ({ tag, text, className, children: [], append(...nodes) { this.children.push(...nodes); } })
  };
  const question = env.scope.LHUNDG_QUESTIONS.find(item => item.uid === 'r97-58');
  const details = env.feedback.createExplanation(question);
  assert.equal(details.hidden, true);
  assert.equal(details.children[0].text, 'Antwort verstehen');
  const content = details.children[1];
  assert.equal(paragraphText(content.children[1]), env.scope.LHUNDG_EXPLANATIONS[question.uid].caution);
  assert.equal(paragraphText(content.children[0]), env.scope.LHUNDG_EXPLANATIONS[question.uid].text);
  const links = content.children.flatMap(node => node.children).filter(node => node.tag === 'a');
  assert.equal(links.length, 1);
  assert.ok(links.every(link => link.rel.includes('noopener') && link.target === '_blank'));
  assert.deepEqual(Array.from(question.correct), ['B', 'C', 'D']);
});

/**
 * Verbindet den echten Einstieg mit einem beobachtbaren Modalabschluss.
 * @param {object} env Isolierte Lernumgebung.
 * @returns {object} Aufrufe, Linkaktion und Abschlussfunktion.
 */
function bindWelcome(env) {
  let click;
  const calls = [];
  const resolvers = [];
  const link = { addEventListener: (event, handler) => { click = handler; } };
  const trainer = {};
  env.scope.document = { getElementById: id => id === 'foundationsLink' ? link : trainer };
  env.scope.LHUNDG_UI.modal = options => {
    calls.push(options);
    return new Promise(resolve => resolvers.push(resolve));
  };
  env.trainer.bindFoundations(env.current);
  return { calls, link, click: event => click(event), close: value => resolvers.shift()(value) };
}

/** @returns {Promise<void>} Wartet auf den Abschluss der asynchronen Modalbehandlung. */
function settle() {
  return new Promise(resolve => setImmediate(resolve));
}

test('Begrüßung speichert erst nach Schließen und bleibt unabhängig vom Lernreset', async () => {
  const env = setup();
  const key = 'lhundg-foundations-dismissed-v1';
  const ui = bindWelcome(env);
  assert.equal(ui.calls.length, 1);
  assert.equal(env.scope.localStorage.getItem(key), null);
  ui.close('learn');
  await settle();
  assert.equal(env.scope.localStorage.getItem(key), 'true');
  env.current.reset();
  assert.equal(bindWelcome(env).calls.length, 0);
});

test('Automatische Begrüßung bleibt in Prüfungen, TV und direkten Werkzeugaufrufen aus', () => {
  for (const query of ['mode=exam34', 'tv=1', 'action=export']) {
    assert.equal(bindWelcome(setup(query)).calls.length, 0, query);
  }
});

test('Manueller Zugang bleibt erreichbar und verhindert parallele Modale', async () => {
  const env = setup();
  env.current.write('localStorage', 'lhundg-foundations-dismissed-v1', true);
  const ui = bindWelcome(env);
  let prevented = false;
  ui.click({ preventDefault: () => { prevented = true; } });
  ui.click({ preventDefault: () => {} });
  assert.equal(prevented, true);
  assert.equal(ui.calls.length, 1);
  assert.equal(ui.calls[0].returnFocus, ui.link);
  ui.close('cancel');
  await settle();
  ui.click({ ctrlKey: true, preventDefault: () => { throw Error('Normaler Link muss erhalten bleiben'); } });
  assert.equal(ui.calls.length, 1);
});

test('Schließen funktioniert bei gesperrtem Speicher; Lesefehler öffnen die eigene HTML-Seite', async () => {
  const env = setup();
  env.scope.localStorage.getItem = () => { throw Error('blocked'); };
  env.scope.localStorage.setItem = () => { throw Error('blocked'); };
  let destination;
  env.scope.location.assign = value => { destination = value; };
  env.scope.fetch = async () => ({ ok: false });
  const ui = bindWelcome(env);
  ui.close('read');
  await settle();
  assert.equal(destination, 'grundlagen.html');
  assert.equal(env.current.storageFailed, true);
});

/** Erzeugt auswählbare Antwortfelder für die tatsächliche Feedbacksteuerung. */
function answerFields(env, selected = ['A', 'B', 'C']) {
  const options = ['A', 'B', 'C', 'D', 'E'].map(value => {
    const classes = new Set();
    const input = { value, checked: selected.includes(value) };
    return { input, classes, children: [],
      classList: { toggle: (name, active) => active ? classes.add(name) : classes.delete(name) },
      querySelector(name) { return name === 'input' ? input : this.children[0]; },
      append(node) { node.parent = this; this.children.push(node); } };
  });
  env.card.querySelectorAll = () => options;
  env.feedback.dom = { node: () => ({ textContent: '', attributes: {}, setAttribute(name, value) { this.attributes[name] = value; }, remove() { this.parent.children.length = 0; } }) };
  const question = { id: 99999, uid: 'test-feedback', type: 'multiple', correct: ['A', 'B', 'C', 'D'],
    answers: { A: 'Alpha', B: 'Beta', C: 'Gamma', D: 'Delta', E: 'Epsilon' } };
  env.current.state.answers.set(question.id, new Set(selected));
  return { options, question };
}

test('ABC bei Lösung ABCD bleibt insgesamt falsch und kennzeichnet D als fehlende richtige Antwort', () => {
  const env = setup();
  const { options, question } = answerFields(env);
  env.current.state.checked.set(question.id, env.current.signature(question));
  env.feedback.update(question, env.card);
  assert.equal(env.classes.has('wrong'), true);
  assert.equal(options[3].classes.has('answer-missing'), true);
  assert.equal(options[3].children[0].textContent, '! Fehlte');
  assert.equal(options[0].classes.has('answer-correct'), true);
  assert.equal(options[4].classes.has('answer-missing'), false);
});

test('Falsch gewählte und fehlende richtige Antworten erhalten unterschiedliche Zustände', () => {
  const env = setup();
  const { options, question } = answerFields(env, ['A', 'B', 'C', 'E']);
  env.current.state.checked.set(question.id, env.current.signature(question));
  env.feedback.update(question, env.card);
  assert.equal(options[3].classes.has('answer-missing'), true);
  assert.equal(options[4].classes.has('answer-incorrect'), true);
  assert.equal(options[4].children[0].textContent, '× Falsch gewählt');
});

test('Antwortänderung entfernt die bisherigen Lösungsmarkierungen und ihre Beschriftungen', () => {
  const env = setup();
  const { options, question } = answerFields(env);
  env.current.state.checked.set(question.id, env.current.signature(question));
  env.feedback.update(question, env.card);
  env.current.state.checked.delete(question.id);
  env.feedback.update(question, env.card);
  assert(options.every(option => option.classes.size === 0 && option.children.length === 0));
});

test('Laufende Prüfung verrät auch durch Antwortfarben keine fehlende Lösung', () => {
  const env = setup('mode=exam34');
  const { options, question } = answerFields(env);
  env.current.state.checked.set(question.id, env.current.signature(question));
  env.feedback.update(question, env.card);
  assert(options.every(option => option.classes.size === 0 && option.children.length === 0));
  env.current.state.finished = true;
  env.feedback.update(question, env.card);
  assert.equal(options[3].classes.has('answer-missing'), true);
});

/** Einheitliche Einordnung aller Profile, ohne originale Fragen oder Wertungen zu verändern. */
test('Jedes Prüfungsprofil zeigt dieselbe unverbindliche Simulationseinordnung im Lernbereich', () => {
  const env = environment(['data', 'essen', 'core', 'profiles', 'controller']);
  env.scope.document = { createTextNode: text => ({ textContent: text }) };
  for (const mode of ['exam34', 'mgexam', 'essenexam']) {
    const notice = { replaceChildren(...nodes) { this.nodes = nodes; } };
    const controller = Object.create(env.trainer.Controller.prototype);
    controller.session = { isExam: true, config: env.trainer.profiles[mode] };
    controller.dom = { get: () => notice, node: (tag, text) => ({ textContent: text }) };
    controller.showExampleNotice();
    assert.equal(notice.hidden, false);
    assert.match(notice.nodes.map(node => node.textContent).join(''), /Unverbindliche, geschätzte Prüfungssimulation/);
    assert.match(notice.nodes[2].href, /^gut-zu-wissen.html#/);
    controller.session.isExam = false;
    controller.showExampleNotice();
    assert.equal(notice.hidden, true);
  }
});

test('Zuordnungen behalten kompakte Symbole mit vollständig zugänglicher Bewertung', () => {
  const env = setup();
  const { options, question } = answerFields(env, ['A', 'E']);
  question.type = 'mapping';
  env.feedback.updateAnswers(question, env.card, true);
  for (const [index, symbol, description] of [
    [0, '✓', '✓ Richtig gewählt'], [1, '!', '! Fehlte'], [4, '×', '× Falsch gewählt']
  ]) {
    const state = options[index].children[0];
    assert.equal(state.textContent, symbol);
    assert.equal(state.attributes.role, 'img');
    assert.equal(state.attributes['aria-label'], description);
    assert.equal(state.title, description);
  }
  env.feedback.updateAnswers(question, env.card, false);
  assert(options.every(option => option.children.length === 0));
});

/** @param {object} paragraph Minimales Test-DOM. @returns {string} Sichtbarer Absatztext. */
function paragraphText(paragraph) {
  return paragraph.children.map(node => typeof node === 'string' ? node : node.text).join('');
}

test('Jede neu formulierte Auswahl stimmt vollständig mit dem eigenen Katalogschlüssel überein', () => {
  const env = setup();
  const known = [...env.scope.LHUNDG_QUESTIONS, ...env.scope.LHUNDG_REGIONAL_PACKS.questions];
  for (const [uid, entry] of Object.entries(env.scope.LHUNDG_EXPLANATIONS)) {
    const question = known.find(item => item.uid === uid);
    if (question.type === 'mapping') {
      for (const pair of question.correct) assert(entry.text.includes(pair.replace(':', ' → ')), uid);
      continue;
    }
    const introduction = entry.text.match(/^Kreuze [^.]+\./u)?.[0];
    assert(introduction, uid);
    assert.deepEqual(introduction.match(/\b[A-H]\b/gu), Array.from(question.correct), uid);
  }
});

test('Antwortbuchstaben werden fett; andere Inhalte bleiben wörtlicher Text ohne HTML-Auswertung', () => {
  const env = setup();
  env.feedback.dom = {
    node: (tag, text, className) => ({ tag, text, className, children: [], append(...nodes) { this.children.push(...nodes); } })
  };
  const text = 'Kreuze A und C an. In B steht „nur“. <img src=x onerror=alert(1)> ABC';
  const paragraph = env.feedback.explanationText('p', text);
  assert.equal(paragraphText(paragraph), text);
  const formatted = paragraph.children.filter(node => typeof node !== 'string');
  assert.deepEqual(formatted.map(node => node.text), ['A', 'C']);
  const mapping = env.feedback.explanationText('p', 'Die Zuordnung lautet 1 → C, 2 → B und 3 → A. Für B zählt die Sitzhaltung.');
  assert.deepEqual(mapping.children.filter(node => node.tag === 'strong').map(node => node.text), ['C', 'B', 'A']);
  assert(formatted.every(node => node.tag === 'strong'));
  const direct = env.feedback.explanationText('p', 'Vergleiche ID 6 und ID 2807774208.');
  assert.deepEqual(Array.from(direct.children.filter(node => node.tag === 'a'), node => node.href), ['lernen.html?mode=all&frage=6#trainer', 'lernen.html?mode=all&frage=2007#trainer']);
});

test('Zusatzwissen ist getrennt beschriftet und bleibt bis zur ausdrücklichen Prüfung verborgen', () => {
  const env = setup();
  env.feedback.dom = {
    node: (tag, text, className) => ({ tag, text, className, children: [], append(...nodes) { this.children.push(...nodes); } })
  };
  const question = env.scope.LHUNDG_QUESTIONS.find(item => item.uid === 'legacy-181');
  const details = env.feedback.createExplanation(question);
  env.fields['.question-explanation'] = details;
  const content = details.children[1];
  const extra = content.children.find(node => node.className === 'explanation-extra');
  assert.equal(extra.children[0].tag, 'h4');
  assert.match(extra.children[0].text, /Zusatzwissen/);
  assert.equal(extra.children[1].tag, 'ul');
  assert.equal(extra.children[1].children.length, 6);
  env.current.state.answers.set(question.id, new Set(question.correct));
  env.feedback.update(question, env.card);
  assert.equal(details.hidden, true);
  env.current.state.checked.set(question.id, env.current.signature(question));
  env.feedback.update(question, env.card);
  assert.equal(details.hidden, false);
  env.current.state.checked.delete(question.id);
  env.feedback.update(question, env.card);
  assert.equal(details.hidden, true);
});

/** Prüft die neuen Lernhinweise und die stabile Identität der Bildvergleiche. */
test('Angstsignale und Erregung werden von den dokumentierten Lösungen unterschieden', () => {
  const env = setup();
  const { LHUNDG_QUESTIONS, LHUNDG_REGIONAL_PACKS, LHUNDG_EXPLANATIONS } = env.scope;
  const question = LHUNDG_REGIONAL_PACKS.questions.find(item => item.id === 2807774208);
  assert.equal(question.prompt, 'Wie beurteilst du den dargestellten Ausdruck des Hundes?');
  assert.deepEqual(Array.from(question.correct), ['A', 'B']);
  assert.match(LHUNDG_EXPLANATIONS[question.uid].text, /Abwehrreaktion mit Anzeichen von Angst/);
  for (const id of [56, 3056]) {
    const source = LHUNDG_QUESTIONS.find(item => item.id === id);
    const entry = LHUNDG_EXPLANATIONS[source.uid];
    assert.deepEqual(Array.from(source.correct), ['C']);
    assert.match(entry.text, /nicht eindeutig unterscheidbar/);
    assert.match(entry.comparisons[0].caption, /^ID 6 ·/);
    assert.match(entry.comparisons[1].caption, /^ID 16 ·.*Angstsignalen/);
  }
});

test('Rückenlage unterscheidet konkrete Bildinterpretation und allgemeine Bedeutung mit Direktverweisen', () => {
  const { scope } = setup();
  const entries = scope.LHUNDG_EXPLANATIONS;
  for (const uid of ['legacy-75', 'kammer-75']) {
    assert.match(entries[uid].text, /^Kreuze A an\./u);
    for (const id of [2055, 1092, 2002]) assert.match(entries[uid].text, new RegExp(`ID ${id}\\b`, 'u'));
  }
  for (const uid of ['koeln-a56', 'regional-q-05d03fe7b03d501d97682fa1', 'regional-q-7d809fbeaa9c643ae3bbabc0']) {
    assert.match(entries[uid].text, /^Kreuze A und B an\./u);
    assert.match(entries[uid].text, /ID 75\b/u);
  }
});
