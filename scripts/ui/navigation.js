/* scripts/ui/navigation.js */

/**
 * @file Gemeinsame mobile Hauptnavigation.
 * @description Verwendet vorhandene Links und Werkzeuge in einem bildschirmfüllenden nativen Navigationsdialog.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

/** Verknüpft Menütaste und Dialog über die IDs der sichtbaren Beschriftungen. */
function configureMenu(panel, toggle, overlay, topbar, title, close) {
  panel.id = 'header-navigation-panel';
  panel.className = 'header-navigation-panel';
  toggle.type = 'button';
  toggle.className = 'icon-button header-menu-toggle';
  toggle.setAttribute('aria-controls', panel.id);
  toggle.setAttribute('aria-haspopup', 'dialog');
  overlay.className = 'mobile-navigation-overlay';
  overlay.setAttribute('aria-labelledby', 'mobile-navigation-title');
  topbar.className = 'mobile-navigation-topbar';
  title.id = 'mobile-navigation-title';
  title.textContent = 'Menü';
  close.type = 'button';
  close.className = 'mobile-navigation-close';
  close.textContent = 'Schließen';
  close.append(window.LHUNDG_UI_PARTS.closeIcon());
  topbar.append(title, close);
  overlay.append(topbar);
}

/** Beschriftet die mobilen Werkzeuggruppen ohne doppelte Ansagen. */
function labelTools(actions, displayTools) {
  const learningTools = actions.querySelector('.header-learning-tools');
  for (const [group, label] of [[displayTools, 'Einstellungen'], [learningTools, 'Lernstand verwalten']]) {
    if (!group) continue;
    const groupTitle = document.createElement('span');
    groupTitle.className = 'mobile-navigation-group-title';
    groupTitle.textContent = label;
    groupTitle.setAttribute('aria-hidden', 'true');
    group.prepend(groupTitle);
  }
}

/**
 * Initialisiert den Menüdialog, sobald der gemeinsame Kopfbereich verfügbar ist.
 * @returns {void} Kein Rückgabewert.
 */
function bindHeaderNavigation() {
  const header = document.querySelector('.site-header');
  const navigation = header?.querySelector('.header-nav');
  const actions = header?.querySelector('.header-actions');
  if (!header || !navigation || !actions) return;

  const viewport = window.matchMedia('(max-width: 800px)');
  const project = header.querySelector('.header-project');
  const displayTools = actions.querySelector('.header-display-tools');
  const panel = document.createElement('div');
  const toggle = header.querySelector('.header-menu-toggle') || document.createElement('button');
  const overlay = document.createElement('dialog');
  const topbar = document.createElement('div');
  const title = document.createElement('h2');
  const close = document.createElement('button');
  const projectHome = document.createComment('Position der Projekthinweise im Desktop-Header');
  project?.before(projectHome);
  configureMenu(panel, toggle, overlay, topbar, title, close);
  document.body.append(overlay);
  header.append(panel);
  header.insertBefore(toggle, actions);
  panel.append(navigation);

  labelTools(actions, displayTools);

  /**
   * Öffnet das native Menü mit Fokusbegrenzung oder stellt Header und Scrollen wieder her.
   * @param {boolean} expanded Gewünschter Zustand.
   * @param {boolean} [restoreFocus] Fokus beim manuellen Schließen zum Auslöser zurückgeben.
   * @returns {void} Kein Rückgabewert.
   */
  function setExpanded(expanded, restoreFocus = false) {
    const opened = viewport.matches && expanded;
    toggle.setAttribute('aria-expanded', String(opened));
    toggle.setAttribute('aria-label', opened ? 'Menü schließen' : 'Menü öffnen');
    toggle.textContent = opened ? '' : '☰';
    if (opened) toggle.append(window.LHUNDG_UI_PARTS.closeIcon());
    document.documentElement.classList.toggle('navigation-open', opened);
    panel.hidden = viewport.matches && !opened;
    if (opened) {
      overlay.append(panel);
      if (!overlay.open) overlay.showModal();
      panel.scrollTop = 0;
      close.focus({ preventScroll: true });
    } else {
      if (overlay.open) overlay.close();
      header.insertBefore(panel, viewport.matches ? toggle : actions);
      if (restoreFocus) toggle.focus({ preventScroll: true });
    }
  }

  /**
   * Verwendet auf Desktop dieselben Originalelemente wieder an ihren bisherigen Positionen.
   * @returns {void} Kein Rückgabewert.
   */
  function syncViewport() {
    const activeElement = document.activeElement;
    header.classList.toggle('has-mobile-navigation', viewport.matches);
    if (viewport.matches) {
      /* Visuelle Reihenfolge und Tab-Reihenfolge bleiben identisch. */
      if (displayTools) actions.prepend(displayTools);
      panel.append(actions);
      if (project) panel.append(project);
    } else {
      if (displayTools) actions.append(displayTools);
      header.append(actions);
      if (project) projectHome.after(project);
    }
    setExpanded(false);
    if (viewport.matches && panel.contains(activeElement)) toggle.focus();
    if (!viewport.matches && topbar.contains(activeElement)) navigation.querySelector('a')?.focus();
  }

  toggle.addEventListener('click', () => setExpanded(!overlay.open));
  close.addEventListener('click', () => setExpanded(false, true));
  overlay.addEventListener('cancel',
    /** Ersetzt das native Abbrechen durch das gemeinsame Schließen des Menüs. */
    event => {
      event.preventDefault();
      setExpanded(false, true);
    });
  overlay.addEventListener('close', () => {
    if (!overlay.open) setExpanded(false);
  });
  panel.addEventListener('click', event => {
    if (viewport.matches && event.target.closest('a[href]')) setExpanded(false);
  });
  viewport.addEventListener('change', syncViewport);
  syncViewport();
}

if (window.LHUNDG_LAYOUT_READY) void window.LHUNDG_LAYOUT_READY.then(bindHeaderNavigation);
else bindHeaderNavigation();
