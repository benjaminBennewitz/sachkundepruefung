/* scripts/learning/session.js */

/**
 * @file Lernzustand und Browserspeicher.
 * @description Hält stabile Speicherschlüssel, Testauswahl und Antwortzustände zusammen.
 * @author Benjamin Bennewitz [B²]
 */
window.LHUNDG_TRAINER.Session = class Session {
  /**
   * @param {URLSearchParams} params Aktuelle URL-Parameter.
   * @param {boolean} [allowSourceCatalogues=false] Zugriff auf archivierte Quellprofile zur Datenprüfung.
   */
  constructor(params, allowSourceCatalogues = false) {
    this.learnerId = window.LHUNDG_LEARNERS?.current().id || 'standard';
    this.namedLearner = window.LHUNDG_LEARNERS?.has?.(this.learnerId) || false;
    this.learnerGeneration = window.LHUNDG_LEARNERS?.current().generation || 'legacy';
    this.params = params;
    this.resumeLearning = !params.has('mode') || params.get('fortsetzen') === '1' || params.has('frage');
    this.profiles = window.LHUNDG_TRAINER.profiles;                                             // Vorhandene Katalog- und Prüfungskonfigurationen.
    this.storageFailed = false;
    this.storageWarningShown = false;
    this.mode = this.restoreMode(allowSourceCatalogues);
    this.config = this.freeSettings ? window.LHUNDG_TRAINER.FreeExam.profile(this.freeSettings) : this.profiles[this.mode];                                                     // Konfiguration des für diese Sitzung ausgewählten Profils.
    this.isExam = Number.isInteger(this.config.examCount);                                      // Ein festgelegter Testumfang kennzeichnet einen Prüfungsmodus.

    const minutes = this.config.durationMinutes;
    const timeLimit = Number.isFinite(minutes) ? Math.ceil(minutes * 60_000) : 0;
    this.timeLimit = this.isExam && Number.isSafeInteger(timeLimit) && timeLimit > 0 ? timeLimit : 0;
    this.questions = this.selectQuestions();                      // Konkreter Katalog oder konkrete Testfolge dieser Sitzung.
    this.kind = this.isExam ? 'sessionStorage' : 'localStorage';  // Tests bleiben in sessionStorage; Kataloge verwenden localStorage.
    this.answerKey = this.getAnswerKey();                         // Bestehender Schlüssel für Antworten dieses Katalogs oder Tests.
    this.metaKey = this.getMetaKey();                             // Passender Schlüssel für Position, Merker und Bewertungssignaturen.

    const examMeta = this.isExam ? this.readMeta() : {};
    const savedDeadline = this.timeLimit ? examMeta.deadline : null;
    this.examStarted = examMeta.examStarted === true || Boolean(savedDeadline || (!this.timeLimit && !Object.hasOwn(examMeta, 'examStarted') && examMeta.position));
    this.deadline = Number.isSafeInteger(savedDeadline) && savedDeadline > 0 ? savedDeadline : null;
    this.state = this.restoreState();  // Zentraler wiederhergestellter Zustand für Antworten, Merker und Anzeige.
    this.restoreChecked();             // Übernimmt nur Bewertungen, die noch zur aktuellen Antwortsignatur passen.
  }
  /**
   * Löst öffentliche Links in den Themenpool oder eine bekannte Simulation auf.
   * @param {boolean} allowSourceCatalogues Zugriff für die Prüfung historischer Daten.
   * @returns {string} Bekannter Modus.
   */
  restoreMode(allowSourceCatalogues) {
    const requested = this.params.get('mode');
    if (requested === 'freeexam') {
      this.freeSettings = window.LHUNDG_TRAINER.FreeExam?.restore(this.params);
      if (this.freeSettings) return requested;
      window.LHUNDG_UI.toast('Dieser freie Test ist nicht mehr in der aktuellen Sitzung verfügbar.', { type: 'warning' });
    }
    if (!allowSourceCatalogues) {
      if (requested === null || requested === 'all') return 'all';
      if (Object.hasOwn(this.profiles, requested) && Number.isInteger(this.profiles[requested].examCount)) return requested;
      this.params.set('mode', 'all');
      this.params.delete('run');
      const url = new URL(location.href);
      url.searchParams.set('mode', 'all');
      url.searchParams.delete('run');
      history.replaceState(null, '', url);
      return 'all';
    }
    if (this.params.has('mode')) return Object.hasOwn(this.profiles, requested) ? requested : 'all';
    const summary = this.read('localStorage', 'lhundg-overview-v1');
    const profile = this.profiles[summary?.mode];
    if (!summary || summary.version !== 1 || !Object.hasOwn(this.profiles, summary.mode) ||
      Number.isInteger(profile.examCount)) return 'all';
    const currentCount = window.LHUNDG_DATA[profile.pool].length;
    const previousAllPool = summary.mode === 'all' && Number.isInteger(summary.total) &&
      summary.total > 0 && summary.total < currentCount;
    if (summary.total !== currentCount && !previousAllPool) return 'all';

    /* Die URL behält die wiederhergestellte Wahl auch nach Werkzeugaktionen und beim Neuladen. */
    this.params.set('mode', summary.mode);
    const url = new URL(location.href);
    url.searchParams.set('mode', summary.mode);
    history.replaceState(null, '', url);
    return summary.mode;
  }
  /** @returns {SachkundeQuestion[]} Gewählter Katalog oder wiederherstellbarer Test. */
  selectQuestions() {
    const pool = this.freeSettings ? window.LHUNDG_TRAINER.FreeExam.pool(this.freeSettings.topics) : window.LHUNDG_DATA[this.config.pool];  // Unveränderter Fragenpool des ausgewählten Profils.

    if (!this.isExam) {
      if (this.mode !== 'all') return pool;
      const given = this.params.get('run') || '';
      const saved = this.resumeLearning && !given && this.read('localStorage', this.getMetaKey());
      const seed = given || saved?.learningRun;
      this.learningRun = typeof seed === 'string' && /^[a-z0-9-]{8,80}$/iu.test(seed)
        ? seed
        : window.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      if (given !== this.learningRun || this.params.has('fortsetzen')) {
        const url = new URL(location.href);
        if (!this.params.has('thema') && typeof saved?.learningTopic === 'string' && saved.learningTopic !== 'all') {
          this.params.set('thema', saved.learningTopic);
          url.searchParams.set('thema', saved.learningTopic);
        }
        url.searchParams.set('run', this.learningRun);
        url.searchParams.delete('fortsetzen');
        history.replaceState(null, '', url);
      }
      return window.LHUNDG_CORE.shuffledForRun(pool, this.learningRun);
    }

    const questions = this.restoreExamQuestions(pool);  // Wiederhergestellte oder neu gezogene Prüfungsfolge.
    this.updateExamUrl(questions);                      // Hält Testfolge und Versuch für Reload und Wiederherstellung in der URL fest.

    return questions;
  }
  /** Validiert die vollständige URL-Auswahl; ungültige Folgen werden neu gezogen. */
  restoreExamQuestions(pool) {
    const ids = (this.params.get('ids') || '').split(',').filter(Boolean).map(Number);  // Aus der URL gelesene numerische Frage-IDs in ihrer angegebenen Reihenfolge.
    const byId = new Map(pool.map(question => [question.id, question]));                // Nachschlagetabelle der in diesem Prüfungspool erlaubten Fragen.
    const correctCount = ids.length === this.config.examCount;                          // Die übergebene Folge besitzt genau den vorgesehenen Testumfang.
    const uniqueIds = new Set(ids.map(this.freeSettings ? window.LHUNDG_TRAINER.FreeExam.group : window.LHUNDG_CORE.questionGroupId)).size === ids.length;  // Auch bestätigte Quellenvarianten dürfen nicht gemeinsam vorkommen.
    const knownIds = ids.every(id => byId.has(id));                                     // Jede ID gehört tatsächlich zum ausgewählten Fragenpool.

    // Nur eine vollständige, eindeutige und zum Pool gehörende ID-Folge wird unverändert wiederhergestellt.
    const groups = this.config.requiredQuestionGroups || [];
    const includesRequiredGroups = groups.every(group => group.some(id => ids.includes(id)));

    const sections = this.config.sections?.filter(section => section.drawCount) || [];
    const includesSectionCounts = sections.every(section =>
      ids.filter(id => byId.get(id)?.examSection === section.id).length === section.drawCount);

    if (correctCount && uniqueIds && knownIds && includesRequiredGroups && includesSectionCounts) {
      const attempt = this.params.get('attempt') || '';
      if ((this.timeLimit || this.freeSettings) && /^[a-z0-9-]{8,80}$/u.test(attempt)) this.attempt = attempt;
      return ids.map(id => byId.get(id));
    }

    return this.drawExamQuestions(pool, byId, groups);
  }
  /**
   * Zieht optionale Pflichtgruppen und füllt die übrigen Positionen zufällig ohne Wiederholung.
   * @param {SachkundeQuestion[]} pool Verfügbare Fragen des Profils.
   * @param {Map<number, SachkundeQuestion>} byId Zugriff auf Fragen nach ID.
   * @param {number[][]} groups Optionale Gruppen, die je mindestens einmal vorkommen sollen.
   * @returns {SachkundeQuestion[]} Zufällige Folge im konfigurierten Testumfang.
   */
  drawExamQuestions(pool, byId, groups) {
    const { randomQuestions, uniqueQuestionGroups } = window.LHUNDG_CORE;
    const count = this.config.examCount;
    const sections = this.config.sections?.filter(section => section.drawCount) || [];
    if (sections.length) {
      const selected = sections.flatMap(section => randomQuestions(
        pool.filter(question => question.examSection === section.id), section.drawCount
      ));
      return randomQuestions(selected, count);
    }
    if (!groups.length) return randomQuestions(uniqueQuestionGroups(pool), count);

    const required = new Set(groups.map(group => randomQuestions(group, 1)[0]));
    const other = pool.filter(question => !required.has(question.id));
    const selected = [...Array.from(required, id => byId.get(id)), ...randomQuestions(other, count - required.size)];
    return randomQuestions(selected, count);
  }
  /** Hält die konkrete Testfolge für Reload und Wiederherstellung in der URL fest. */
  updateExamUrl(questions) {
    const url = new URL(location.href);                            // Kopie der aktuellen Adresse; andere Parameter bleiben bestehen.
    const ids = questions.map(question => question.id).join(',');  // Konkrete Fragenfolge für einen stabil wiederherstellbaren Prüfungstest.

    url.searchParams.set('ids', ids);
    if (this.freeSettings) this.attempt = this.params.get('attempt');
    if (this.timeLimit || this.freeSettings) {
      this.attempt ??= window.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      url.searchParams.set('attempt', this.attempt);
    }
    history.replaceState(null, '', url);  // Aktualisiert die Adresse ohne Seitenreload und ohne zusätzlichen Verlaufseintrag.
  }
  /** @returns {string} Kennung der Fragenfolge, bei Zeitlimit zusätzlich je Prüfungsversuch. */
  examStorageId() {
    const ids = this.questions.map(question => question.id).join('-');
    return this.attempt ? `${ids}:${this.attempt}` : ids;
  }
  /** Startet nur einen neuen, tatsächlich geöffneten Prüfungsversuch. */
  startExamClock() {
    if (!this.isExam || this.examStarted || this.state.finished) return;
    this.examStarted = true;
    if (this.timeLimit) this.deadline = Date.now() + this.timeLimit;
    this.persist();
  }
  /** @returns {boolean} Ob die Frist laut absolutem Endzeitpunkt abgelaufen ist. */
  examTimeExpired() {
    return this.deadline !== null && Date.now() >= this.deadline;
  }
  /** @returns {string} Unveränderter Antwortschlüssel für Katalog oder konkrete Testfolge. */
  getAnswerKey() {
    // Prüfungsfolgen erhalten eigene Schlüssel; Kataloge behalten ihre bestehenden Antwortschlüssel.
    return this.isExam ? `lhundg-${this.mode}-v1:${this.examStorageId()}` : this.config.key;
  }
  /** @returns {string} Kompatibler Metadatenschlüssel einschließlich MG-Sondername. */
  getMetaKey() {
    const mode = this.mode === 'mgexam' ? 'exam' : this.mode;           // Behält den historischen MG-Namen exam für bereits gespeicherte Sitzungen bei.

    // Prüfungsmetadaten bleiben folgenbezogen, Katalogmetadaten bleiben modusbezogen.
    return this.isExam ? `lhundg-${mode}-meta-v2:${this.examStorageId()}` : `lhundg-meta-${this.mode}-v2`;
  }
  /** @returns {object} Validierte Metadaten oder ein leerer Ausgangszustand. */
  readMeta() {
    const meta = this.read(this.kind, this.metaKey, {});  // Gelesener Rohwert, der noch auf eine gültige Objektform geprüft wird.

    // Nur ein echtes Objekt wird als Metadaten verwendet; andere Formen fallen auf einen leeren Stand zurück.
    return meta && typeof meta === 'object' && !Array.isArray(meta) ? meta : {};
  }
  /** @returns {unknown} Gespeicherte Antworten, im Gesamtpool gegebenenfalls alter Basispool. */
  readAnswers() {
    const saved = this.read(this.kind, this.answerKey);  // Eigener Antwortstand; null bedeutet fehlend und unterscheidet sich von einem leeren Stand.

    // Nur ein fehlender Gesamtpool-Stand übernimmt den alten Basispool; ein bewusst leerer Stand bleibt leer.
    return this.mode === 'all' && saved === null
      ? this.read('localStorage', this.profiles.mg.key, {})
      : saved;
  }
  /** @returns {object} Laufender Zustand mit validierten Antworten und frischen Filtern. */
  restoreState() {
    const saved = this.isExam ? { answers: this.readAnswers(), meta: this.readMeta() } :
      window.LHUNDG_CORE.migrateLearningState(this.readAnswers(), this.readMeta(), this.questions);
    const meta = this.restoredMeta = saved.meta;
    const answers = window.LHUNDG_CORE.validAnswers(saved.answers, this.questions);
    const requestedTopic = !this.isExam && this.params.get('thema');
    const topicQuestions = requestedTopic && this.questions.filter(question =>
      window.LHUNDG_CORE.learningTopics(question).includes(requestedTopic));
    const category = topicQuestions?.length ? requestedTopic : 'all';
    const sameRun = meta.learningRun === this.learningRun && (meta.learningTopic ?? 'all') === category;
    const canResume = !this.learningRun || sameRun || (this.resumeLearning && !meta.learningRun);
    const visible = category === 'all' ? this.questions : topicQuestions;
    const index = canResume ? Math.max(0, visible.findIndex(question => question.uid === meta.position)) : 0;
    const bookmarks = new Set(this.validBookmarks(meta.bookmarks));
    return {
      answers,
      bookmarks,
      checked: new Map(),
      finished: this.isExam && meta.finished === true,
      timedOut: Boolean(this.timeLimit && meta.finished === true && meta.timedOut === true),
      view: this.restoreView(meta.view),
      instant: String(this.read('localStorage', 'lhundg-instant-feedback-v2', '1')) === '1',
      items: this.questions,
      index,
      search: '',
      status: 'all',
      category
    };
  }
  /** @param {unknown} ids Gespeicherte Markierungen. @returns {number[]} Bekannte Frage-IDs. */
  validBookmarks(ids) {
    const known = new Set(this.questions.map(question => question.id));  // IDs des aktiven Pools als Referenz für erlaubte Markierungen.

    return Array.isArray(ids) ? ids.filter(id => known.has(id)) : [];
  }
  /** @param {string} saved Gespeicherte Ansicht. @returns {string} Gültige Ansicht. */
  restoreView(saved) {
    // Ein ausdrücklicher TV-Parameter hat Vorrang vor der gespeicherten Ansicht.
    if (this.params.get('tv') === '1') return 'tv';
    if (!this.isExam && this.params.has('frage')) return 'focus';
    return ['focus', 'list', 'tv'].includes(saved) ? saved : 'focus';
  }
  /**
   * @param {SachkundeQuestion} question Frage im aktiven Lernbereich.
   * @returns {boolean} Ob die Lösung für die aktuelle Auswahl sichtbar werden darf.
   */
  canShowEvaluation(question) {
    if (this.isExam) return this.state.finished;
    return window.LHUNDG_CORE.complete(question, this.state.answers.get(question.id));
  }
  /** Übernimmt Bewertungen nur für die unveränderte Antwort und abgeschlossene Tests. */
  restoreChecked() {
    const meta = this.restoredMeta ?? this.readMeta();
    delete this.restoredMeta;
    for (const question of this.questions) {
      const signature = this.signature(question);  // Sortierte aktuelle Antwort, die exakt zur gespeicherten Bewertung passen muss.

      // Bewertungen gelten nur für dieselbe Antwortsignatur und bei Tests erst nach dem Abschluss.
      if (this.canShowEvaluation(question) && meta.checked?.[question.id] === signature) {
        this.state.checked.set(question.id, signature);
      }
    }
  }
  /** @param {SachkundeQuestion} question Frage. @returns {string} Sortierte Antwortsignatur. */
  signature(question) {
    return window.LHUNDG_CORE.answerSignature(this.state.answers.get(question.id));
  }
  /**
   * @param {'localStorage'|'sessionStorage'} kind Speicherbereich.
   * @param {string} key Speicherschlüssel.
   * @param {*} [fallback=null] Ersatz bei fehlenden oder unlesbaren Daten.
   * @returns {*} Gelesenes JSON oder Ersatz; Speicherfehler blockieren das Lernen nicht.
   */
  read(kind, key, fallback = null) {
    try {
      const raw = window[kind].getItem(this.storageKey(key));  // Ungeparster Speicherinhalt; ein fehlender Schlüssel liefert null.

      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      // Merkt den Fehler und verwendet den vom Aufrufer vorgesehenen Ersatzwert.
      this.storageFailed = true;

      return fallback;
    }
  }
  /**
   * @param {'localStorage'|'sessionStorage'} kind Speicherbereich.
   * @param {string} key Speicherschlüssel.
   * @param {*} value JSON-kompatibler Wert.
   */
  write(kind, key, value) {
    /* Ein in einem anderen Tab gelöschtes Profil darf nicht durch spätere Speicheraktionen wieder entstehen. */
    if (this.namedLearner && !window.LHUNDG_LEARNERS.has(this.learnerId, this.learnerGeneration)) return;
    try {
      window[kind].setItem(this.storageKey(key), JSON.stringify(value));
    } catch {
      // Behält die aktuellen Antworten im Arbeitsspeicher und warnt höchstens einmal.
      this.storageFailed = true;
      this.showStorageWarning();  // Warnt einmalig, während die aktuellen Antworten weiter im Arbeitsspeicher bleiben.
    }
  }
  /** @param {string} base Lernschlüssel. @returns {string} Schlüssel der beim Start gewählten Person. */
  storageKey(base) {
    return window.LHUNDG_LEARNERS?.key(base, this.learnerId) || base;
  }
  /** Meldet Speicherprobleme einmalig; der aktuelle Zustand bleibt im Arbeitsspeicher. */
  showStorageWarning() {
    // Ohne Speicherfehler oder nach bereits gezeigter Warnung wird kein weiterer Hinweis erzeugt.
    if (!this.storageFailed || this.storageWarningShown) return;

    this.storageWarningShown = true;
    // Zeigt eine bleibende Warnung mit dem Hinweis auf eine zusätzliche Dateisicherung.
    window.LHUNDG_UI.toast(
      'Dein Browser blockiert die Speicherung oder der Speicher ist voll. Du kannst weiterlernen; sichere deinen Lernstand vor dem Schließen über „Lernstand sichern“.',
      {
        type: 'warning',
        key: 'storage-failed',
        duration: 0
      }
    );
  }
  /** Sichert Antworten und Metadaten ausschließlich im aktiven Katalog oder Test. */
  persist() {
    this.write(this.kind, this.answerKey, this.serializeAnswers());  // Schreibt diesen Teil des Lernstands in den für Katalog oder Test vorgesehenen Speicher.
    // Schreibt diesen Teil des Lernstands in den für Katalog oder Test vorgesehenen Speicher.
    this.write(this.kind, this.metaKey, {
      version: 2,
      bookmarks: [...this.state.bookmarks],
      checked: Object.fromEntries(this.state.checked),
      position: this.state.items[this.state.index]?.uid,
      ...(this.learningRun ? { learningRun: this.learningRun, learningTopic: this.state.category } : {}),
      view: this.state.view,
      finished: this.state.finished,
      ...(this.isExam ? { examStarted: this.examStarted } : {}),
      ...(this.deadline === null ? {} : { deadline: this.deadline, timedOut: this.state.timedOut })
    });
    this.rememberExam();
  }
  /** Merkt den letzten laufenden Test in diesem Tab unter dem aktiven Personenprofil. */
  rememberExam() {
    if (!this.isExam) return;
    const key = 'lhundg-current-exam-v1';
    if (this.state.finished) {
      if (this.read('sessionStorage', key)?.metaKey === this.metaKey) this.write('sessionStorage', key, null);
      return;
    }
    const params = new URLSearchParams({ mode: this.mode, ids: this.questions.map(question => question.id).join(',') });
    if (this.attempt) params.set('attempt', this.attempt);
    if (this.state.view === 'tv') params.set('tv', '1');
    this.write('sessionStorage', key, { query: params.toString(), metaKey: this.metaKey });
  }
  /** @returns {object} JSON-kompatible Auswahl nach Frage-ID. */
  serializeAnswers() {
    return Object.fromEntries([...this.state.answers].map(([id, values]) => [id, [...values]]));
  }
  /** Setzt ausschließlich den laufenden Lernbereich zurück; Speicherung erfolgt beim Aufrufer. */
  reset() {
    this.state.answers.clear();
    this.state.bookmarks.clear();
    this.state.checked.clear();
    this.state.finished = false;
    this.state.index = 0;
  }
};
