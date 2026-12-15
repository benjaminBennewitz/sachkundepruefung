/* scripts/ui/exam-history-actions.js */

/**
 * @file Verwaltung abgeschlossener Übungstests.
 * @description Wiederholt persönliche Einstellungen und entfernt bestätigte Ergebnisse ohne Einfluss auf Lernstände.
 * @author Benjamin Bennewitz [B²]
 */
(() => {
  'use strict';
  const trainer = window.LHUNDG_TRAINER;
  const prefix = 'lhundg-exam-result-v1:';
  const { node } = trainer.dom;
  const reportError = () => window.LHUNDG_UI.toast('Testergebnisse konnten nicht gelöscht werden.', { type: 'warning' });

  /** Löscht ausschließlich bestätigte Ergebnisschlüssel des betroffenen Profils. */
  async function remove(rows, session, refresh, origin, all = false) {
    const person = window.LHUNDG_LEARNERS?.current();
    const accepted = await window.LHUNDG_UI.confirm({
      title: all ? 'Gesamten Prüfungsverlauf löschen?' : 'Testergebnis löschen?',
      message: 'Die ausgewählten Ergebnisse werden dauerhaft gelöscht. Lernstände und Testvorlagen bleiben erhalten.',
      danger: true, confirmLabel: 'Löschen', cancelLabel: 'Behalten', returnFocus: origin
    });
    if (!accepted || (person && (window.LHUNDG_LEARNERS.current().id !== person.id || window.LHUNDG_LEARNERS.current().generation !== person.generation))) return;
    try {
      for (const row of rows) localStorage.removeItem(session.storageKey(prefix + row.id));
      refresh();
      window.LHUNDG_UI.toast('Testergebnisse gelöscht.', { type: 'success' });
    } catch { reportError(); }
  }

  function action(text, handler, label) {
    const button = trainer.dom.button(text, 'secondary', handler);
    if (label) button.setAttribute('aria-label', label);
    return button;
  }

  /** Ergänzt die einzelnen Versuche unabhängig vom jeweiligen Prüfungsprofil. */
  function forRow(row, session, refresh) {
    const actions = node('div', undefined, 'exam-attempt-actions');
    if (row.freeSettings) actions.append(action('Wiederholen ↗', () => trainer.launchFreeExam(row.freeSettings)));
    else if (!row.sample) {
      const link = node('a', 'Wiederholen ↗', 'button secondary');
      link.href = `lernen.html?mode=${encodeURIComponent(row.mode)}#trainer`;
      actions.append(link);
    }
    const discard = action('Löschen', () => remove([row], session, refresh, discard), 'Testergebnis löschen');
    actions.append(discard);
    return actions;
  }

  function forAll(rows, session, refresh) {
    const discard = action('Prüfungsverlauf löschen', () => remove(rows, session, refresh, discard, true));
    discard.classList.add('exam-history-delete');
    return discard;
  }

  trainer.ExamHistoryActions = Object.freeze({ forRow, forAll });
})();
