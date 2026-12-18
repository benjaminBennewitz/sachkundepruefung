/* scripts/learning/results.js */

/**
 * @file Auswertung und Ergebnisdarstellung.
 * @description Koordiniert den Testabschluss und zeigt Gesamtwertung, Prüfungsteile und Fehlerwege.
 * @author Benjamin Bennewitz [B²]
 */
window.LHUNDG_TRAINER.Results = class Results {
  /** Feste Wertungshinweise, getrennt von der Auswahl des passenden Ergebnisses. */
  static descriptions = {
    example:
      'Unverbindliches, geschätztes Beispiel. Eigene Übungswertung: 1 Punkt nur bei vollständig richtiger Auswahl; ' +
      'sonst 0 Punkte. Keine Teilpunkte. Mindestens 75 % je Teil und insgesamt (38 von 50). ' +
      'Die unbekannte Essener Teilpunktewertung und ein Nachgespräch werden nicht nachgebildet.',
    catalogue:
      'Alle Fragen dieses Lernbereichs wurden gewertet. ' +
      'Offene und unvollständige Antworten zählen als falsch.',
    kammer:
      'Diese Übungsrunde hat keine verbindliche Bestehensgrenze. ' +
      'Die prüfende Stelle beurteilt deine Sachkunde, gegebenenfalls im Gespräch.'
  };
  /** @param {TrainerSession} session Lernzustand. @param {TrainerLearningView} view Sichtbare Lernansicht. */
  constructor(session, view) {
    this.session = session;                // Gemeinsame Sitzung als einzige Quelle für Lern- und Prüfungszustand.
    this.state = session.state;            // Gemeinsam genutzter Zustand; keine zweite Kopie des Lernstands.
    this.view = view;                      // Lernansicht für Rendering, Navigation und Fokusführung.
    this.dom = window.LHUNDG_TRAINER.dom;  // Vorhandene sichere Helfer zum Erzeugen und Auffinden von DOM-Elementen.
    this.core = window.LHUNDG_CORE;        // DOM-unabhängige Regeln für Vollständigkeit, Validierung und Wertung.
  }
  /** @param {boolean} [intermediate=false] Nur vollständig beantwortete Fragen werten. @returns {Promise<void>} Abschluss. */
  async evaluate(intermediate = false) {
    const chosen = this.questionsToEvaluate(intermediate);                // Für die angeforderte Zwischen- oder Gesamtauswertung relevante Fragen.
    const runningTimedExam = this.session.timeLimit && !this.state.finished;
    if (runningTimedExam && this.session.examTimeExpired()) return this.finishOnTimeout();
    if (runningTimedExam && this.finishConfirmation) return;

    const confirmation = runningTimedExam ? new AbortController() : null;
    this.finishConfirmation = confirmation;
    let accepted;
    try {
      accepted = await this.confirmCompletion(chosen, intermediate, confirmation?.signal);
    } finally {
      if (this.finishConfirmation === confirmation) this.finishConfirmation = null;
    }
    if (!accepted || (runningTimedExam && this.state.finished)) return;
    if (runningTimedExam && this.session.examTimeExpired()) return this.finishOnTimeout();

    this.completeEvaluation(chosen, intermediate);
  }
  /** Schließt den offenen Versuch bei Fristende unabhängig von einer laufenden Bestätigungsfrage. */
  finishOnTimeout() {
    if (this.state.finished) return;
    this.finishConfirmation?.abort();
    this.state.timedOut = true;
    this.completeEvaluation(this.session.questions, false, true);
  }
  /** Zeigt einen bereits wegen Zeitablaufs abgeschlossenen Versuch ohne erneuten Abschluss. */
  restoreTimedResult() {
    this.render(this.calculate(this.session.questions), false);
    this.dom.get('result').hidden = false;
  }
  /**
   * Verwendet für manuellen und zeitbedingten Abschluss dieselbe Wertung.
   * @param {SachkundeQuestion[]} chosen Auswahl.
   * @param {boolean} intermediate Zwischenstand.
   * @param {boolean} [expired=false] Abschluss durch Fristablauf.
   */
  completeEvaluation(chosen, intermediate, expired = false) {
    const score = this.calculate(chosen);
    if (this.session.isExam && !intermediate && !this.state.finished) {
      this.onTimedFinish?.(expired);
      window.LHUNDG_TRAINER.ExamHistory?.record(this.session, score);
    }
    this.markEvaluated(chosen);  // Sichert den gegebenenfalls abgeschlossenen Test samt Bewertungen.

    this.render(score, intermediate);
    if (!this.session.isExam) window.LHUNDG_COMPANION?.summary(score);
    if (expired) {
      this.dom.get('result').hidden = false;
      return;
    }
    this.show();

    // Der optionale Unterstützungshinweis erscheint nur nach einer Gesamtauswertung mit vorhandenen Antworten.
    if (!intermediate && this.state.answers.size) {
      window.openSupportDialog?.({ automatic: true, returnFocus: this.dom.get('result') });  // Öffnet den optional vorhandenen Unterstützungshinweis mit Rückkehr zum Ergebnis.
    }
  }
  /** Beschränkt nur die Zwischenauswertung auf bereits vollständig beantwortete Fragen. */
  questionsToEvaluate(intermediate) {
    // Eine Gesamtauswertung umfasst auch offene und unvollständige Fragen.
    if (!intermediate) return this.session.questions;

    return this.session.questions.filter(question =>
      this.core.complete(question, this.state.answers.get(question.id))
    );
  }
  /**
   * @param {SachkundeQuestion[]} chosen Auswahl.
   * @param {boolean} intermediate Zwischenstand.
   * @param {AbortSignal} [signal] Schließt die offene Frage bei Fristablauf.
   * @returns {Promise<boolean>} Freigabe.
   */
  async confirmCompletion(chosen, intermediate, signal) {
    // Zwischenstände, Lernkataloge und bereits abgeschlossene Tests benötigen keine Abschlusswarnung.
    if (intermediate || !this.session.isExam || this.state.finished) return true;

    // Offene und unvollständige Fragen, die beim Abschluss null Punkte erhalten.
    const open = chosen.flatMap((question, index) =>
      this.core.complete(question, this.state.answers.get(question.id)) ? [] : [index + 1]
    );

    // Ein vollständig beantworteter Test kann ohne Warnung vor offenen Antworten ausgewertet werden.
    if (!open.length) return true;

    const accepted = await window.LHUNDG_UI.confirm({
      title: 'Test jetzt auswerten?',
      message: open.length === 1
        ? `Frage ${open[0]} ist offen oder unvollständig und zählt als falsch.`
        : `${open.length} Fragen sind offen oder unvollständig und zählen als falsch. Fragen: ${open.join(', ')}.`,
      confirmLabel: 'Jetzt auswerten',
      cancelLabel: 'Zu offener Frage',
      signal
    });
    if (!accepted && !signal?.aborted) this.view.goTo?.(chosen[open[0] - 1].id);
    return accepted;
  }
  /** @param {SachkundeQuestion[]} chosen Fragen, deren aktuelle Antworten als geprüft markiert werden. */
  markEvaluated(chosen) {
    // Nur Prüfungsmodi benötigen einen sitzungsbezogenen Abschlussstatus.
    if (this.session.isExam) this.state.finished = true;
    // Bindet jede Bewertung an die aktuelle Auswahl, damit spätere Änderungen sie ungültig machen.
    for (const question of chosen) {
      if (this.session.canShowEvaluation(question)) {
        this.state.checked.set(question.id, this.session.signature(question));
      }
    }
    this.session.persist();  // Sichert Antworten und Metadaten im zuständigen Katalog- oder Sitzungsspeicher.
    this.view.render();      // Zeigt die aktualisierten Karten und synchronisiert ihre Zustände mit der Navigation.
  }
  /** @param {SachkundeQuestion[]} chosen Auswahl. @returns {object} Gesamt- und optionale Abschnittswertung. */
  calculate(chosen) {
    // Alle nicht exakt richtigen Fragen, einschließlich offener und unvollständiger.
    const wrong = chosen.filter(
      question => !this.core.exact(this.state.answers.get(question.id) || new Set(), question.correct)
    );
    const { sections, sectionRate, passCount } = this.session.config;

    return {
      total: chosen.length,
      wrong,
      correct: chosen.length - wrong.length,
      sectionScore: sections ? this.core.evaluateSections(chosen, this.state.answers, sections, sectionRate, passCount) : null
    };
  }
  /** @param {object} score Ergebnis. @param {boolean} intermediate Zwischenstand. @returns {string} Ergebnistitel. */
  title(score, intermediate) {
    if (score.sectionScore && this.session.mode === 'essenexam') {
      return score.sectionScore.passed
        ? 'Beispieltest nach Übungswertung bestanden.'
        : 'Beispieltest: Noch ein bisschen üben.';
    }

    // Eine Zwischenauswertung behauptet noch kein abgeschlossenes Gesamtergebnis.
    if (intermediate) return 'Dein Zwischenstand';
    // Katalogauswertungen sind Lernstände und keine bestandenen Prüfungen.
    if (!this.session.isExam) return 'Deine Auswertung';
    // Die Kammerübung zeigt eine Lernquote ohne verbindliche Bestehensgrenze.
    if (this.session.config.passCount === null) return 'Deine §-11-Lernquote';

    const passed = score.sectionScore?.passed ?? score.correct >= this.session.config.passCount;
    if (this.session.config.resultKind === 'goal') return passed ? 'Übungsziel erreicht.' : 'Übungsziel noch nicht erreicht.';
    if (this.session.config.resultKind === 'written') return passed
      ? 'Computergestützten Übungsteil bestanden.' : 'Computergestützter Übungsteil nicht bestanden.';

    // Nur das Erreichen der im Profil festgelegten Grenze führt zum Titel Übungstest bestanden.
    return passed
      ? 'Übungstest bestanden.'
      : 'Noch ein bisschen üben.';
  }

  /** @param {object} score Ergebnis. @param {boolean} intermediate Zwischenstand. @returns {string} Wertungsgrenzen. */
  description(score, intermediate) {
    const { isExam, config } = this.session;    // Aktiver Wertungskontext mit seinen festgelegten Übungsgrenzen.
    const descriptions = Results.descriptions;  // Gemeinsam gepflegte Texte für Beispiel-, Katalog- und Kammerauswertung.

    // Für das Essen-Beispiel werden die eigenen Annahmen und die fehlenden Teilpunkte offengelegt.
    if (score.sectionScore) {
      if (this.session.mode === 'essenexam') return descriptions.example;
      return `Erforderlich sind insgesamt mindestens ${score.sectionScore.required} von ${score.total} richtigen Antworten und mindestens ${config.sectionRate * 100} % in jedem Sachgebiet. Die Übung zählt pro richtiger Antwort einen Punkt.`;
    }
    // Ein Zwischenstand erläutert ausdrücklich seinen auf beantwortete Fragen begrenzten Umfang.
    if (intermediate) return `Nur ${score.total} vollständig beantwortete Fragen wurden gewertet.`;
    // Ein Katalogabschluss zählt auch offene und unvollständige Antworten als falsch.
    if (!isExam) return descriptions.catalogue;
    // Die §-11-Übung darf aus einer Lernquote keine amtliche Bestehenszusage machen.
    if (config.passCount === null) return descriptions.kammer;
    if (config.maxWrong) return `In dieser Übung sind höchstens ${config.maxWrong} falsche oder offene Antworten erlaubt.`;

    return `Mindestens ${config.passCount} von ${config.examCount} sind in diesem Übungstest erforderlich. Keine Garantie für die echte Prüfung.`;
  }

  /** Zeigt den unveränderten Lernstand des vollständigen aktuellen Themenkatalogs, ohne offene Antworten zu werten. */
  showCatalogueEnd() {
    const topic = this.state.category;
    const questions = this.view.filters.catalogueQuestions();
    const groups = { correct: [], wrong: [], pending: [], open: [] };
    for (const question of questions) {
      const answer = this.state.answers.get(question.id);
      const status = !this.core.complete(question, answer) ? 'open' :
        this.state.checked.get(question.id) !== this.session.signature(question) ? 'pending' :
          this.core.exact(answer, question.correct) ? 'correct' : 'wrong';
      groups[status].push(question);
    }
    const result = this.dom.get('result');
    const stats = this.dom.node('div', undefined, 'result-stats catalogue-end-stats');
    const bar = this.dom.node('div', undefined, 'catalogue-end-progress');
    bar.setAttribute('aria-hidden', 'true');
    for (const [key, label] of [['correct', 'Richtig'], ['wrong', 'Falsch'], ['pending', 'Ungeprüft'], ['open', 'Offen']]) {
      const stat = this.createStat(String(groups[key].length), label);
      stat.className += ` catalogue-end-${key}`;
      stats.append(stat);
      const segment = this.dom.node('span', undefined, `catalogue-end-segment-${key}`);
      segment.style.setProperty('--segment-weight', String(groups[key].length));
      bar.append(segment);
    }
    const actions = this.dom.node('div', undefined, 'catalogue-end-actions');
    /** Gibt der ersten Ergebnisaktion das höchste visuelle Gewicht. */
    const add = (label, action) => actions.append(this.dom.button(label, actions.children.length ? 'secondary' : 'primary', action));
    if (groups.open.length) add(`Offene Fragen beantworten (${groups.open.length})`, () => this.view.goTo(groups.open[0].id, { keepFilters: true }));
    if (groups.pending.length) add(`Antworten auswerten (${groups.pending.length})`, () => { this.markEvaluated(groups.pending); this.showCatalogueEnd(); });
    if (groups.wrong.length) add(`Fehler wiederholen (${groups.wrong.length})`, () => this.view.review.start(topic));
    const practice = this.dom.button('Wissen im Übungstest prüfen', actions.children.length ? 'secondary' : 'primary',
      () => window.LHUNDG_TRAINER.openFreeExamConfigurator(practice, topic));
    practice.setAttribute('aria-haspopup', 'dialog');
    actions.append(practice);
    const catalogues = this.dom.node('a', 'Anderen Katalog wählen ↗', 'button secondary');
    catalogues.href = 'index.html#kataloge';
    const exits = this.dom.node('div', undefined, 'catalogue-end-actions catalogue-end-exit');
    exits.append(catalogues, this.dom.button('Zur letzten Fragenseite', 'secondary', () => { this.view.closeCatalogueEnd(); this.dom.get('next').focus(); }));
    result.replaceChildren(this.dom.node('h3', `${topic === 'all' ? this.session.config.title : topic} · Katalogende`),
      this.dom.node('p', 'Du hast das Ende dieses Lernbereichs erreicht. Wie möchtest du weitermachen?'), stats, bar, actions, exits);
    this.view.catalogueEndVisible = true;
    this.show();
  }

  /** @param {object} score Ergebnis. @param {boolean} intermediate Zwischenstand. */
  render(score, intermediate) {
    this.view.catalogueEndVisible = false;
    const result = this.dom.get('result');  // Vorhandener Ergebnisbereich, dessen bisheriger Inhalt vollständig ersetzt wird.

    result.replaceChildren(
      this.dom.node('h3', this.title(score, intermediate)),
      this.dom.node('p', this.description(score, intermediate)),
      this.createStats(score)
    );
    if (!intermediate && this.session.config.resultNote) {
      result.append(this.dom.node('p', this.session.config.resultNote));
    }
    // Nur Profile mit Abschnitten erhalten zusätzlich die getrennten Teilergebnisse.
    if (score.sectionScore) this.appendSections(result, score.sectionScore);
    if (!intermediate && this.session.freeSettings) {
      const topics = this.dom.node('div', undefined, 'result-stats');
      for (const topic of this.session.freeSettings.topics) {
        const questions = this.session.questions.filter(question => this.core.learningTopics(question).includes(topic));
        if (questions.length) topics.append(this.createStat(`${questions.filter(q => !score.wrong.includes(q)).length} / ${questions.length}`, topic));
      }
      result.append(this.dom.node('h4', 'Ergebnis nach Themengebieten'), topics,
        this.dom.node('p', 'Eine Frage kann mehreren Themen zugeordnet sein. Nur die Gesamtquote entscheidet über das Übungsziel.', 'microcopy'));
    }
    // Fehlernavigation erscheint nur, wenn es falsche oder offene Fragen gibt.
    if (score.wrong.length) {
      result.append(
        this.dom.node('p', 'Zu einer falschen oder offenen Frage springen:'),
        this.createErrors(score.wrong)
      );
    }
    result.append(this.createActions(score.wrong.some(question => this.state.checked.has(question.id))));
  }

  /** @param {object} score Ergebnis. @returns {HTMLElement} Gesamtstatistik. */
  createStats(score) {
    const stats = this.dom.node('div', undefined, 'result-stats');                               // Container der drei Gesamtkennzahlen.
    const percent = score.total ? `${Math.round((score.correct / score.total) * 100)} %` : '–';  // Gerundete Trefferquote; bei leerer Zwischenauswertung steht ein Gedankenstrich.

    stats.append(
      this.createStat(`${score.correct} / ${score.total}`, 'richtig'),
      this.createStat(percent, 'richtige Antworten'),
      this.createStat(String(score.wrong.length), 'falsch / offen')
    );

    return stats;
  }

  /** @param {string} value Wert. @param {string} label Bedeutung. @returns {HTMLElement} Kennzahl. */
  createStat(value, label) {
    const stat = this.dom.node('div', undefined, 'result-stat');  // Einheitliche Darstellung einer Kennzahl mit lesbarer Bedeutung.

    stat.append(this.dom.node('strong', value), this.dom.node('span', label));

    return stat;
  }

  /** @param {HTMLElement} result Ergebnisbereich. @param {object} score Abschnittswertung. */
  appendSections(result, score) {
    const sections = this.dom.node('div', undefined, 'result-stats');  // Separater Kennzahlenbereich für die drei Prüfungsteile.

    // Zeigt jeden Prüfungsteil mit seiner eigenen, separat zu erreichenden Grenze.
    for (const section of score.sections) sections.append(this.createSectionStat(section));

    const essen = this.session.mode === 'essenexam';
    result.append(
      this.dom.node('h4', essen ? 'Alle drei Teile müssen mindestens 75 % erreichen.' : 'Ergebnis je Sachgebiet'),
      sections,
      this.dom.node('p', essen
        ? 'Die Verteilung 17 / 17 / 16 ist unsere Annahme. Ein gutes Gesamtergebnis gleicht einen nicht bestandenen Teil nicht aus.'
        : 'Die Fragenverteilung je Sachgebiet ist eine Annahme dieser Übung.')
    );
  }

  /** Zeigt Quote und separat zu erreichende Grenze eines Prüfungsteils. */
  createSectionStat(section) {
    const stat = this.createStat(`${section.correct} / ${section.total}`, section.label);  // Erreichte Punktzahl im Verhältnis zum Umfang dieses Teils.
    const status = section.passed ? 'Erreicht' : 'Nicht erreicht';                         // Aussage, ob die eigene Teilgrenze erreicht wurde.

    stat.append(this.dom.node('p', `${status} · mindestens ${section.required} richtig`));

    return stat;
  }

  /** @param {SachkundeQuestion[]} wrong Falsche oder offene Fragen. @returns {HTMLElement} Fehlernavigation. */
  createErrors(wrong) {
    const errors = this.dom.node('div', undefined, 'error-number-grid');  // Tastaturbedienbares Raster der falschen und offenen Fragen.

    // Verbindet jede falsche oder offene Frage mit ihrer Position und einem direkten Rücksprung.
    for (const question of wrong) {
      const number = this.session.questions.indexOf(question) + 1;                                        // Position dieser Frage innerhalb der aktuellen Testfolge.
      const button = this.dom.button(String(number), 'error-number', () => this.view.goTo(question.id));  // Rücksprung zur konkreten Frage, ohne die Herkunftsnummer zu verlieren.

      button.setAttribute('aria-label', `Zu Frage ${number} wechseln`);
      errors.append(button);
    }

    return errors;
  }

  /** @param {boolean} hasErrors Fehlerwiederholung anbieten. @returns {HTMLElement} Ergebnisaktionen. */
  createActions(hasErrors) {
    const actions = this.dom.node('div', undefined, 'result-actions');
    const studyGroup = this.dom.node('div', undefined, 'result-action-group result-action-group-study');
    const leaveGroup = this.dom.node('div', undefined, 'result-action-group result-action-group-leave');

    if (this.session.isExam) {
      if (hasErrors) studyGroup.append(this.dom.button('Fehler ansehen', 'primary result-action-main', () => this.view.review.show()));
      studyGroup.append(this.dom.button('Testfragen ansehen', hasErrors ? 'secondary result-action-support' : 'primary result-action-main', () => this.close()));

      const catalogues = this.dom.node('a', 'Zu den Lernkatalogen ↗', 'button secondary result-action-exit');
      catalogues.href = 'index.html#kataloge';
      const overview = this.dom.node('a', 'Zur Ergebnisübersicht ↗', 'button secondary result-action-exit');
      overview.href = 'index.html#testergebnisse';
      leaveGroup.append(catalogues, overview);
      actions.append(studyGroup, leaveGroup);
    } else {
      studyGroup.append(this.dom.button('Weiterlernen', 'primary result-action-main', () => this.continueLearning()));
      if (hasErrors) {
        studyGroup.append(this.dom.button('Fehler ansehen', 'secondary result-action-support', () => this.view.review.show()));
        studyGroup.append(this.dom.button('Fehler wiederholen', 'secondary result-action-support', () => this.repeatErrors()));
      }
      leaveGroup.append(this.dom.button('Ergebnis schließen', 'secondary result-action-exit', () => this.close()));
      actions.append(studyGroup, leaveGroup);
    }

    return actions;
  }

  /** Schließt das Ergebnis und setzt das Lernen bei der nächsten offenen Frage fort. */
  continueLearning() {
    this.dom.get('result').hidden = true;
    this.view.resume();  // Sucht die nächste offene Frage, bei Bedarf wieder vom Kataloganfang.
  }

  /** Schließt das Ergebnis und gibt den Fokus an die Auswertungsaktion zurück. */
  close() {
    this.dom.get('result').hidden = true;
    this.dom.get('evaluate').focus();
  }

  /** Aktiviert die vorhandene Fehlerfilterung und fokussiert die erste Fehlerfrage. */
  repeatErrors() {
    this.dom.get('result').hidden = true;
    this.view.review.start();  // Zeigt die Fehlerliste und setzt den Fokus auf ihre erste passende Frage.
  }

  /** Macht das Ergebnis sichtbar und verschiebt den Fokus ohne unkontrollierten Scrollsprung. */
  show() {
    const result = this.dom.get('result');  // Ergebnis als gemeinsames Ziel für Sichtbarkeit, Tastaturfokus und Rückkehr aus dem Dialog.

    result.hidden = false;
    result.focus({ preventScroll: true });
    this.view.reveal(result);
  }
};
