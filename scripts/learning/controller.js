/* scripts/learning/controller.js */

/**
 * @file Initialisierung und Bedienaktionen des Trainers.
 * @description Verbindet vorhandene Controls mit Lernansicht, Auswertung und Sicherungen.
 * @author Benjamin Bennewitz [B²]
 */
window.LHUNDG_TRAINER.Controller = class Controller {
  /** @param {TrainerSession} session Zustand. @param {TrainerLearningView} view Ansicht. */
  constructor(session, view) {
    this.session = session;                                             // Gemeinsame Sitzung als einzige Quelle für Lern- und Prüfungszustand.
    this.view = view;                                                   // Lernansicht für Rendering, Navigation und Fokusführung.
    this.dom = window.LHUNDG_TRAINER.dom;                               // Vorhandene sichere Helfer zum Erzeugen und Auffinden von DOM-Elementen.
    this.results = new window.LHUNDG_TRAINER.Results(session, view);    // Auswertung und Ergebnisdarstellung für diese Sitzung.
    this.progress = new window.LHUNDG_TRAINER.Progress(session, view);  // Import und Export der Kataloglernstände.
    if (session.isExam) this.timer = new ExamTimer(session, this.results, this.dom);
    this.keyboard = new window.LHUNDG_TRAINER.Keyboard(view);           // Tastatursteuerung mit denselben Navigationsaktionen wie die Oberfläche.
  }

  /** Verbindet die Oberfläche und stellt den zuletzt gespeicherten Lernbereich dar. */
  start() {
    this.configureControls();           // Stellt die Oberfläche auf den aktiven Lern- oder Prüfungsmodus ein.
    this.configureTestOptions();        // Passt die Testauswahl an die aktuelle Bildschirmbreite an.
    this.showExampleNotice();           // Kennzeichnet jedes Prüfungsprofil als unverbindliche Simulation.
    this.configureIndexing();           // Schließt Prüfungs- und TV-Varianten von der Suchmaschinenindexierung aus.
    this.bindNavigation();              // Verbindet Katalogwechsel, Ansichtswechsel und Blätteraktionen.
    this.bindFilters();                 // Aktiviert Textsuche, Themenauswahl und Lernstatusfilter.
    this.bindTools();                   // Verbindet Auswertung, Rücksetzen und Lernstandsicherungen mit der Oberfläche.
    this.keyboard.bind();               // Ergänzt TV-Tasten und die gesonderte Navigation in den Fragenrastern.
    this.view.initialize();             // Baut Filter, Fragenübersicht und die gespeicherte Lernposition auf.
    this.openRequestedQuestion();
    if (this.examNavigation) /** Übergibt den bestätigten Abbruch an die Lernsteuerung. */ this.examNavigation.onDiscard = () => this.timer?.stop(false);
    this.timer?.start();
    this.session.rememberExam();
    this.session.showStorageWarning();  // Meldet beim Wiederherstellen bereits erkannte Speicherprobleme.
    this.handleRequestedTool();         // Öffnet oder markiert ein über den Header angefordertes Werkzeug.
  }

  /** Öffnet einen direkten Fragenlink nur im Lernbereich und löst frühere IDs auf. */
  openRequestedQuestion() {
    if (this.session.isExam || !this.session.params.has('frage')) return;
    const id = window.LHUNDG_CORE.parseQuestionId(this.session.params.get('frage'));
    if (this.session.questions.some(question => question.id === id)) this.view.goTo(id, { persist: false });
    else window.LHUNDG_UI.toast('Die verlinkte Frage wurde nicht gefunden.');
  }

  /** Initialisiert die zum aktiven Lern- und Prüfungsmodus passenden Controls. */
  configureControls() {
    this.configureLearningControls();  // Synchronisiert Katalog, Ansicht und Feedback-Sperre.
    this.configureExamControls();      // Setzt die Testauswahl und die zum Modus passenden Abschlussaktionen.
    this.view.updateFeedbackToggle();  // Aktualisiert Beschriftung und zugänglichen Zustand der Einzelprüfung.
    this.updateTestProfile();          // Zeigt Beschreibung und Umfang des gerade ausgewählten Testprofils.
  }

  /** Stellt Katalog, Ansicht und Feedback-Sperre für den aktiven Modus ein. */
  configureLearningControls() {
    const { state, config, isExam } = this.session;  // Ansicht, Profiltexte und Testsperre des aktuellen Modus.

    this.dom.get('modeTitle').textContent = config.title;
    this.dom.get('viewSelect').value = state.view;
    this.dom.get('instantFeedback').disabled = isExam;
  }

  /** Stellt Testauswahl, Abschlussaktionen und die einmalige Startmeldung ein. */
  configureExamControls() {
    const { mode, isExam } = this.session;                           // Aktiver Modus für Auswahl und Beschriftung der Testaktionen.
    const defaultTest = this.session.config.defaultExam ?? 'exam34';

    this.dom.get('intermediate').hidden = isExam;
    this.dom.get('abortExam').hidden = !isExam || this.session.state.finished;
    // Ein laufender Test wird als Simulation abgeschlossen, ein Lernkatalog als Katalog ausgewertet.
    this.dom.get('evaluate').textContent = isExam ? 'Simulation auswerten' : 'Katalog auswerten';
    // Prüfungen bieten die nächste offene Frage, Kataloge die normale Lernfortsetzung an.
    this.dom.get('resume').textContent = isExam ? 'Nächste offene Frage →' : 'Weiterlernen →';
    // Ein aktiver Test behält sein Profil; Lernkataloge erhalten das dazu passende Startprofil.
    this.dom.get('testSelect').value = isExam && !this.session.freeSettings ? mode : defaultTest;

    // Nur ein gestarteter Test benötigt den Hinweis auf die bis zum Abschluss gesperrten Lösungen.
    if (isExam) {
      // Erklärt den gestarteten Prüfungsmodus und die bis zur Gesamtauswertung gesperrten Lösungen.
      window.LHUNDG_UI.toast(
        'Test gestartet. Antworten werden erst bei der Auswertung aufgelöst. Dein Katalog-Lernstand bleibt erhalten.'
      );
    }
  }

  /** Hält Testoptionen auf kleinen Bildschirmen zunächst geschlossen. */
  configureTestOptions() {
    if (document.body.classList.contains('learning-page')) {
      document.querySelector('.test-options').open = true;
      return;
    }
    const mobile = matchMedia('(max-width: 800px)');          // Beobachtet den Wechsel zur kompakten Ansicht bis 800 Pixel.
    const options = document.querySelector('.test-options');  // Aufklappbarer Bereich für Testprofile und Teststart.

    options.open = !mobile.matches;
    // Reagiert auch nach dem Start auf einen Wechsel zwischen mobiler und breiter Ansicht.
    mobile.addEventListener('change', event => {
      options.open = !event.matches;
    });
  }

  /** Kennzeichnet jede Prüfungssimulation mit Profil, eigener Annäherung und nachvollziehbarer Einordnung. */
  showExampleNotice() {
    const notice = this.dom.get('exampleNotice');
    notice.hidden = !this.session.isExam;
    if (notice.hidden) return;
    const example = this.session.mode === 'essenexam';
    const link = this.dom.node('a', 'Grundlage und Annahmen');
    const { examInfo, certificateScope, title } = this.session.config;
    const category = window.LHUNDG_TRAINER.certificateLabels[certificateScope];
    if (this.session.freeSettings) {
      const { count, percent, minutes } = this.session.freeSettings;
      notice.textContent = `${title} · ${count} Fragen · ${percent} % zum Bestehen · ${minutes === null ? 'Kein Zeitlimit' : minutes + ' Minuten'}. Freier Übungstest, keine amtliche Prüfung.`;
      return;
    }
    link.href = examInfo || (example ? 'gut-zu-wissen.html#essen-beispiel' : 'gut-zu-wissen.html#simulation');
    notice.replaceChildren(
      this.dom.node('strong', title + ' · '),
      document.createTextNode(`${category}. Unverbindliche, geschätzte Prüfungssimulation. `),
      link
    );
  }

  /** Hält Prüfungen und TV-Varianten außerhalb der Suchmaschinenindexierung. */
  configureIndexing() {
    // Prüfungsfolgen und TV-Varianten sollen keine eigenen Suchmaschinentreffer erzeugen.
    if (this.session.isExam || this.session.params.has('tv') || this.session.params.has('frage')) {
      document.querySelector('meta[name=robots]').content = 'noindex,follow';
    }
  }

  /** Synchronisiert Erklärung und Startbeschriftung mit dem ausgewählten Testprofil. */
  updateTestProfile() {
    const profile = this.session.profiles[this.dom.get('testSelect').value];  // Profil, das gerade in der Testauswahl gewählt ist.

    const scopeNote = profile.certificateScope === 'para3'
      ? ' Ob für § 10 oder § 11 dieselben Bedingungen gelten, ist für dieses Profil nicht bestätigt.'
      : '';
    this.dom.get('testDescription').textContent = `${profile.description}${scopeNote}`;
    const info = this.dom.get('testInfoLink');
    info.href = profile.examInfo || 'gut-zu-wissen.html#testreihen';
    info.textContent = profile.examInfo ? 'Grundlage und Annahmen' : 'Welche Testreihe passt zu mir?';
    this.dom.get('startExam').textContent =
      `${this.session.isExam ? 'Neuen Test' : 'Test'} starten · ${profile.examCount} ↗`;
  }

  /** Bindet Katalogwechsel, Blättern und Ansichtswechsel an. */
  bindNavigation() {
    this.dom.get('testSelect').addEventListener('change', () => this.updateTestProfile());                     // Zeigt vor dem Start die Bedingungen des ausgewählten Prüfungsprofils.
    this.dom.get('startExam').addEventListener('click', () => this.startExam());                               // Startet die ausgewählte Testreihe und schützt einen laufenden Stand vor unbeabsichtigtem Neustart.
    this.dom.get('previous').addEventListener('click', () => this.view.step(-1));                              // Blättert zur vorherigen sichtbaren Fragenseite.
    /* Der letzte Testschritt verwendet dieselbe Auswertung und Abschlusswarnung wie die vorhandene Aktion. */
    this.dom.get('next').addEventListener('click',
      /** Prüft den aktuellen Ansichtsstatus vor der Aktion. */
      () => {
        if (this.view.filters.canCompleteExam()) this.results.evaluate(false);
        else if (this.view.filters.canCompleteCatalogue()) this.results.showCatalogueEnd();
        else this.view.step(1);
      });
    this.dom.get('resume').addEventListener('click', () => this.view.resume());                                // Öffnet die nächste noch unvollständig beantwortete Frage.
    const tv = document.getElementById('tvToggle');
    tv?.addEventListener('click',
      /** Ermittelt die aktive Position erst zum Zeitpunkt der Aktion. */
      () => {
        const current = this.session.state.view;
        if (current !== 'tv') this.previousView = current;
        this.view.changeView(current === 'tv' ? this.previousView || 'focus' : 'tv');
      });
    this.dom.get('viewSelect').addEventListener('change', event => this.view.changeView(event.target.value));  // Wechselt Fokus-, Listen- oder TV-Ansicht mit passender Position.
    this.dom.get('instantFeedback').addEventListener('click', () => this.view.toggleFeedback());               // Schaltet die manuelle Einzelprüfung im Lernmodus um.
  }

  /**
   * Verbindet die vorhandenen Filter und die direkten Such-/Merklistenaktionen.
   *
   * @returns {void} Kein Rückgabewert.
   */
  bindFilters() {
    this.view.review.bind();
    this.view.filters.bind();  // Verwendet ausschließlich die Filtersteuerung der bestehenden Lernansicht.
  }



  /** Bindet Auswertung, Rücksetzen und Dateisicherung an bestehende Bedienelemente an. */
  bindTools() {
    this.dom.get('intermediate').addEventListener('click', () => this.results.evaluate(true));              // Wertet nur bereits vollständig beantwortete Fragen als Zwischenstand aus.
    this.dom.get('evaluate').addEventListener('click', () =>
      this.view.review.active ? this.view.review.primaryAction() : this.results.evaluate(false));                 // Wertet die Wiederholungsrunde oder den Katalog aus.
    this.dom.get('abortExam').addEventListener('click', () => this.examNavigation?.abort());
    this.dom.get('reset').addEventListener('click', () => this.reset());                                    // Fragt vor dem Löschen des aktuellen Lernstands ausdrücklich nach.
    this.dom.get('exportProgress').addEventListener('click', () => this.progress.export());                 // Stellt eine lokale Sicherung aller Kataloglernstände bereit.
    this.dom.get('importProgress').addEventListener('change', event => this.progress.import(event));        // Prüft die ausgewählte Sicherungsdatei vor Bestätigung und Zusammenführung.
    this.dom.get('importTrigger').addEventListener('click', () => this.dom.get('importProgress').click());  // Öffnet die vorhandene Dateiauswahl ohne automatische Dateiübernahme.
  }

  /** @returns {Promise<void>} Rücksetzen nach ausdrücklicher Bestätigung. */
  async reset() {
    const activeExam = this.examNavigation?.active;
    const accepted = activeExam
      ? await this.examNavigation.approve('Test abbrechen und neu starten')
      : await this.confirmReset();
    if (!accepted) return;

    if (this.session.freeSettings) {
      let url;
      try { url = window.LHUNDG_TRAINER.FreeExam.createUrl(this.session.freeSettings); }
      catch (error) { window.LHUNDG_UI.toast(error.message, { type: 'warning' }); return; }
      if (this.session.state.view === 'tv') url.searchParams.set('tv', '1');
      if (activeExam) this.examNavigation.discard();
      location.replace(url);
      return;
    }

    if (this.session.isExam) {
      const discarded = activeExam && this.examNavigation.discard();
      if (!discarded && !activeExam) {
        this.session.reset();
        this.session.examStarted = false;
        this.session.deadline = null;
        this.session.persist();
      }
      const url = new URL(location.href);
      url.searchParams.delete('attempt');
      if (discarded) location.replace(url);
      else location.assign(url);
      return;
    }

    this.session.reset();  // Leert nur den aktuellen Lernbereich; andere Kataloge bleiben erhalten.
    this.dom.get('result').hidden = true;
    this.session.persist();                                                                  // Sichert Antworten und Metadaten im zuständigen Katalog- oder Sitzungsspeicher.
    this.view.goTo(this.session.questions[0].id);                                            // Öffnet die Zielkarte ohne aktive Filter und führt den Fokus zur Frage.
    window.LHUNDG_UI.toast('Dieser Lernbereich wurde zurückgesetzt.', { type: 'success' });  // Bestätigt das abgeschlossene Rücksetzen ausschließlich dieses Lernbereichs.
  }

  /** Fragt die bestehende Bestätigung ab, bevor Antworten oder Markierungen gelöscht werden. */
  confirmReset() {
    return window.LHUNDG_UI.confirm({
      title: 'Lernbereich zurücksetzen?',
      message: 'Antworten, Bewertungen und Merkliste in diesem Lernbereich werden gelöscht. Andere Lernbereiche bleiben erhalten.',
      confirmLabel: 'Ja, zurücksetzen',
      cancelLabel: 'Nein, weiterlernen',
      danger: true
    });
  }
  /** @returns {Promise<void>} Startet eine neue Auswahl im sitzungsbezogenen Prüfungsspeicher. */
  async startExam() {
    const mode = this.dom.get('testSelect').value;                                                             // Gewünschter Testmodus aus der Testauswahl.
    const profile = this.session.profiles[mode];                                                               // Vorgaben für Fragenquelle und Umfang dieses Tests.
    const pool = window.LHUNDG_CORE.uniqueQuestionGroups(window.LHUNDG_DATA[profile.pool]);  // Bestätigte Dubletten nur einmal ziehen.
    const selected = window.LHUNDG_CORE.randomQuestions(pool, profile.examCount);
    const url = new URL(location.href);                                                                        // Adresse, in der Modus und konkrete Fragenfolge festgehalten werden.

    url.search = '';
    url.hash = 'trainer';
    url.searchParams.set('mode', mode);
    url.searchParams.set('ids', selected.map(question => question.id).join(','));
    // Die gewählte TV-Ansicht gilt auch für den neu gestarteten Test.
    if (this.session.state.view === 'tv') url.searchParams.set('tv', '1');
    if (this.examNavigation) return this.examNavigation.move(url, 'Test abbrechen und neu starten');
    location.assign(url);
  }

  /** Öffnet die Rücksetzbestätigung oder markiert das angeforderte Dateiwerkzeug. */
  handleRequestedTool() {
    const actions = { import: 'importTrigger', export: 'exportProgress', reset: 'reset' };  // Zuordnung erlaubter URL-Aktionen zu ihren Bedienelementen.
    const action = this.session.params.get('action');
    const button = actions[action];

    // Ohne zugeordnetes Werkzeug wird weder der Fokus verschoben noch ein Auftrag ausgeführt.
    if (!button) return;

    const url = new URL(location.href);  // Kopie der Adresse zum Entfernen des bereits behandelten Auftrags.

    url.searchParams.delete('action');
    history.replaceState(null, '', url);  // Aktualisiert die Adresse ohne Seitenreload und ohne zusätzlichen Verlaufseintrag.
    const control = this.dom.get(button);
    const menuToggle = document.querySelector('.header-menu-toggle[aria-expanded="false"]');
    const inClosedMenu = control.closest('.header-navigation-panel[hidden]');

    if (inClosedMenu && menuToggle) {
      if (action === 'reset') menuToggle.focus();
      else menuToggle.click();
    }
    if (!inClosedMenu || action !== 'reset') control.focus();
    if (action === 'reset') {
      this.reset();
      return;
    }

    window.LHUNDG_UI.toast(
      'Das gewünschte Werkzeug ist oben in der Navigation markiert. Klicke darauf, um fortzufahren.'
    );
  }
};

