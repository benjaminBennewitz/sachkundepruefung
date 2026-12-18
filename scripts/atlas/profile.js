/* scripts/atlas/profile.js */

/**
 * @file Bildansichten und anatomische Merkmale.
 * @description Steuert die unabhängige Galerie eines Atlasprofils ohne Änderungen am Lernzustand.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

/** @param {HTMLElement} gallery Interaktiver Bildbereich des Rasseprofils. */
function bindGallery(gallery) {
  const views = [...gallery.querySelectorAll('[data-atlas-view]')];
  const buttons = [...gallery.querySelectorAll('[data-atlas-perspective]')];
  const markers = gallery.querySelector('[data-atlas-markers]');
  const zoom = gallery.querySelector('[data-atlas-zoom]');
  const description = gallery.querySelector('[data-atlas-description]');
  let current = 'side';
  let showMarkers = false;
  let zoomed = false;
  const viewport = gallery.querySelector('.atlas-gallery-viewport');

  /** Synchronisiert Ansicht und Beschriftung mit den zugänglichen Schaltflächen. */
  function update() {
    for (const view of views) view.hidden = view.dataset.atlasView !== current;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.atlasPerspective === current));
    markers.setAttribute('aria-pressed', String(showMarkers));
    markers.textContent = showMarkers ? 'Merkmale ausblenden' : 'Merkmale anzeigen';
    gallery.classList.toggle('atlas-markers-visible', showMarkers);
    gallery.classList.toggle('atlas-zoomed', zoomed);
    zoom.setAttribute('aria-pressed', String(zoomed));
    zoom.textContent = zoomed ? 'Normalansicht' : 'Vergrößern';
    description.hidden = !showMarkers;
    if (showMarkers) description.textContent = 'Wähle eine nummerierte Markierung, um das Merkmal zu lesen.';
  }

  for (const button of buttons) button.addEventListener('click',
    /** Setzt Vergrößerung und Bildausschnitt beim Perspektivwechsel zurück. */
    () => {
      current = button.dataset.atlasPerspective;
      zoomed = false;
      viewport.scrollLeft = 0;
      update();
    });
  markers.addEventListener('click', () => { showMarkers = !showMarkers; update(); });
  zoom.addEventListener('click', () => { zoomed = !zoomed; update(); });
  for (const marker of gallery.querySelectorAll('[data-atlas-feature]')) {
    marker.style.left = `${marker.dataset.x}%`;
    marker.style.top = `${marker.dataset.y}%`;
    marker.addEventListener('click', () => {
      description.textContent = marker.dataset.atlasFeature;
    });
  }
  gallery.querySelector('[data-atlas-tools]').hidden = false;
  update();
}

for (const gallery of document.querySelectorAll('[data-atlas-gallery]')) bindGallery(gallery);
