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
  /** Meldet fehlgeschlagene Änderungen am Testverlauf. */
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

  /** Erzeugt ein zugängliches Icon mit dem bestehenden Tooltip-Stil. */
  function decorate(control, label, paths, variant) {
    control.className = `icon-button exam-attempt-${variant}`;
    control.setAttribute('aria-label', label);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    for (const [name, value] of Object.entries({ viewBox: '0 0 24 24', width: '20', height: '20',
      fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round',
      'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' })) svg.setAttribute(name, value);
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', paths);
    svg.append(path);
    const tip = node('span', label, 'tool-tip');
    tip.setAttribute('aria-hidden', 'true');
    control.append(svg, tip);
    return control;
  }

  /** Ergänzt die einzelnen Versuche unabhängig vom jeweiligen Prüfungsprofil. */
  function forRow(row, session, refresh) {
    const actions = node('div', undefined, 'exam-attempt-actions');
    const repeatPath = 'M3 10a9 9 0 1 1 2 8M3 4v6h6';
    if (row.freeSettings) {
      actions.append(decorate(trainer.dom.button('', '', () => trainer.launchFreeExam(row.freeSettings)),
        'Test wiederholen', repeatPath, 'repeat'));
    } else if (!row.sample) {
      const link = node('a');
      link.href = `lernen.html?mode=${encodeURIComponent(row.mode)}#trainer`;
      actions.append(decorate(link, 'Test wiederholen', repeatPath, 'repeat'));
    }
    const discard = trainer.dom.button('', '', () => remove([row], session, refresh, discard));
    discard.setAttribute('aria-haspopup', 'dialog');
    actions.append(decorate(discard, 'Testergebnis löschen', 'M3 6h18M8 6V3h8v3M6 6l1 15h10l1-15M10 10v7m4-7v7', 'delete'));
    return actions;
  }

  /** Erstellt die gemeinsamen Aktionen für die angezeigten Versuche. */
  function forAll(rows, session, refresh) {
    const discard = trainer.dom.button('Prüfungsverlauf löschen', 'secondary exam-history-delete',
      () => remove(rows, session, refresh, discard, true));
    discard.setAttribute('aria-haspopup', 'dialog');
    return discard;
  }

  trainer.ExamHistoryActions = Object.freeze({ forRow, forAll });
})();
