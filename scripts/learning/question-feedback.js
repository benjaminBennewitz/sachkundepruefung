/* scripts/learning/question-feedback.js */

/**
 * @file Lösungsfeedback und optionale Lernhinweise.
 * @description Trennt Quellenlösung, ergänzende Erklärung und Sichtbarkeit nach der Auswertung.
 * @author Benjamin Bennewitz [B²]
 */

window.LHUNDG_TRAINER.QuestionFeedback = class QuestionFeedback {
  static nextOverlayId = 0;

  /** @param {TrainerSession} session Bestehende Sitzung als einzige Zustandsquelle. */
  constructor(session) {
    this.session = session;
    this.state = session.state;
    this.dom = window.LHUNDG_TRAINER.dom;
  }

  /**
   * Spielt kurze Rückmeldungen genau bei einer Bedienaktion ab.
   * @param {HTMLElement|null} element Ziel der Animation.
   * @param {Keyframe[]} frames Animationsschritte.
   * @param {number} duration Dauer in Millisekunden.
   * @param {number} [delay=0] Abstand zum Beginn der Prüfaktion.
   */
  animateAction(element, frames, duration, delay = 0) {
    if (!element?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    element.getAnimations().filter(animation => animation.id === 'learning-action')
      .forEach(animation => animation.cancel());
    const animation = element.animate(frames, { duration, delay, easing: 'ease-out', fill: 'backwards' });
    animation.id = 'learning-action';
  }

  /** Staffelung für Prüfbutton, Ergebnis und sichtbare Lernhilfe. */
  animateCheck(card) {
    this.animateAction(card.querySelector('.question-check'), [
      { transform: 'scale(.96)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }
    ], 250);
    const targets = card.querySelectorAll(
      '.question-action-copy, .answer-solution:not([hidden]), .question-explanation:not([hidden])'
    );
    for (const [index, target] of Array.from(targets).entries()) {
      this.animateAction(target, [{ opacity: .35, transform: 'translateY(6px)' },
        { opacity: 1, transform: 'translateY(0)' }], 210, index * 55);
    }
  }

  /** Reserviert das passende Seitenverhältnis für beide Bildausschnitte. */
  sizeViews(figure, source, wide) {
    if (source.includes('#')) {
      figure.classList.add('feature-figure--views');
      for (const [path, suffix] of [[source, 'compact'], [wide, 'wide']]) {
        if (!path) continue;
        const [width, height] = window.LHUNDG_IMAGE_SIZES[path];
        figure.style.setProperty(`--view-${suffix}-width`, `${width}px`);
        figure.style.setProperty(`--view-${suffix}-ratio`, String(width / height));
      }
    }
  }

  /** Ordnet jeder Bildvariante die zugehörigen Markierungen zu. */
  appendViews(source, wide, image, plate, figure, markers) {
    const overlays = [[source, 'feature-overlay']];
    if (wide) {
      const picture = this.dom.node('picture');
      const alternative = this.dom.node('source');
      alternative.media = '(min-width: 1000px)';
      alternative.srcset = `${wide}?v=28`;
      [alternative.width, alternative.height] = window.LHUNDG_IMAGE_SIZES[wide];
      picture.append(alternative, image);
      plate.append(picture);
      figure.classList.add('feature-figure--wide');
      overlays.push([wide, 'feature-overlay feature-overlay--wide']);
    } else plate.append(image);
    for (const [path, className] of overlays) {
      const result = this.createOverlay(window.LHUNDG_IMAGE_FEATURES[path], className, window.LHUNDG_IMAGE_SIZES[path]);
      plate.append(result.overlay);
      markers.push(...result.markers);
    }
  }

  /** Sperrt die Merkmalsanzeige während einer laufenden Prüfung. */
  bindFeatures(panel, overlayId, toggle, markers) {
    panel.id = `feature-panel-${overlayId}`;
    panel.setAttribute('inert', '');
    toggle.type = 'button';
    toggle.hidden = this.session.isExam && !this.state.finished;
    toggle.setAttribute('aria-controls', panel.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click',
      /** Schaltet Beschreibung und Markierungen gemeinsam um. */
      () => {
        const open = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.textContent = open ? 'Merkmale ausblenden' : 'Merkmale anzeigen';
        toggle.setAttribute('aria-expanded', String(open));
        panel.toggleAttribute('inert', !open);
        if (open) this.drawMarkers(markers);
      });
  }

  /** Ergänzt beschriftete Markierungen in Bildkoordinaten, die mit der Abbildung skalieren. */
  annotateImage(source, image, zoom) {
    const features = window.LHUNDG_IMAGE_FEATURES?.[source];
    if (!features?.length) {
      const frame = this.dom.node('div', undefined, 'image-frame');
      frame.append(image);
      if (zoom) frame.append(zoom);
      return frame;
    }
    const figure = this.dom.node('figure', undefined, 'feature-figure');
    const plate = this.dom.node('div', undefined, 'feature-plate');
    const frame = this.dom.node('div', undefined, 'feature-frame');
    const toggle = this.dom.node('button', 'Merkmale anzeigen', 'question-help feature-toggle');
    const panel = this.dom.node('div', undefined, 'feature-panel');
    const list = this.dom.node('ol', undefined, 'feature-list');
    list.tabIndex = 0;
    list.setAttribute('aria-label', 'Merkmalsbeschreibungen');
    const wide = window.LHUNDG_IMAGE_WIDE?.[source];
    this.sizeViews(figure, source, wide);
    const overlayId = QuestionFeedback.nextOverlayId++;
    const markers = [];
    this.appendViews(source, wide, image, plate, figure, markers);
    for (const feature of features) list.append(this.dom.node('li', feature[4]));
    this.bindFeatures(panel, overlayId, toggle, markers);
    const actions = this.dom.node('div', undefined, 'image-actions');
    actions.append(toggle);
    if (zoom) actions.append(zoom);
    frame.append(plate, actions);
    panel.append(list);
    figure.append(frame, panel);
    return figure;
  }

  /** Erzeugt pro Region eine eindeutige Maske für die Konturanimation. */
  createMask(ns, overlayId, regionIndex, definitions) {
    const mask = document.createElementNS(ns, 'mask');
    const reveal = document.createElementNS(ns, 'ellipse');
    const maskId = `feature-mask-${overlayId}-${regionIndex}`;
    mask.id = maskId;
    mask.setAttribute('maskUnits', 'userSpaceOnUse');
    Object.entries({ x: 0, y: 0, width: 100, height: 100 })
      .forEach(([name, value]) => mask.setAttribute(name, value));
    mask.append(reveal);
    definitions.append(mask);
    return { maskId, reveal };
  }

  /** Hält die sichtbare Kontur bei jeder Vergrößerung gleich breit. */
  styleRegion(outline, ellipse, reveal, x, y, rx, ry, maskId, marker) {
    for (const shape of [outline, ellipse, reveal]) {
      Object.entries({ cx: x, cy: y, rx, ry })
        .forEach(([name, value]) => shape.setAttribute(name, value));
    }
    /* Nur die skalierende Maske erhält Striche; die sichtbaren Konturen bleiben durchgehend. */
    reveal.setAttribute('class', 'feature-reveal');
    reveal.setAttribute('pathLength', '100');
    for (const shape of [outline, ellipse]) {
      shape.setAttribute('vector-effect', 'non-scaling-stroke');
      shape.setAttribute('mask', `url(#${maskId})`);
      marker.append(shape);
    }
    outline.setAttribute('class', 'feature-outline');
  }

  /** Erzeugt ein eigenes Overlay je Bildformat mit kollisionsfreien Masken-IDs. */
  createOverlay(features, className, [width, height] = [100, 100]) {
    const markers = [];
    const ns = 'http://www.w3.org/2000/svg';
    const overlay = document.createElementNS(ns, 'svg');
    overlay.setAttribute('class', className);
    overlay.setAttribute('viewBox', '0 0 100 100');
    overlay.setAttribute('preserveAspectRatio', 'none');
    overlay.setAttribute('aria-hidden', 'true');
    const definitions = document.createElementNS(ns, 'defs');
    overlay.append(definitions);
    const overlayId = QuestionFeedback.nextOverlayId++;
    /* Mehrere Teilmarkierungen können zur gleichen nummerierten Beschreibung gehören. */
    const regions = features.flatMap(([x, y, rx, ry, , extra = []], index) =>
      [[x, y, rx, ry, index, true], ...extra.map(region => [...region, index, false])]);
    regions.forEach(
      /** Bindet die Region an ihre Maske und die Nummer der Beschreibung. */
      ([x, y, rx, ry, index, primary], regionIndex) => {
        const marker = document.createElementNS(ns, 'g');
        const ellipse = document.createElementNS(ns, 'ellipse');
        const outline = document.createElementNS(ns, 'ellipse');
        const { maskId, reveal } = this.createMask(ns, overlayId, regionIndex, definitions);

        this.styleRegion(outline, ellipse, reveal, x, y, rx, ry, maskId, marker);
        const number = document.createElementNS(ns, 'text');
        number.setAttribute('transform', `translate(${Math.max(4, x - rx)} ${Math.max(8, y - ry + 1)}) scale(${height / width} 1)`);
        number.textContent = primary ? String(index + 1) : '';
        markers.push([reveal, number, index]);
        marker.append(number);
        overlay.append(marker);
      });
    return { overlay, markers };
  }

  /** @param {Array<[SVGEllipseElement, SVGTextElement, number]>} markers Masken und Nummern der Merkmalliste. */
  drawMarkers(markers) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const duration = 360;
    markers.forEach(
      /** Ersetzt laufende Animationen, damit erneutes Öffnen von vorn beginnt. */
      ([marker, number, index]) => {
        [...marker.getAnimations(), ...number.getAnimations()].forEach(animation => animation.cancel());
        marker.animate(
          [{ strokeDasharray: '100 100', strokeDashoffset: '100' },
            { strokeDasharray: '100 100', strokeDashoffset: '0' }],
          { duration, delay: index * duration, easing: 'ease-out', fill: 'backwards' }
        );
        number.animate([{ opacity: 0 }, { opacity: 1 }],
          { duration: 150, delay: (index + 1) * duration, fill: 'backwards' });
      });
  }

  /**
   * Erstellt ausschließlich vorhandene, quellbezogene Erklärungen zunächst verborgen.
   * @param {SachkundeQuestion} question Originalfrage.
   * @returns {HTMLDetailsElement|null} Native, per Tastatur bedienbare Erklärung oder null.
   */
  createExplanation(question) {
    const entry = window.LHUNDG_EXPLANATIONS[question.uid] || (question.explanation ? {
      text: question.explanation,
      note: question.legalReference || (question.ownQuestion ? 'Eigene, unverbindliche Lernfrage.' : undefined),
      sourceUrl: question.sourceUrl
    } : null);
    if (!entry) return null;
    const details = this.dom.node('details', undefined, 'question-explanation');
    const content = this.dom.node('div', undefined, 'explanation-content');
    details.hidden = true;
    details.append(this.dom.node('summary', 'Antwort verstehen'));
    content.append(this.explanationText('p', entry.text));
    if (entry.caution) content.append(this.explanationText('p', entry.caution, 'source-note'));
    if (entry.note) content.append(this.explanationText('p', entry.note, 'source-note'));
    if (entry.extra) content.append(this.createExtra(entry.extra));
    const references = entry.references || (entry.sourceUrl ? [{ url: entry.sourceUrl, label: 'Fachliche Quelle' }] : []);
    for (const reference of references) {
      const paragraph = this.dom.node('p', undefined, 'explanation-source');
      const link = this.dom.node('a', `${reference.label} ↗`);
      link.href = reference.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer external';
      paragraph.append(link);
      content.append(paragraph);
    }
    if (entry.comparisons) content.append(this.createComparison(entry.comparisons));
    details.append(content);
    return details;
  }

  /**
   * Trennt kurzes Zusatzwissen optisch von der vorausgehenden Testantwort.
   * @param {{title: string, items: Array<{label: string, text: string}>, note?: string}} extra Belegte Zusatzinformationen.
   * @returns {HTMLElement} Beschrifteter Wissensblock ohne eigene Auswahl- oder Bewertungslogik.
   */
  createExtra(extra) {
    const section = this.dom.node('section', undefined, 'explanation-extra');
    const list = this.dom.node('ul');
    section.append(this.dom.node('h4', extra.title));
    for (const { label, text } of extra.items) {
      const item = this.dom.node('li');
      item.append(this.dom.node('strong', `${label}: `), this.explanationText('span', text));
      list.append(item);
    }
    section.append(list);
    if (extra.note) section.append(this.explanationText('p', extra.note));
    return section;
  }

  /**
   * Hebt Antwortbuchstaben nur in der Lösungsangabe hervor und verlinkt bekannte Fragen-IDs.
   * @param {string} tag Absatz, Textabschnitt oder Bildunterschrift.
   * @param {string} text Redaktioneller Text ohne HTML oder Markdown.
   * @param {string} [className] Vorhandene Stilklasse für einen ergänzenden Hinweis.
   * @returns {HTMLElement} Textelement mit sicheren Textknoten und starken Antwortbuchstaben.
   */
  explanationText(tag, text, className) {
    const paragraph = this.dom.node(tag, undefined, className);
    const solution = /^(?:Kreuze |Die (?:verlangte )?Zuordnung lautet )[^.]+\./u.exec(text)?.[0] || '';
    let offset = 0;
    for (const part of text.split(/(\bID\s+\d+\b|\b[A-F]\b)/gu)) {
      const inSolution = offset < solution.length;
      offset += part.length;
      if (!part) continue;
      const id = /^ID\s/u.test(part) ? window.LHUNDG_CORE.parseQuestionId(part) : null;
      const known = id !== null && (window.LHUNDG_CANONICAL_QUESTIONS?.has(id) ??
        window.LHUNDG_QUESTIONS.some(question => question.id === id));
      if (known) {
        const link = this.dom.node('a', `ID ${id}`, 'explanation-question-link');
        link.title = `Frage ${id} in neuem Tab öffnen`;
        link.href = `lernen.html?mode=all&frage=${id}#trainer`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        paragraph.append(link);
      } else paragraph.append(inSolution && /^[A-F]$/u.test(part) ? this.dom.node('strong', part) : part);
    }
    return paragraph;
  }

  /**
   * Zeigt Aufgabenabbildungen als beschrifteten Vergleich nach der Prüfung.
   * @param {Array<{uid: string, caption: string}>} comparisons Quellbezogene Vergleichsbilder.
   * @returns {HTMLElement} Vergleich mit beschrifteten Aufgabenabbildungen.
   */
  createComparison(comparisons) {
    const group = this.dom.node('div', undefined, 'explanation-comparison');
    for (const item of comparisons) {
      const question = window.LHUNDG_QUESTIONS.find(candidate => candidate.uid === item.uid);
      if (!question?.images.length) continue;
      const figure = this.dom.node('figure');
      const image = this.dom.node('img');
      const source = question.images[0];
      const [path, view] = source.split('#');
      image.src = `${path}?v=28${view ? `#${view}` : ''}`;
      image.alt = item.caption;
      image.loading = 'lazy';
      image.decoding = 'async';
      const size = window.LHUNDG_IMAGE_SIZES[source];
      if (size) [image.width, image.height] = size;
      figure.append(image, this.explanationText('figcaption', item.caption));
      group.append(figure);
    }
    return group;
  }

  /** Synchronisiert Status, Prüfaktion und Lösungsfeedback einer bestehenden Fragenkarte. */
  update(question, card) {
    const selected = this.state.answers.get(question.id) || new Set();
    /* Die Antwort wurde ausdrücklich geprüft; erst dann ist Lösungsfeedback zulässig. */
    const checked = this.state.checked.has(question.id) && (!this.session.isExam || this.state.finished);
    const right = window.LHUNDG_CORE.exact(selected, question.correct);
    const check = card.querySelector('.question-check');
    const feedback = card.querySelector('.feedback');
    const solution = card.querySelector('.answer-solution');
    const hideNotes = this.session.isExam && !this.state.finished;
    for (const help of card.querySelectorAll('.question-help')) help.hidden = hideNotes;
    this.updateAnswers(question, card, checked);
    card.classList.toggle('correct', checked && right);
    card.classList.toggle('wrong', checked && !right);
    card.querySelector('.status-pill').textContent = this.statusText(question, selected, checked, right);
    check.disabled = !window.LHUNDG_CORE.complete(question, selected);
    check.textContent = checked ? 'Erneut prüfen' : 'Antwort prüfen';
    const details = card.querySelector('.question-explanation');
    if (details) {
      details.hidden = !checked;
      if (!checked) details.open = false;
    }
    const hasSolution = checked && !right;
    feedback.hidden = !checked;
    feedback.textContent = checked ? (right ? 'Richtig!' : 'Falsch.') : '';
    if (checked && right && details && window.LHUNDG_EXPLANATIONS[question.uid]?.caution)
      feedback.append(this.dom.node('span', ' Lies auch den fachlichen Hinweis unter „Antwort verstehen“.', 'feedback-hint'));
    solution.hidden = !hasSolution;
    if (hasSolution) solution.textContent = this.feedbackText(question, selected);
  }

  /**
   * Markiert ausgewählte richtige/falsche und fehlende richtige Antworten erst nach der Freigabe.
   * @param {SachkundeQuestion} question Frage mit ihrem unveränderten Lösungsschlüssel.
   * @param {HTMLElement} card Bestehende Fragenkarte.
   * @param {boolean} checked Ob Lösungsfeedback für diese Frage sichtbar sein darf.
   * @returns {void} Kein Rückgabewert.
   */
  updateAnswers(question, card, checked) {
    for (const option of card.querySelectorAll('.answer-option')) {
      const input = option.querySelector('input');
      const correct = question.correct.includes(input.value);
      const missing = checked && correct && !input.checked;
      const incorrect = checked && !correct && input.checked;
      const selectedCorrect = checked && correct && input.checked;
      option.classList.toggle('answer-missing', missing);
      option.classList.toggle('answer-incorrect', incorrect);
      option.classList.toggle('answer-correct', selectedCorrect);
      let state = option.querySelector('.answer-state');
      if (!checked) {
        state?.remove();
        continue;
      }
      if (!state) {
        state = this.dom.node('span', '', 'answer-state');
        option.append(state);
      }
      state.textContent = missing ? '! Fehlte' : incorrect ? '× Falsch gewählt' : selectedCorrect ? '✓ Richtig gewählt' : '';
      state.hidden = !state.textContent;
      /* Zuordnungsfelder zeigen den Status kompakt; die volle Bedeutung bleibt zugänglich. */
      if (question.type === 'mapping') {
        const description = state.textContent;
        state.textContent = description.charAt(0);
        state.setAttribute('role', 'img');
        state.setAttribute('aria-label', description);
        state.title = description;
      }
    }
  }

  /** Formuliert den Kartenstatus; Bewertung hat Vorrang vor bloßer Vollständigkeit. */
  statusText(question, selected, checked, right) {
    /* Eine vorhandene Bewertung hat Vorrang vor den Zuständen beantwortet, teilweise und offen. */
    if (checked) return right ? '✓ Richtig' : '× Falsch';
    
    /* Vollständige, aber ungeprüfte Antworten werden noch nicht als richtig oder falsch bezeichnet. */
    if (window.LHUNDG_CORE.complete(question, selected)) return '● Beantwortet';
    /* Eine unvollständige Auswahl heißt teilweise, eine leere Auswahl bleibt offen. */
    return selected.size ? 'Teilweise' : '○ Offen';
  }

  /** Formatiert eine Lösung als Zuordnungspaar oder als Antwortbuchstabe mit Antworttext. */
  formatSolution(question, token) {
    /* Zuordnungen erhalten Pfeile; normale Antworten enthalten Buchstabe und Antworttext. */
    return question.type === 'mapping'
      ? token.replace(':', ' → ')
      : `${token}: ${question.answers[token]}`;
  }

  /** Formuliert die Lösung bei falscher Auswahl mit klarer Trennung von Original- und Beispiellösung. */
  feedbackText(question, selected) {
    /* Lesbare Auswahl mit Zuordnungspfeilen; ohne Tokens steht ausdrücklich keine. */
    const selection = selected.size
      ? [...selected].map(value => value.replace(':', ' → ')).join(', ')
      : 'keine';
    /* Bei Fehlern bleibt die eigene Auswahl neben dem Quellenschlüssel nachvollziehbar. */
    const prefix = `Deine Auswahl: ${selection}. `;
    /* Kennzeichnet eigene Beispiellösungen statt einer angeblich amtlichen Quelle. */
    const heading = question.example || question.ownQuestion ? 'Lösung zur Beispielfrage' : 'Lösung';
    /* Vollständiger Lösungsschlüssel mit je einer Antwort pro Zeile. */
    const solution = question.correct.map(token => this.formatSolution(question, token)).join('\n');
    /* Optionale fachliche Einordnung, sichtbar erst zusammen mit dem Lösungsfeedback. */
    const explanation = question.explanation && !question.ownQuestion ? `\n\nEinordnung: ${question.explanation}` : '';
    return `${prefix}${heading}:\n${solution}${explanation}`;
  }
};
