/* scripts/learning/workspace-tools.js */

/**
 * @file Lernwerkzeuge ohne dauerhaft belegten Fragenraum.
 * @description Zeigt die vorhandenen Controls unverändert im gemeinsamen Dialog und führt sie zurück.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

(() => {
  /** Responsive Klappbereiche erhalten die vorhandenen Controls ohne Duplikate oder zusätzliche Speicherung. */
  function bindMobilePanels() {
    const toggles = [...document.querySelectorAll('[data-mobile-toggle]')];
    if (!toggles.length) return;
    const compact = matchMedia('(max-width: 999px), (max-height: 719px)');
    let closeActive;
    for (const toggle of toggles) {
      const content = document.getElementById(toggle.getAttribute('aria-controls'));
      const always = toggle.dataset.fold === 'always';
      let expanded = false;
      let closing;
      /** Schließt die Arbeitsleiste und berücksichtigt die Fokusführung. */
      function close(immediate = false) {
        if (closing && !immediate) return;
        if (!immediate && expanded && content.animate && !document.body.classList.contains('tv-mode') &&
            matchMedia('(prefers-reduced-motion: no-preference)').matches) {
          const shift = getComputedStyle(content).position === 'absolute' ? 'translateX(-22px)' : 'translateY(-12px)';
          closing = content.animate([{opacity:1,transform:'none'}, {opacity:0,transform:shift}], {
            duration:160, easing:'ease-in', fill:'forwards'
          });
          /** Räumt den temporären Animationszustand nach dem letzten Bild auf. */
          closing.onfinish = () => close(true);
          return;
        }
        closing?.cancel();
        closing = null;
        expanded = false;
        refresh();
      }
      /** Sichtbarkeit und Fokus bleiben auch beim Drehen oder Vergrößern des Fensters konsistent. */
      function refresh() {
        toggle.hidden = !always && !compact.matches;
        content.hidden = !toggle.hidden && !expanded;
        toggle.setAttribute('aria-expanded', String(!content.hidden));
        const layout = toggle.closest?.('.learning-layout');
        if (layout && always) {
          if (!content.hidden) layout.dataset.drawer = content.id;
          else if (layout.dataset.drawer === content.id) delete layout.dataset.drawer;
        }
        if (content.hidden) {
          if (content.dataset.tool) content.querySelector('.drawer-back')?.click();
          const select = window.LHUNDG_UI_PARTS.activeSelect;
          if (select && content.contains(select.trigger)) select.close();
          if (content.contains(document.activeElement)) toggle.focus({ preventScroll: true });
        }
      }
      toggle.addEventListener('click',
        /** Berücksichtigt dauerhaft sichtbare Werkzeuge bei der Umschaltung. */
        () => {
          if (always && expanded) { close(); return; }
          if (always && !expanded) {
            closeActive?.();
            /** Schließt das bisher geöffnete Werkzeug vor einem Wechsel. */
            closeActive = () => close(true);
          }
          expanded = !expanded;
          refresh();
        });
      if (always) {
        // Die Leiste bleibt beim Lernen offen, bis sie ausdrücklich geschlossen wird.
        content.addEventListener('click',
          /** Prüft, ob der Klick außerhalb des aktiven Werkzeugs liegt. */
          event => {
            if (event.target.closest('.drawer-close')) {
              close();
              toggle.focus({ preventScroll: true });
            }
          });
        document.addEventListener('keydown',
          /** Schließt nur das aktuell geöffnete Werkzeug. */
          event => {
            if (expanded && !document.body.classList.contains('quiet-study') && event.key === 'Escape' && !event.defaultPrevented &&
                !document.querySelector('dialog[open]') && !window.LHUNDG_UI_PARTS.activeSelect) {
              close();
              toggle.focus();
            }
          });

      }
      compact.addEventListener('change', refresh);
      refresh();
    }
  }

  bindMobilePanels();

  // Temporärer Lesemodus. Der Schalter bleibt zum Verlassen immer erreichbar.
  const quiet = document.getElementById('quietToggle');
  if (quiet) {
    /** Koordiniert die Sichtbarkeit der Werkzeuge im Ruhemodus. */
    const setQuiet = active => {
      document.body.classList.toggle('quiet-study', active);
      quiet.setAttribute('aria-pressed', String(active));
      quiet.querySelector('span').textContent = active ? 'Zurück zur Ansicht' : 'Ruhemodus';
      quiet.title = active ? 'Ruhemodus verlassen (Esc)' : 'Navigation und Werkzeuge ausblenden';
      quiet.focus({ preventScroll: true });
    };
    quiet.addEventListener('click', () => setQuiet(quiet.getAttribute('aria-pressed') !== 'true'));
    document.addEventListener('keydown',
      /** Behandelt Tastaturaktionen im Ruhemodus. */
      event => {
        if (event.key === 'Escape' && quiet.getAttribute('aria-pressed') === 'true' &&
            !event.defaultPrevented && !document.querySelector('dialog[open]')) setQuiet(false);
      });
  }
  const depot = document.getElementById('learningToolDepot');
  const modal = document.querySelector('.ui-modal');
  const definitions = {
    overview: ['Fragenübersicht', 'Wähle eine Frage. Du siehst den Status jeder Frage und welche Fragen du gemerkt hast.'],
    tests: ['Testreihe starten', 'Prüfe Profil, Herkunft und Bedingungen vor dem Start.']
  };
  let opening = false;

  // Im Lernprofil ersetzen Unterseiten den Inhalt derselben Leiste.
  // Die Steuerelemente bleiben erhalten und behalten ihre Ereignisbindungen.
  /** Verbindet ein Werkzeug mit seiner Seitenleiste und der Rückkehr zur Frage. */
  function bindDrawerTool(trigger, panel) {
    const name = trigger.dataset.learningTool;
    const content = document.getElementById('learning-' + name);
    const heading = panel.querySelector('.drawer-heading strong');
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'drawer-back';
    back.textContent = '← Lernprofil';
    trigger.setAttribute('aria-controls', content.id);
    /** Beendet die aktive Werkzeugansicht. */
    function leave() {
      window.LHUNDG_UI_PARTS.activeSelect?.close();
      depot.append(content);
      back.remove();
      delete panel.dataset.tool;
      heading.textContent = 'Lernprofil';
      trigger.focus({ preventScroll: true });
      panel.scrollTop = 0;
    }
    back.addEventListener('click', leave);
    trigger.addEventListener('click',
      /** Verschiebt den Werkzeuginhalt in die geöffnete Seitenleiste. */
      () => {
        panel.dataset.tool = name;
        heading.textContent = name === 'tests' ? 'Testreihen' : 'Fragenübersicht';
        content.querySelector('details').open = true;
        panel.append(back, content);
        panel.scrollTop = 0;
        back.focus({ preventScroll: true });
      });
    panel.addEventListener('keydown',
      /** Überlässt Escape zuerst einer geöffneten Auswahlliste. */
      event => {
        if (event.key === 'Escape' && panel.dataset.tool === name && !event.defaultPrevented &&
            !window.LHUNDG_UI_PARTS.activeSelect) {
          event.preventDefault();
          leave();
        }
      });
  }

  /** Schließt offene Auswahllisten, bevor der Dialog den Fokus abgibt. */
  function bindContinuation(content) {
    let returnToQuestion = false;
    /** Merkt sich, ob der Fokus nach der Aktion zur Frage zurückkehren soll. */
    const continueAction = event => {
      returnToQuestion = Boolean(event.target.closest('.nav-q, #intermediate, #evaluate'));
      if (event.target.closest('.nav-q, #startExam, #intermediate, #evaluate, [data-free-random], [data-free-custom]')) {
        window.LHUNDG_UI_PARTS.activeSelect?.close();
        modal.close('continue');
      }
    };
    content.addEventListener('click', continueAction, true);
    return {
      /** Gibt den ausgeliehenen Inhalt ohne Dialoglistener zurück. */
      release() {
        content.removeEventListener('click', continueAction, true);
        return returnToQuestion;
      }
    };
  }

  /** Gibt Legende und Inhalt auch bei abgebrochener Dialoganzeige zurück. */
  function restoreTool(content, legend, details, returnToQuestion) {
    if (legend) details.insertBefore(legend, content.querySelector('#questionNav'));
    depot.append(content);
    if (returnToQuestion) {

      const target = document.querySelector('#result:not([hidden]), .question-prompt');
      target?.focus({ preventScroll: true });
    }
  }

  /** Hält gleichzeitige Aufrufe bis zur Rückgabe des Werkzeugs zurück. */
  async function openTool(trigger) {
    if (opening) return;
    opening = true;
    const name = trigger.dataset.learningTool;
    const content = document.getElementById(`learning-${name}`);
    const [title, message] = definitions[name];
    const details = content.querySelector('details');
    const legend = name === 'overview' ? content.querySelector('.nav-legend') : null;
    if (details) details.open = true;
    const continuation = bindContinuation(content);
    try {
      await window.LHUNDG_UI.modal({ title, message, content, returnFocus: trigger,
        stickyHeader: legend, closeButton: true, actions: [] });
    } finally {
      window.LHUNDG_UI_PARTS.activeSelect?.close();
      restoreTool(content, legend, details, continuation.release());
      opening = false;
    }
  }

  for (const trigger of document.querySelectorAll('[data-learning-tool]')) {
    const panel = trigger.closest?.('#learningActions');
    if (panel) {
      bindDrawerTool(trigger, panel);
      continue;
    }
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', () => openTool(trigger));
  }
})();