/** Zeigt die Frist des aktiven Prüfungsversuchs und meldet genau einen Ablauf. */
class ExamTimer {
  /**
   * @param {TrainerSession} session Aktiver Prüfungsversuch.
   * @param {Results} results Bestehende Prüfungswertung.
   * @param {object} dom DOM-Helfer des Trainers.
   */
  constructor(session, results, dom) {
    this.session = session;
    this.results = results;
    this.clock = dom.get('examClock');
    this.value = dom.get('examClockValue');
    this.notice = dom.get('examClockNotice');
    this.resultButton = dom.get('examClockResult');
    this.countdown = dom.get('examStartCountdown');
    this.digit = dom.get('examStartDigit');
    this.resultButton.addEventListener('click', () => this.results.show());
    /** Beendet einen abgelaufenen Test über die reguläre Auswertung. */
    this.results.onTimedFinish = expired => this.stop(expired);
  }

  /** Bindet die Uhr einmal und gleicht sie nach Sichtbarkeitswechseln oder Navigation ab. */
  start() {
    if (this.started) return;
    this.started = true;
    if (this.session.state.finished) {
      if (this.session.state.timedOut) {
        this.stop(true);
        this.results.restoreTimedResult();
      }
      return;
    }
    if (this.session.examStarted) {
      this.showClock();
      return;
    }
    this.countdownUntil = Date.now() + 3000;
    this.countdown.addEventListener('cancel', event => event.preventDefault());
    this.countdown.showModal();
    this.countdownTick();
  }

