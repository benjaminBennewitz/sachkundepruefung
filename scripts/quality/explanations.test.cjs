/* scripts/quality/explanations.test.cjs */

const { test, assert, setup, bindWelcome, settle, paragraphText } = require('./explanations-setup.cjs');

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
    if (entry.extra && !question.requiresVisual)
      assert.ok(entry.sourceUrl || entry.references?.length, `Zusatzwissen ohne Quelle: ${uid}`);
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
  for (const uid of ['koeln-a7', 'koeln-a8']) {
    const question = env.scope.LHUNDG_QUESTIONS.find(item => item.uid === uid);
    const details = env.feedback.createExplanation(question);
    assert.equal(details.hidden, true);
    const comparison = details.children[1].children.find(node => node.className === 'explanation-comparison');
    assert.equal(comparison.children.length, 2);
    for (const figure of comparison.children) {
      assert.ok(figure.children[0].src.startsWith('assets/svgs/'));
      assert.equal(figure.children[1].tag, 'figcaption');
      assert.doesNotMatch(paragraphText(figure.children[1]), /Köln|Vorlage/u);
      const link = figure.children[1].children.find(node => node.tag === 'a');
      assert.match(link.href, /^lernen\.html\?mode=all&frage=200[78]#trainer$/);
      assert.equal(link.target, '_blank');
    }
  }
});

test('Schaubild 1092 markiert alle vier Körperbereiche pro Figur; Erklärungen nennen keine Katalognamen', () => {
  const { scope } = setup();
  const features = scope.LHUNDG_IMAGE_FEATURES['assets/svgs/92-v2.svg'];
  assert.equal(features.length, 3);
  assert(features.every(feature => feature[5].length === 3));
  const catalogueName =
    /Köln(?:er)?|Rhein-Erft|Rhein-Sieg|StädteRegion Aachen|Mönchengladbach|Tierärztekammern|Rheinisch-Bergischer Kreis/u;
  for (const entry of Object.values(scope.LHUNDG_EXPLANATIONS)) {
    const visible = [
      entry.text,
      entry.caution,
      entry.note,
      entry.extra?.note,
      ...Array.from(entry.comparisons || [], item => item.caption)
    ];
    for (const text of visible.filter(Boolean)) assert.doesNotMatch(text, catalogueName);
  }
  assert.match(scope.LHUNDG_EXPLANATIONS['koeln-a8'].note, /ID 2543630663/u);
  assert.match(scope.LHUNDG_EXPLANATIONS['regional-q-f0bae70dae7440f7f89a7463'].note, /ID 2008/u);
});

test('Problematische Schlüssel werden als Katalogtreffer eingeordnet und verraten im Test keine Lösung', () => {
  const env = setup('mode=exam34');
  const question = env.scope.LHUNDG_QUESTIONS.find(item => item.uid === 'r97-58');
  const selected = new Set(question.correct);
  env.feedback.dom = {
    /** Erzeugt einen vereinfachten Knoten für die getestete Ansicht. */ node: (
      tag,
      textContent,
      className
    ) => ({ tag, textContent, className })
  };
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
  ui.click({
    /** Ersetzt die native Unterdrückung der Standardaktion. */ preventDefault: () => {
      prevented = true;
    }
  });
  ui.click({ /** Ersetzt die native Unterdrückung der Standardaktion. */ preventDefault: () => {} });
  assert.equal(prevented, true);
  assert.equal(ui.calls.length, 1);
  assert.equal(ui.calls[0].returnFocus, ui.link);
  ui.close('cancel');
  await settle();
  ui.click({
    ctrlKey: true,
    /** Ersetzt die native Unterdrückung der Standardaktion. */ preventDefault: () => {
      throw Error('Normaler Link muss erhalten bleiben');
    }
  });
  assert.equal(ui.calls.length, 1);
});

test('Schließen funktioniert bei gesperrtem Speicher; Lesefehler öffnen die eigene HTML-Seite', async () => {
  const env = setup();
  /** Liest aus dem isolierten Testbestand. */
  env.scope.localStorage.getItem = () => {
    throw Error('blocked');
  };
  /** Hält Schreibzugriffe im lokalen Testbestand. */
  env.scope.localStorage.setItem = () => {
    throw Error('blocked');
  };
  let destination;
  /** Ersetzt die Seitennavigation ohne echten Seitenwechsel. */
  env.scope.location.assign = value => {
    destination = value;
  };
  /** Liefert die vorgegebene Antwort ohne Netzwerkzugriff. */
  env.scope.fetch = async () => ({ ok: false });
  const ui = bindWelcome(env);
  ui.close('read');
  await settle();
  assert.equal(destination, 'grundlagen.html');
  assert.equal(env.current.storageFailed, true);
});
