/* scripts/learning/app.js */

/**
 * @file Einstieg des Lerntrainers.
 * @description Verbindet Zustand, Lernansicht und Bediensteuerung nach dem Laden der Module.
 * @author Benjamin Bennewitz [B²]
 */
(async () => {
  'use strict';

  const root = document.getElementById('trainer');
  const layout = root.querySelector('.learning-layout');

  try {
    await window.LHUNDG_LEARNERS_READY;
    initializeTrainer();
  } catch (error) {
    root.dataset.loading = 'error';
    document.getElementById('trainerLoadingMessage').textContent = 'Der Lernbereich konnte nicht geladen werden.';
    document.getElementById('trainerReload').href = location.href;
    document.getElementById('trainerReload').hidden = false;
    console.error('Lernbereich konnte nicht starten.', error);
    return;
  }

  layout.removeAttribute('inert');
  layout.removeAttribute('aria-busy');
  document.getElementById('trainerLoading').hidden = true;
  delete root.dataset.loading;
  root.dataset.ready = '';
  if (document.body.classList.contains('tv-mode') && !document.querySelector('dialog[open]')) {
    root.querySelector('#questions input:enabled')?.focus({ preventScroll: true });
  }

  /** Baut Lernstand, Werkzeuge und erste Frage vor der sichtbaren Freigabe auf. */
  function initializeTrainer() {

    const trainer = window.LHUNDG_TRAINER;                                      // Gemeinsamer Namensraum mit den zuvor geladenen Modulen.
    const session = new trainer.Session(new URLSearchParams(location.search));  // Aktiver Katalog oder Test einschließlich wiederhergestelltem Lernstand.
    const view = new trainer.LearningView(session);                             // Darstellung und Navigation für genau diesen Lernzustand.

    const controller = new trainer.Controller(session, view);  // Verbindet die Module mit den vorhandenen Bedienelementen.

    if (session.isExam) {
      controller.examNavigation = new trainer.ExamNavigation(session);
      trainer.examNavigation = controller.examNavigation;
      controller.examNavigation.bind();
    }

    window.addEventListener('lhundg:before-profile-change', () => session.persist());
    window.addEventListener('lhundg:profile-deleted',
      /** Berücksichtigt den Sitzungszustand beim erneuten Anzeigen. */
      event => {
        if (session.namedLearner && event.detail.id === session.learnerId) {
          location.replace(new URL('lernen.html#trainer', location.href).href);
        }
      });
    trainer.bindFoundations(session);
    controller.start();  // Startet den Trainer erst, nachdem Zustand und Anzeige miteinander verbunden sind.
  }
})();
