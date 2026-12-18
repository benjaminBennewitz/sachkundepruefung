/* scripts/ui/include.js */

/**
 * @file Gemeinsamer Kopf- und Fußbereich.
 * @description Lädt lokale HTML-Fragmente für die laufende Seite und stellt deren Bereitschaft bereit.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

(() => {
  const headerSettings = `
      <button class="icon-button" type="button" aria-label="Über PayPal unterstützen" data-open-support><svg class=""
          width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path
            d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 21l8.8-8.8a5.4 5.4 0 0 0 0-7.6Z" />
        </svg><span class="tool-tip" aria-hidden="true">Über PayPal unterstützen</span></button>
    <div class="header-display-tools" role="group" aria-label="Darstellung">
      <button class="icon-button" type="button" aria-label="Farbschema wechseln" id="themeToggle" data-display-setting><svg class="theme-sun"
          width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4" />
        </svg><svg class="theme-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z" />
        </svg><span class="tool-tip" aria-hidden="true">Farbschema wechseln</span></button><button class="icon-button"
        type="button" data-display-setting data-open-accessibility aria-label="Barrierefreiheit einstellen" aria-haspopup="dialog">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
          stroke-linecap="round" aria-hidden="true">
          <circle cx="12" cy="4" r="2" />
          <path d="M4 8h16m-8 0v6m0 0-4 7m4-7 4 7M8 8l1 6m7-6-1 6" />
        </svg><span class="tool-tip" aria-hidden="true">Barrierefreiheit</span></button>
    </div>
    <div class="header-learning-tools" role="group" aria-label="Lernstandswerkzeuge">
      <!-- BLOCK START: Lernstandswerkzeuge -->
      <a class="icon-button" aria-label="Lernstand laden – im Trainer" href="lernen.html?action=import"><svg
          class="" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 16V4m-4 4 4-4 4 4M5 16v5h14v-5" />
        </svg><span class="tool-tip" aria-hidden="true">Lernstand laden</span></a><a class="icon-button"
        aria-label="Lernstand sichern – im Trainer" href="lernen.html?action=export"><svg class="" width="20"
          height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"
          stroke-linejoin="round" aria-hidden="true">
          <path d="M12 3v12m-4-4 4 4 4-4M5 16v5h14v-5" />
        </svg><span class="tool-tip" aria-hidden="true">Lernstand sichern</span></a><a class="icon-button"
        aria-label="Lernbereich zurücksetzen" aria-haspopup="dialog" href="lernen.html?action=reset" data-header-reset><svg class=""
          width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 11a8 8 0 1 1 2 7M4 4v7h7" />
        </svg><span class="tool-tip" aria-hidden="true">Lernbereich zurücksetzen</span></a>
      <!-- BLOCK END: Lernstandswerkzeuge -->
    </div>
  `;

  /**
   * Setzt die gemeinsamen Werkzeuge ein und übernimmt im Trainer die lokalen Bedienelemente.
   * @param {HTMLElement} slot Kopfbereich der aktuellen Seite.
   * @param {HTMLElement} header Geladenes Header-Fragment.
   * @returns {void} Kein Rückgabewert.
   */
  function prepareHeader(slot, header) {
    const localTools = slot.querySelector('.header-tools');
    const actions = header.querySelector('.header-actions, .header-tools') || document.createElement('div');
    actions.classList.add('header-tools', 'header-actions');
    const settings = document.createElement('template');
    settings.innerHTML = headerSettings;
    const [support, display, learningTools] = settings.content.children;
    const utilities = document.createElement('div');
    utilities.className = 'header-utilities';
    utilities.append(support);
    if (localTools) learningTools.replaceChildren(...localTools.children);
    actions.replaceChildren(utilities, learningTools, display);
    header.append(actions);

  }

  /** Passt die projektbezogenen Fragmentlinks an verschachtelte öffentliche Seiten an. */
  function rebaseFragment(fragment) {
    const root = document.documentElement?.dataset.siteRoot || '';
    if (!root) return;
    for (const element of fragment.querySelectorAll('[href], [src]')) {
      for (const attribute of ['href', 'src']) {
        const value = element.getAttribute(attribute);
        if (value && !/^(?:[#?/]|[a-z][a-z\d+.-]*:)/i.test(value)) {
          element.setAttribute(attribute, root + value);
        }
      }
    }
  }

  /** Markiert die aktuelle Seite bzw. den Atlas als übergeordneten Bereich. */
  function markCurrent(header) {
    const current = new URL(location.href);
    const currentPath = current.pathname.replace(/\/index\.html$/, '/');
    for (const link of header.querySelectorAll('.header-nav a[href]')) {
      const target = new URL(link.getAttribute('href'), current);
      if (target.pathname === currentPath) link.setAttribute('aria-current', 'page');
      else if (target.pathname.endsWith('/hundeatlas.html') && /\/hundeatlas\/[a-z0-9-]+\.html$/.test(currentPath)) link.setAttribute('aria-current', 'location');
    }
  }

  /**
   * Lädt ein projekteeigenes Fragment und ersetzt den Inhalt des vorhandenen Landmarks.
   * @param {HTMLElement} slot Landmark mit relativer Datei-URL und Ersatzlinks.
   * @returns {Promise<void>} Einfügen des Fragments oder Erhalt der Ersatzlinks im Fehlerfall.
   */
  async function loadFragment(slot) {
    if (slot.hasAttribute?.('data-embedded')) {
      slot.removeAttribute('data-layout-src');
      return;
    }
    const path = slot.dataset.layoutSrc;
    try {
      const response = await fetch(path, {
        mode: 'same-origin',
        cache: 'default',
        credentials: 'same-origin',
        signal: AbortSignal.timeout(8000)
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const template = document.createElement('template');
      template.innerHTML = await response.text();
      const fragment = template.content.firstElementChild;
      const isHeader = slot.tagName === 'HEADER';
      const expected = isHeader ? 'header.site-header' : 'footer.site-footer';
      if (!fragment?.matches(expected)) throw new Error('Unerwartetes HTML-Fragment.');

      const active = document.activeElement;
      const hadFocus = slot.contains(active);
      if (isHeader) prepareHeader(slot, fragment);
      rebaseFragment(fragment);
      if (isHeader) markCurrent(fragment);
      slot.replaceChildren(...fragment.childNodes);
      slot.removeAttribute('data-layout-src');
      if (hadFocus) {
        const next = slot.contains(active) ? active : slot.querySelector('a[href]');
        next?.focus({ preventScroll: true });
      }
    } catch (error) {
      slot.dataset.layoutFailed = '';
      console.error(`Der gemeinsame Seitenbereich konnte nicht geladen werden: ${path}`, error);
    }
  }

  // Bei reduzierter Bewegung und im TV-Modus auch den Snapshot-Übergang überspringen.
  /** Berücksichtigt die aktuelle Bewegungseinstellung beim Seitenwechsel. */
  function checkMotion(event) {
    if (event.viewTransition && (matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.body.classList.contains('tv-mode'))) event.viewTransition.skipTransition();
  }
  window.addEventListener?.('pageswap', checkMotion);
  window.addEventListener?.('pagereveal', checkMotion);

  window.LHUNDG_LAYOUT_READY = Promise.all(
    Array.from(document.querySelectorAll('[data-layout-src]'), loadFragment)
  );
})();
