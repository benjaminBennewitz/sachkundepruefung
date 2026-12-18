/* scripts/learning/exam-navigation.js */

/**
 * @file Schutz für laufende Übungstests.
 * @description Bestätigt Seitenwechsel und verwirft den Lauf erst beim tatsächlichen Verlassen.
 * @author Benjamin Bennewitz [B²]
 */
window.LHUNDG_TRAINER.ExamNavigation = class ExamNavigation {
  /** Verknüpft die Sitzung mit dem Verlassensschutz für laufende Prüfungen. */
  constructor(session) {
    this.session = session;
    this.leaving = null;
  }

  /** Beschränkt die Rückfrage auf noch nicht abgeschlossene Prüfungen. */
  get active() {
    return this.session.isExam && !this.session.state.finished && !this.abandoned;
  }

  /** Fängt Navigation und Seitenwechsel während der Prüfung ab. */
  bind() {
    document.addEventListener('click',
      /** Fängt nur prüfungsrelevante Linkwechsel ab. */
      event => {
        if (!this.active || event.defaultPrevented || event.button !== 0 ||
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest?.('a[href]');
        if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
        const url = new URL(link.href, location.href);
        if (!['http:', 'https:'].includes(url.protocol) || this.route(url) === this.route(location.href)) return;
        event.preventDefault();
        /* Der Abbruchdialog verwendet dieselbe Warteschlange wie ein geöffnetes Lernwerkzeug. */
        link.closest('dialog.ui-modal[open]')?.close();
        void this.move(url);
      });

    window.navigation?.addEventListener('navigate',
      /** Lässt Downloads und Sprünge im selben Dokument durch. */
      event => {
        if (event.destination.sameDocument || event.downloadRequest !== null) return;
        this.leaving = event.navigationType !== 'reload';
        event.signal.addEventListener('abort', () => { this.leaving = null; }, { once: true });
      });
    /** Fordert bei unbestätigtem Verlassen die native Browserwarnung an. */
    this.beforeUnload = event => {
      if (this.active && this.leaving !== false) {
        event.preventDefault();
        event.returnValue = true;
      }
    };
    window.addEventListener('beforeunload', this.beforeUnload);
    window.addEventListener('pagehide',
      /** Prüft den Verlassensschutz vor dem Wechsel. */
      () => {
        if (!this.active || this.leaving === false) return;
        if (this.leaving) this.discard();
        else this.storeNotice(this.keys());
      });
    window.addEventListener('pageshow',
      /** Löscht die einmalige Freigabe beim Wiederanzeigen. */
      event => {
        this.leaving = null;
        if (event.persisted && (this.abandoned || (this.active && !this.session.readMeta().examStarted &&
            this.session.examStarted))) {
          this.abandoned = true;
          location.reload();
        }
      });
  }

  /** Warnt auch bei einem laufenden Versuch ohne bisherige Antworten. */
  async approve(confirmLabel = 'Test abbrechen und wechseln') {
    if (!this.active) return true;
    if (this.confirming) return false;
    this.confirming = true;
    try {
      return await window.LHUNDG_UI.confirm({
        title: 'Laufenden Test abbrechen?',
        message: 'Der laufende Test wird abgebrochen. Antworten und Teststand werden verworfen. Es wird kein Ergebnis gespeichert.',
        confirmLabel,
        cancelLabel: 'Im Test bleiben',
        danger: true
      });
    } finally {
      this.confirming = false;
    }
  }

  /** Wechselt erst nach Zustimmung zum angeforderten Ziel. */
  async move(url, confirmLabel) {
    if (!(await this.approve(confirmLabel))) return false;
    if (this.discard()) location.replace(url);
    else location.assign(url);
    return true;
  }

  /** Beendet einen laufenden Versuch ausdrücklich und führt zur Testauswahl zurück. */
  async abort() {
    if (!this.active || !(await this.approve('Test abbrechen')) || !this.discard()) return false;
    location.replace(new URL('index.html#pruefungssimulationen', location.href));
    return true;
  }

  /** Verwirft die laufende Prüfung erst nach Bestätigung. */
  discard() {
    if (!this.active) return false;
    this.abandoned = true;
    this.onDiscard?.();
    window.removeEventListener('beforeunload', this.beforeUnload);
    const { answers, meta, current } = this.keys();
    try {
      sessionStorage.removeItem(answers);
      sessionStorage.removeItem(meta);
      if (this.session.read('sessionStorage', 'lhundg-current-exam-v1')?.metaKey === this.session.metaKey) {
        sessionStorage.removeItem(current);
      }
    } catch { /* Auch bei blockiertem Browserspeicher ist der Versuch in diesem Dokument beendet. */ }
    this.storeNotice();
    return true;
  }

  /** Behandelt Tastaturbefehle für die Prüfungsnavigation. */
  keys() {
    const { session } = this;
    return {
      answers: session.storageKey(session.answerKey),
      meta: session.storageKey(session.metaKey),
      current: session.storageKey('lhundg-current-exam-v1'),
      metaKey: session.metaKey
    };
  }

  /** Übergibt bei unbekanntem Navigationsziel die Bereinigung an die nächste Projektseite. */
  storeNotice(pending = null) {
    try {
      sessionStorage.setItem('lhundg-exam-exit-v1', JSON.stringify({
        pending,
        route: this.route(location.href)
      }));
    } catch { /* Ohne Sitzungsspeicher ist die Meldung über einen Seitenwechsel hinweg nicht verfügbar. */ }
  }

  /** Ignoriert Anker beim Vergleich zweier Seitenadressen. */
  route(href) {
    const url = new URL(href);
    url.hash = '';
    return url.href;
  }
};
