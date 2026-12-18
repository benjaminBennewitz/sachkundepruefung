/* scripts/ui/common.js */

/**
 * @file Öffentliche UI-Schnittstelle und Initialisierung der gemeinsamen Bausteine.
 * @description Öffentliche UI-Schnittstelle und Initialisierung der gemeinsamen Bausteine.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

(ui => {
  const modal = new ui.Modal();           // Gemeinsame native Dialoginstanz mit serieller Warteschlange.
  const toasts = new ui.Toasts();         // Gemeinsame Statusmeldungen mit drei sichtbaren Plätzen.
  const support = new ui.Support(modal);  // Freiwillige Unterstützung verwendet dieselbe Dialoginstanz.

  /**
   * Fragt eine Entscheidung ab; Abbrechen und Escape liefern false.
   *
   * @param {object} options Dialogtext und Aktionsbeschriftungen.
   * @param {string} options.title Zugängliche Überschrift.
   * @param {string} options.message Erläuterung der Folgen.
   * @param {string} [options.confirmLabel] Text der bestätigenden Aktion.
   * @param {string} [options.cancelLabel] Text der abbrechenden Aktion.
   * @param {boolean} [options.danger] Kennzeichnung einer löschenden Aktion.
   * @param {AbortSignal} [options.signal] Optionaler Abbruch von außen.
   * @returns {Promise<boolean>} Ob ausdrücklich bestätigt wurde.
   */
  async function confirm(options) {
    return (await modal.open(confirmationOptions(options))) === 'confirm';
  }

  /**
   * Stellt die bisherigen Bestätigungs- und Abbruchaktionen mit ihren Standardbeschriftungen zusammen.
   *
   * @param {object} options Dialogtext und optionale Aktionsbeschriftungen.
   * @returns {ModalOptions} Optionen für den gemeinsamen nativen Dialog.
   */
  function confirmationOptions({
    title,
    message,
    confirmLabel = 'Bestätigen',
    cancelLabel = 'Abbrechen',
    danger = false,
    signal
  }) {
    return {
      title,
      message,
      signal,
      actions: [
        { label: cancelLabel, value: 'cancel', autofocus: true },
        { label: confirmLabel, value: 'confirm', primary: true, danger }
      ]
    };
  }

  /**
   * Öffnet die Projekthinweise über dieselbe native Modal- und Fokussteuerung wie die übrige Oberfläche.
   * @returns {void} Kein Rückgabewert.
   */
  function bindAbout() {
    for (const link of document.querySelectorAll('[data-open-about]')) {
      link.addEventListener('click',
        /** Erhält die Standardnavigation bei modifizierten Klicks. */
        event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          void modal.open({
            title: 'Über diese Lernhilfe',
            message: 'Aus einem privaten Lernprojekt wurde ein frei zugänglicher Trainer für alle, die mit Hund durchs Leben gehen. Das Angebot ist unabhängig, werbefrei und kostenlos. Es ersetzt weder behördliche Auskünfte noch eine Sachkunde- oder Verhaltensprüfung. Für Richtigkeit, Vollständigkeit und Aktualität der Inhalte wird keine Gewähr übernommen. Maßgeblich sind geltendes Recht und die Auskunft deiner zuständigen Behörde. Ein gutes Übungsergebnis garantiert kein Bestehen.',
            note: 'Reine Lernhilfe. Keine Rechtsberatung. Keine Prüfungsgarantie.',
            returnFocus: link,
            actions: [{ label: 'Schließen', value: 'close', primary: true, autofocus: true }]
          });
        });
    }
  }

  // Die bisherige öffentliche Schnittstelle bleibt für alle Lernmodule und Root-Seiten unverändert.
  /** Zeigt den Abbruch im Ziel dieser Browsersitzung und bereinigt ggf. die alte Testfolge. */
  function showExamExit() {
    const key = 'lhundg-exam-exit-v1';
    try {
      const exit = JSON.parse(sessionStorage.getItem(key));
      if (!exit) return;
      sessionStorage.removeItem(key);
      const route = new URL(location.href);
      route.hash = '';
      if (exit.pending) {
        if (route.href === exit.route) return;
        const { answers, meta, current, metaKey } = exit.pending;
        sessionStorage.removeItem(answers);
        sessionStorage.removeItem(meta);
        if (JSON.parse(sessionStorage.getItem(current))?.metaKey === metaKey) sessionStorage.removeItem(current);
      }
      toasts.show('Test abgebrochen. Der Versuch wurde verworfen.', { type: 'warning', key: 'exam-exit' });
    } catch { /* Wenn der Browserspeicher gesperrt ist, ist keine seitenübergreifende Meldung möglich. */ }
  }

  showExamExit();
  window.addEventListener('pageshow', event => { if (event.persisted) showExamExit(); });

  window.LHUNDG_UI = Object.freeze({ modal: modal.open.bind(modal), toast: toasts.show.bind(toasts), confirm });
  window.openSupportDialog = support.open.bind(support);

  /**
   * Bindet die gemeinsame Oberfläche einschließlich der eingefügten Kopf- und Fußbereiche.
   * @returns {Promise<void> | undefined} Abschluss der optionalen Profilwahl.
   */
  function bindLayoutControls() {
    /* Neuigkeiten werden nur auf der Startseite automatisch und nach dem Laden eingeplant. */
    void ui.bindRelease(modal, {
      automatic: document.body?.hasAttribute('data-auto-updates') === true,
      delay: 3000
    });
    const learnersReady = ui.bindLearners?.(modal);
    ui.bindAccessibility(modal);
    bindAbout();
    ui.bindStory(modal);
    ui.bindDetails();
    ui.bindPageTools(modal);
    ui.bindTheme();
    support.bind();
    return learnersReady;
  }

  window.LHUNDG_LEARNERS_READY = window.LHUNDG_LAYOUT_READY
    ? window.LHUNDG_LAYOUT_READY.then(bindLayoutControls)
    : bindLayoutControls() || Promise.resolve();
})(window.LHUNDG_UI_PARTS);
