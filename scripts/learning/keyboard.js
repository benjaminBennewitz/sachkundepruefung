/* scripts/learning/keyboard.js */

/**
 * @file Tastatursteuerung des Lerntrainers.
 * @description Verbindet TV-Bedienung und Rasterbewegung mit vorhandenen Fokuszielen.
 * @author Benjamin Bennewitz [B²]
 */
window.LHUNDG_TRAINER.Keyboard = class Keyboard {
  /** @param {TrainerLearningView} view Lernansicht und Fragenübersicht. */
  constructor(view) {
    this.view = view;                      // Lernansicht für Rendering, Navigation und Fokusführung.
    this.state = view.state;               // Gemeinsam genutzter Zustand; keine zweite Kopie des Lernstands.
    this.dom = window.LHUNDG_TRAINER.dom;  // Vorhandene sichere Helfer zum Erzeugen und Auffinden von DOM-Elementen.
  }

  /** Bindet einmalig TV-Tasten sowie die beiden Fragenraster an. */
  bind() {
    document.addEventListener('keydown', event => this.handleTv(event));  // Verbindet Tastendrücke im Dokument mit der kontextabhängigen TV-Steuerung.
    // Gibt dem Fragenraster eine eigene Bewegung anhand seiner tatsächlichen Spaltenzahl.
    this.dom
      .get('questionNav')
      .addEventListener('keydown', event =>
        this.moveInGrid(event, this.dom.get('questionNav'), [...this.view.navButtons.values()].filter(button => !button.hidden))
      );
    // Ergänzt bei vorhandenen Fehlern die Tastatursteuerung des Fehlerrasters.
    this.dom.get('result').addEventListener('keydown',
      /** Begrenzt die Tastaturbewegung auf das Ergebnisraster. */
      event => {
        const grid = this.dom.get('result').querySelector('.error-number-grid');  // Fehlernavigation, die erst nach einer Auswertung vorhanden sein kann.

        // Nur ein vorhandenes Fehlerraster kann eigene Rastertasten verarbeiten.
        if (grid) this.moveInGrid(event, grid, [...grid.querySelectorAll('button')]);
      });
  }


  /** Ignoriert gehaltene Tasten beim Fragenwechsel. */
  jumpQuestion(event, key, horizontal) {
    event.preventDefault();
    // Gedrückthalten darf nicht mehrere Fragen überspringen oder einen Test abschließen.
    if (event.repeat || !this.state.items.length) return;
    if (horizontal) this.view.step(key === 'ArrowRight' ? 1 : -1);
    else {
      this.state.index = key === 'Home' ? 0 : this.state.items.length - 1;
      this.view.render(true);
      this.view.session.persist();
    }
  }

  /**
   * Begrenzt die Fernbedienung auf den aktiven Dialog oder Lernbereich.
   * @param {KeyboardEvent} event Richtungsbefehl der Fernbedienung.
   * @param {HTMLDialogElement|null} dialog Aktiver Dialog oder freie Lernansicht.
   * @param {Element} target Aktuell fokussiertes Bedienelement.
   * @param {string} key Richtungsangabe aus dem Tastenereignis.
   */
  moveFocus(event, dialog, target, key) {
    const scope = dialog || this.dom.get('trainer').querySelector('.learning-layout');
    if (!dialog && target !== document.body && target.id !== 'trainer' && !scope.contains(target)) return;
    const direction = key === 'ArrowDown' || key === 'ArrowRight' ? 1 : -1;
    const interactive = 'input:not([type=hidden]),button:not(.nav-q),.nav-q[aria-current],.nav-q:first-child,a[href],summary,[role=combobox],select';
    const controls = [...scope.querySelectorAll(interactive)].filter(el =>
      !el.disabled && el.tabIndex >= 0 && !el.closest('[hidden],[inert]') && el.getClientRects().length);
    if (!controls.length) return;
    event.preventDefault();
    const current = controls.indexOf(target);
    const firstAnswer = controls.find(el => el.closest('.answer-option'));
    const next = current < 0 ? (firstAnswer || controls[0]) :
      controls[(current + direction + controls.length) % controls.length];
    next.focus({ preventScroll: true });
    (next.closest('.answer-option') || next).scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
  }

  /** Fernbedienung: Im Fragenbereich blättert die horizontale Achse.
   * In Werkzeugen und Dialogen bleiben die Tasten bei den lokalen Bedienelementen. */
  handleTv(event) {
    if (this.state.view !== 'tv' || event.defaultPrevented || event.ctrlKey || event.metaKey ||
        event.altKey || event.shiftKey) return;
    const target = event.target;
    const key = event.key;
    if (target.isContentEditable ||
        window.LHUNDG_UI_PARTS?.activeSelect) return;
    const text = target.matches('input:not([type=checkbox],[type=radio]),select,textarea');
    const horizontal = key === 'ArrowLeft' || key === 'ArrowRight';
    const vertical = key === 'ArrowUp' || key === 'ArrowDown';
    const dialog = target.closest('dialog');
    const question = !dialog && (target === document.body || target.id === 'trainer' ||
      target.closest('#questionStage'));
    if (text && !vertical) return;
    if (event.repeat && ['Enter','Select','Accept','OK'].includes(key)) {
      event.preventDefault();
      return;
    }
    if (key === 'OK' || key === 'Select' || key === 'Accept' ||
        (key === 'Enter' && target.matches('input[type=checkbox],input[type=radio]'))) {
      event.preventDefault();
      target.click();
      return;
    }
    if (target.closest('#questionNav, .error-number-grid')) return;
    if (question && this.dom.get('result').hidden && (horizontal || key === 'Home' || key === 'End')) {
      this.jumpQuestion(event, key, horizontal);
      return;
    }
    if (!vertical && !horizontal) return;
    this.moveFocus(event, dialog, target, key);
  }

  /**
   * @param {KeyboardEvent} event Rastertaste.
   * @param {HTMLElement} container Raster mit tatsächlicher CSS-Spaltenzahl.
   * @param {HTMLElement[]} buttons Fokussierbare Rasterzellen in Dokumentreihenfolge.
   */
  moveInGrid(event, container, buttons) {
    const index = buttons.indexOf(document.activeElement);  // Position des fokussierten Buttons im aktuellen Raster.

    // Tastendrücke außerhalb der Rasterbuttons dürfen keine Rasterbewegung auslösen.
    if (index < 0) return;

    const offset = this.gridOffset(event.key, container, buttons.length);  // Tastenabhängiger Versatz; unbekannte Tasten liefern undefined.

    // Unbekannte Tasten bleiben für Browser und andere Controls verfügbar.
    if (offset === undefined) return;

    const targetIndex = Math.max(0, Math.min(buttons.length - 1, index + offset));  // Auf vorhandene Rasterzellen begrenztes Fokusziel.
    event.preventDefault();                                                         // Verhindert die konkurrierende Standardaktion für eine hier behandelte Taste.
    event.stopPropagation();                                                        // Verhindert, dass dieselbe Rastertaste zusätzlich von der TV-Steuerung verarbeitet wird.
    if (event.key === 'ArrowUp' && index + offset < 0 && container.id === 'questionNav') {
      document.querySelector('#learningActions .drawer-back')?.focus();
      return;
    }
    buttons[targetIndex].focus();
  }

  /** Übersetzt eine Rastertaste anhand der tatsächlichen CSS-Spaltenzahl in einen Versatz. */
  gridOffset(key, container, count) {
    const columns = getComputedStyle(container).gridTemplateColumns.split(' ').length;  // Tatsächliche Rasterbreite, damit Auf/Ab auch responsiv dieselbe Spalte treffen.
    // Versätze für horizontale Bewegung, Zeilenwechsel und Rastergrenzen.
    const moves = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -columns,
      ArrowDown: columns,
      Home: -count,
      End: count
    };

    // Nur eigene bekannte Tastenbezeichnungen liefern einen Versatz, andere bleiben unbehandelt.
    return Object.hasOwn(moves, key) ? moves[key] : undefined;
  }
};
