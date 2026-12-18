/* scripts/ui/page-tools.js */

/**
 * @file Kompakte Ortsinformationen und Rückweg zum Seitenanfang.
 * @description Ergänzt vorhandene Inhalte um gemeinsame Dialoge und eine dezente Scrollaktion.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

(ui => {
  /**
   * Rahmt das per Fragment verlinkte Quellenkärtchen bis zur nächsten bewussten Bedienung ein.
   * @returns {void} Kein Rückgabewert; programmatisches Ankerscrollen entfernt den Rahmen nicht.
   */
  function bindSourceTarget() {
    const cards = new Map(Array.from(document.querySelectorAll('.source-card[id]'))
      .filter(card => card.id).map(card => [card.id, card]));
    if (!cards.size) return;
    /** Erlaubt ein gefahrloses Aufräumen vor der ersten Hervorhebung. */
    let dispose = () => {};

    /** @returns {void} Synchronisiert Ziel, sichtbare Position und einmalige Abschlussereignisse. */
    function highlight() {
      dispose();
      let id;
      try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
      const card = cards.get(id);
      if (!card) return;
      let settled = false;
      let timer;
      const removals = [];

      /** @returns {void} Entfernt ausschließlich die temporäre Hervorhebung und ihre Listener. */
      const clear = () => {
        card.classList.remove('source-target');
        window.clearTimeout(timer);
        removals.forEach(remove => remove());
      };
      /** @returns {void} Wartet auf das Ende des automatischen Scrollens, ohne Nutzeraktionen zu sperren. */
      const settle = () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => { settled = true; }, 180);
      };
      /** @param {string} name Ereignis. @param {Function} handler Rückmeldung. @returns {void} Registrierung. */
      const listen = (name, handler) => {
        window.addEventListener(name, handler, { capture: true, passive: true });
        removals.push(() => window.removeEventListener(name, handler, true));
      };
      dispose = clear;
      card.classList.add('source-target');
      listen('scroll', () => { if (settled) clear(); else settle(); });
      listen('pointerdown', clear);
      listen('click', clear);
      listen('wheel', clear);
      listen('touchmove', clear);
      listen('keydown', event => {
        if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) clear();
      });
      card.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      settle();
    }

    window.addEventListener('hashchange', highlight);
    window.addEventListener('pageshow', highlight);
    highlight();
  }

  /**
   * Erweitert die statischen Kapitellinks zu Tabs; ohne JavaScript bleiben alle Kapitel lesbar.
   * @param {string} group Kennung der redaktionellen Kapitelgruppe.
   * @param {boolean} externalLinks Unterstützt zusätzliche Sprunglinks zum Register.
   * @returns {void} Kapitelwechsel mit Fragmentnavigation und Tastaturbedienung.
   */
  function bindChapterTabs(group, externalLinks = false) {
    const navigation = document.getElementById(`${group}Tabs`);
    const content = document.getElementById(`${group}Chapters`);
    if (!navigation || !content) return;
    const tabs = Array.from(navigation.querySelectorAll('a[href^="#"]'));
    const panels = Array.from(content.querySelectorAll(`[data-${group.toLowerCase()}-chapter]`));
    if (!tabs.length || tabs.length !== panels.length) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    /** @returns {HTMLElement|null} Ziel des aktuellen URL-Fragments. */
    const fragmentTarget = () => {
      try { return document.getElementById(decodeURIComponent(window.location.hash.slice(1))); }
      catch { return null; }
    };
    /** @returns {number} Registerindex einschließlich untergeordneter Sprungmarken. */
    const indexFromHash = () => {
      const direct = tabs.findIndex(tab => tab.hash === window.location.hash);
      if (direct >= 0) return direct;
      const target = fragmentTarget();
      return target ? panels.findIndex(panel => panel.contains(target)) : -1;
    };
    let active = -1;
    let animations = [];

    navigation.setAttribute('role', 'tablist');
    for (const [index, tab] of tabs.entries()) {
      tab.id = `${group}-tab-${index + 1}`;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panels[index].id);
      panels[index].setAttribute('role', 'tabpanel');
      panels[index].setAttribute('aria-labelledby', tab.id);
      panels[index].tabIndex = 0;
    }
    content.classList.add(`${group}-tabs-ready`);

    /**
     * Zeigt ein Kapitel und hält Auswahl, Fokusreihenfolge und URL konsistent.
     * @param {number} index Position des gewählten Kapitels.
     * @param {boolean} updateHash Aktualisiert die Adresse bei bewusster Bedienung.
     * @returns {void} Kein Rückgabewert.
     */
    function select(index, updateHash = false) {
      if (index < 0 || index >= tabs.length) return;
      if (index === active) {
        if (updateHash && window.location.hash !== tabs[index].hash) window.history.pushState(null, '', tabs[index].hash);
        return;
      }
      const previous = active;
      animations.forEach(animation => animation.cancel());
      animations = [];
      active = index;
      tabs.forEach(
        /** Gleicht die sichtbaren Kapitel mit dem gewählten Register ab. */
        (tab, position) => {
          const selected = position === index;
          tab.setAttribute('aria-selected', String(selected));
          tab.tabIndex = selected ? 0 : -1;
          panels[position].hidden = !selected;
        });
      revealActiveTab();
      if (updateHash && window.location.hash !== tabs[index].hash) {
        window.history.pushState(null, '', tabs[index].hash);
      }
      if (previous !== -1 && !motion.matches && panels[index].animate) {
        const distance = index > previous ? 14 : -14;
        animations = Array.from(panels[index].children,
          /** Blendet die Elemente des neuen Kapitels ein. */
          child => child.animate([
            { opacity: .65, transform: `translateX(${distance}px)` },
            { opacity: 1, transform: 'translateX(0)' }
          ], { duration: 260, easing: 'ease-out' }));
      }
    }

    /**
     * Hält den aktiven Reiter in der horizontalen Registerleiste sichtbar, ohne die Seite zu scrollen.
     * @returns {void} Kein Rückgabewert.
     */
    function revealActiveTab() {
      if (active < 0 || !(navigation.scrollWidth > navigation.clientWidth)) return;
      const area = navigation.getBoundingClientRect();
      const tab = tabs[active].getBoundingClientRect();
      if (tab.left < area.left) navigation.scrollLeft += tab.left - area.left;
      else if (tab.right > area.right) navigation.scrollLeft += tab.right - area.right;
    }

    window.addEventListener('resize', revealActiveTab);
    tabs.forEach(
      /** Bindet Maus und Tastatur an denselben Registerindex. */
      (tab, index) => {
        tab.addEventListener('click',
          /** Belässt modifizierte Linkklicks beim Browser. */
          event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            select(index, true);
          });
        tab.addEventListener('keydown',
          /** Ermittelt das nächste Register aus der Navigationstaste. */
          event => {
            const next = { ArrowRight: (index + 1) % tabs.length,
              ArrowLeft: (index - 1 + tabs.length) % tabs.length,
              Home: 0, End: tabs.length - 1 }[event.key];
            if (next !== undefined) {
              event.preventDefault();
              select(next, true);
              tabs[next].focus({ preventScroll: true });
            } else if (event.key === ' ') {
              event.preventDefault();
              select(index, true);
            }
          });
      });
    /** @returns {void} Positioniert die Registerleiste bei einem Sprung von außerhalb. */
    const scrollToRegister = () => navigation.scrollIntoView({ block: 'start', behavior: 'instant' });
    if (externalLinks) {
      const links = document.querySelectorAll('.editorial-layout > .chapter-navigation a[href^="#"], .masthead-quicklinks a[href^="#"], [data-chapter-link="' + group + '"][href^="#"]');
      for (const link of links) {
        const index = tabs.findIndex(tab => tab.hash === link.hash);
        if (index < 0) continue;
        link.addEventListener('click',
          /** Unterscheidet direkte Kapitelsprünge von modifizierten Klicks. */
          event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            select(index, true);
            tabs[index].focus({ preventScroll: true });
            scrollToRegister();
          });
      }
    }
    /** @param {number} index Aktives Register. @returns {void} Stellt auch tiefe Sprungziele wieder her. */
    const scrollToFragment = index => {
      if (tabs[index].hash === window.location.hash) scrollToRegister();
      else fragmentTarget()?.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    /** Synchronisiert das aktive Kapitel bei Änderungen des URL-Fragments. */
    const syncHash = () => {
      const index = indexFromHash();
      if (index >= 0 || !window.location.hash) {
        const changed = index !== active;
        select(Math.max(0, index));
        if (externalLinks && index >= 0 && changed) scrollToFragment(index);
      }
    };
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    select(Math.max(0, indexFromHash()));
    if (externalLinks && indexFromHash() >= 0) scrollToFragment(indexFromHash());
  }

  /**
   * Reduziert die mobile Prüfungsübersicht auf einen auswählbaren Eintrag.
   * Die vollständige Tabelle bleibt auf breiten Flächen, im Druck und ohne JavaScript erhalten.
   * @returns {void} Initialisiert die gemeinsame Tabelle ohne doppelte Inhalte.
   */
  function bindExamComparison() {
    const table = document.getElementById('examComparison');
    if (!table) return;
    const rows = Array.from(table.querySelectorAll('tbody tr'));
    if (!rows.length) return;
    const picker = ui.node('div', '', 'exam-comparison-picker');
    const label = ui.node('label', 'Testreihe auswählen');
    const select = ui.node('select');
    select.id = 'examComparisonChoice';
    label.htmlFor = select.id;
    rows.forEach(
      /** Liest die Überschrift des zu vergleichenden Abschnitts. */
      (row, index) => {
        const heading = row.querySelector('th');
        const option = ui.node('option', heading.firstChild.textContent.trim());
        option.value = String(index);
        select.append(option);
      });
    const all = ui.node('option', 'Alle Testreihen anzeigen');
    all.value = 'all';
    select.append(all);
    picker.append(label, select);
    table.before(picker);
    table.classList.add('exam-comparison-ready');

    /** @returns {void} Zeigt die Auswahl nur über die responsive CSS-Regel an. */
    const update = () => rows.forEach((row, index) =>
      row.toggleAttribute('data-comparison-visible', select.value === 'all' || select.value === String(index)));
    /** @returns {void} Macht eine direkt verlinkte Tabellenzeile auch mobil sichtbar. */
    const syncFragment = () => {
      let id;
      try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
      if (!id) return;
      const index = rows.findIndex(row => row.id === id || row.contains(document.getElementById(id)));
      if (index < 0) return;
      select.value = String(index);
      update();
      rows[index].scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    select.value = '0';
    select.addEventListener('change', update);
    window.addEventListener('hashchange', syncFragment);
    window.addEventListener('popstate', syncFragment);
    update();
    syncFragment();
  }

  /**
   * Animiert ausgewählte redaktionelle Elemente einmalig beim Eintritt in den sichtbaren Bereich.
   * Inhalte bleiben auch vor dem Eintritt, ohne JavaScript und bei direkter Fragmentnavigation sichtbar.
   * @returns {void} Keine Änderung am Lernbereich oder an der Inhaltsnavigation.
   */
  function bindEditorialReveals() {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const selector = 'main:not(.trainer) .editorial-spread:not([data-foundations-chapter]), main:not(.trainer) .catalogue-card, ' +
      'main:not(.trainer) .learning-story, main:not(.trainer) .legal-reading-steps > li, ' +
      'main:not(.trainer) .permit-steps > li';
    const observer = new IntersectionObserver(/** Erfasst sichtbar werdende Abschnitte für die einmalige Einblendung. */ entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!target.matches(':focus-within, :target, :has(:target)')) target.classList.add('editorial-revealed');
      }
    }, { threshold: 0.05 });
    for (const element of document.querySelectorAll(selector)) {
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    }
  }

  /** Gibt ausgeliehene Stadtinformationen auch nach Dialogabbruch an das Details-Element zurück. */
  function bindCityDialogs(modal) {
    let opening = false;
    for (const details of document.querySelectorAll('[data-city-dialog]')) {
      const summary = details.querySelector(':scope > summary');
      const content = details.querySelector('.city-content');
      summary.setAttribute('aria-haspopup', 'dialog');
      summary.addEventListener('click',
        /** Gibt den Stadtinhalt auch bei abgebrochener Anzeige zurück. */
        async event => {
          if (event.target.closest('a, button, input, select')) return;
          event.preventDefault();
          if (opening) return;
          opening = true;
          details.open = false;
          try {
            await modal.open({
              title: summary.textContent.trim(),
              message: 'Örtliche Angaben und ihre Herkunft. Für deinen Termin ist die zuständige Prüfstelle maßgeblich.',
              content, returnFocus: summary, closeButton: true, actions: []
            });
          } finally {
            details.append(content);
            details.open = false;
            opening = false;
          }
        });
    }
  }

  /** Platziert die Rücksprungtaste im Lernbereich oder direkt auf der Seite. */
  function bindScrollTop() {
    const learningSlot = document.getElementById?.('learningScrollTop');
    const button = ui.node('button', '↑', 'scroll-top');
    button.type = 'button';
    button.hidden = true;
    button.setAttribute('aria-label', 'Zum Seitenanfang');
    button.title = 'Zum Seitenanfang';
    (learningSlot || document.body).append(button);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    /** Verbirgt die Rücksprungtaste erst nach dem Ausblenden. */
    const finishExit = event => {
      if (!visible && event.animationName === 'scroll-ball-roll-out') button.hidden = true;
    };
    button.addEventListener('animationend', finishExit);
    button.addEventListener('animationcancel', finishExit);
    /** Zeigt die Rücksprungtaste erst nach ausreichender Scrollstrecke. */
    const update = () => {
      const show = window.scrollY >= 400;
      if (visible === show) return;
      visible = show;
      button.disabled = !show;
      button.hidden = !show && motion.matches;
      button.classList.toggle('scroll-top--leaving', !show && !motion.matches);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('pageshow', update);
    button.addEventListener('click',
      /** Berücksichtigt die Bewegungspräferenz beim Rücksprung. */
      () => {
        window.scrollTo({ top: 0, behavior: motion.matches ? 'instant' : 'smooth' });
        document.querySelector('.site-header .brand')?.focus({ preventScroll: true });
      });
    update();
  }

  /**
   * Nutzt für Ortsinformationen die vorhandene Modalinstanz und erhält native Details als Fallback.
   * @param {Modal} modal Gemeinsame Dialogsteuerung.
   * @returns {void} Kein Rückgabewert.
   */
  ui.bindPageTools = modal => {
    bindChapterTabs('foundations');
    bindChapterTabs('guide', true);
    bindChapterTabs('lawProof', true);
    bindChapterTabs('lawStudy', true);
    bindChapterTabs('sources', true);
    bindChapterTabs('travel', true);
    bindChapterTabs('atlasProfile', true);
    bindExamComparison();
    bindSourceTarget();
    bindEditorialReveals();
    bindCityDialogs(modal);
    bindScrollTop();
  };
})(window.LHUNDG_UI_PARTS);