  /** Die Prüfungsfrist beginnt erst mit dem Startsignal. */
  countdownTick = /** Hält den Zeitabgleich für den laufenden Test erreichbar. */ () => {
    const remaining = this.countdownUntil - Date.now();
    const seconds = Math.ceil(remaining / 1000);
    this.digit.textContent = seconds > 0 ? String(seconds) : 'Start!';
    if (seconds > 0) {
      this.timeout = setTimeout(this.countdownTick, remaining - (seconds - 1) * 1000);
      return;
    }
    this.session.startExamClock();
    this.showClock();
    this.countdownClose = setTimeout(() => this.countdown.close(), 450);
  };

  /** Startet nur die Restzeitanzeige, wenn diese Simulation eine Frist hat. */
  showClock() {
    if (!this.session.timeLimit) return;
    this.lifecycle = new AbortController();
    const options = { signal: this.lifecycle.signal };
    window.addEventListener('pageshow', this.tick, options);
    window.addEventListener('pagehide', () => clearTimeout(this.timeout), options);
    document.addEventListener('visibilitychange', this.tick, options);
    this.clock.hidden = false;
    this.tick();
  }

  /** Leitet die Anzeige immer aus dem Endzeitpunkt ab, auch nach verzögerten Aufrufen. */
  tick = /** Prüft die verbleibende Zeit anhand des Endzeitpunkts. */ () => {
    clearTimeout(this.timeout);
    if (!this.lifecycle || this.session.state.finished) return;

    const remaining = this.session.deadline - Date.now();
    if (remaining <= 0) {
      this.results.finishOnTimeout();
      return;
    }
    const seconds = Math.ceil(remaining / 1000);
    const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
    this.value.textContent = `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
    this.clock.toggleAttribute('data-critical', seconds <= (this.session.config.clockWarningSeconds ?? 60));
    this.timeout = setTimeout(this.tick, remaining - (seconds - 1) * 1000);
  };

  /** @param {boolean} expired Ob die Frist abgelaufen ist. */
  stop(expired) {
    clearTimeout(this.timeout);
    clearTimeout(this.countdownClose);
    if (this.countdown.open) this.countdown.close();
    this.lifecycle?.abort();
    this.lifecycle = null;
    this.clock.hidden = true;
    if (!expired) return;
    this.notice.textContent = 'Die Prüfungszeit ist abgelaufen. Deine Auswertung ist verfügbar.';
    this.resultButton.hidden = false;
  }
}
