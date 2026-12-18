/* scripts/atlas/overview.js */

/**
 * @file Atlasübersicht.
 * @description Durchsucht freigegebene Rassekarten nach Namen und Synonymen.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

/** @param {string} value Suchbegriff. @returns {string} Normalisierte Schreibweise. */
function normalize(value) {
  return value.toLocaleLowerCase('de').normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]/g, '');
}

const search = document.querySelector('[data-atlas-search]');
if (search) {
  const cards = [...document.querySelectorAll('[data-atlas-card]')];
  const result = document.querySelector('[data-atlas-count]');
  search.closest('[data-atlas-search-tools]').hidden = false;
  search.addEventListener('input',
    /** Filtert die Karten anhand der normalisierten Suchanfrage. */
    () => {
      const query = normalize(search.value);
      for (const card of cards) card.hidden = !normalize(card.dataset.atlasCard).includes(query);
      const count = cards.filter(card => !card.hidden).length;
      result.textContent = `${count} ${count === 1 ? 'Rasseprofil' : 'Rasseprofile'}`;
    });
}
