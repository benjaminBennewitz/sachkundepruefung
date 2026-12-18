/* scripts/quality/explanations-answers.test.cjs */

const {
  test,
  assert,
  environment,
  session,
  setup,
  answerFields,
  paragraphText
} = require('./explanations-setup.cjs');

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
  env.scope.document = {
    /** Erzeugt einen Textknoten ohne HTML-Auswertung. */ createTextNode: text => ({ textContent: text })
  };
  for (const mode of ['exam34', 'mgexam', 'essenexam']) {
    const notice = {
      /** Simuliert den vollständigen Austausch des Knoteninhalts. */ replaceChildren(...nodes) {
        this.nodes = nodes;
      }
    };
    const controller = Object.create(env.trainer.Controller.prototype);
    controller.session = { isExam: true, config: env.trainer.profiles[mode] };
    controller.dom = {
      /** Liefert den für das Szenario hinterlegten Wert. */ get: () => notice,
      /** Erzeugt einen vereinfachten Knoten für die getestete Ansicht. */ node: (tag, text) => ({
        textContent: text
      })
    };
    controller.showExampleNotice();
    assert.equal(notice.hidden, false);
    assert.match(
      notice.nodes.map(node => node.textContent).join(''),
      /Unverbindliche, geschätzte Prüfungssimulation/
    );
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
    [0, '✓', '✓ Richtig gewählt'],
    [1, '!', '! Fehlte'],
    [4, '×', '× Falsch gewählt']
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
    /** Erzeugt einen vereinfachten Knoten für die getestete Ansicht. */
    node: (tag, text, className) => ({
      tag,
      text,
      className,
      children: [],
      /** Bildet das Anhängen an den Testknoten ab. */ append(...nodes) {
        this.children.push(...nodes);
      }
    })
  };
  const text = 'Kreuze A und C an. In B steht „nur“. <img src=x onerror=alert(1)> ABC';
  const paragraph = env.feedback.explanationText('p', text);
  assert.equal(paragraphText(paragraph), text);
  const formatted = paragraph.children.filter(node => typeof node !== 'string');
  assert.deepEqual(
    formatted.map(node => node.text),
    ['A', 'C']
  );
  const mapping = env.feedback.explanationText(
    'p',
    'Die Zuordnung lautet 1 → C, 2 → B und 3 → A. Für B zählt die Sitzhaltung.'
  );
  assert.deepEqual(
    mapping.children.filter(node => node.tag === 'strong').map(node => node.text),
    ['C', 'B', 'A']
  );
  assert(formatted.every(node => node.tag === 'strong'));
  const direct = env.feedback.explanationText('p', 'Vergleiche ID 6 und ID 2807774208.');
  assert.deepEqual(
    Array.from(
      direct.children.filter(node => node.tag === 'a'),
      node => node.href
    ),
    ['lernen.html?mode=all&frage=6#trainer', 'lernen.html?mode=all&frage=2007#trainer']
  );
});

test('Zusatzwissen ist getrennt beschriftet und bleibt bis zur ausdrücklichen Prüfung verborgen', () => {
  const env = setup();
  env.feedback.dom = {
    /** Erzeugt einen vereinfachten Knoten für die getestete Ansicht. */
    node: (tag, text, className) => ({
      tag,
      text,
      className,
      children: [],
      /** Bildet das Anhängen an den Testknoten ab. */ append(...nodes) {
        this.children.push(...nodes);
      }
    })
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
  for (const uid of [
    'koeln-a56',
    'regional-q-05d03fe7b03d501d97682fa1',
    'regional-q-7d809fbeaa9c643ae3bbabc0'
  ]) {
    assert.match(entries[uid].text, /^Kreuze A und B an\./u);
    assert.match(entries[uid].text, /ID 75\b/u);
  }
});
