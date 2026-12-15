/* scripts/atlas/size.js */

/**
 * @file Universeller Größenvergleich.
 * @description Skaliert neutrale Bildmotive anhand der tatsächlichen Widerristhöhe und Menschengröße.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

/** @param {HTMLElement} root Eigenständige Vergleichskomponente mit Rassedaten im Markup. */
function bindSizeComparison(root) {
  const human = root.querySelector('[data-human-height]');
  const dog = root.querySelector('[data-dog-height]');
  const sexes = [...root.querySelectorAll('[data-size-sex]')];
  const humanShape = root.querySelector('[data-human-shape]');
  const dogShape = root.querySelector('[data-dog-shape]');
  const humanLine = root.querySelector('[data-human-line]');
  const dogLine = root.querySelector('[data-dog-line]');
  const humanText = root.querySelector('[data-human-text]');
  const dogText = root.querySelector('[data-dog-text]');
  const result = root.querySelector('[data-size-result]');
  const floor = 248;
  const scale = 1.08;

  /** Aktualisiert Maße in einem gemeinsamen SVG-Koordinatensystem (1 cm = 1,08 Einheiten). */
  function render() {
    const h = Number(human.value);
    const d = Number(dog.value);
    const hy = floor - h * scale;
    const dy = floor - d * scale;
    human.setAttribute('aria-valuetext', `${h} cm`);
    dog.setAttribute('aria-valuetext', `${d} cm Widerristhöhe`);
    humanShape.setAttribute('transform', `translate(108 ${floor}) scale(${h * scale / 180})`);
    dogShape.setAttribute('transform', `translate(205 ${floor}) scale(${d * scale / 100})`);
    humanLine.setAttribute('y1', hy); humanLine.setAttribute('y2', hy);
    dogLine.setAttribute('x1', 205 + 60.843 * d * scale / 100);
    dogLine.setAttribute('y1', dy); dogLine.setAttribute('y2', dy);
    humanText.setAttribute('y', hy - 6); humanText.textContent = `${h} cm`;
    dogText.setAttribute('y', dy - 6); dogText.textContent = `${d} cm`;
    result.textContent = `Mensch: ${h} cm · Hund: ${d} cm Widerristhöhe · Widerrist entspricht ${Math.round(d / h * 100)} % der Körpergröße`;
  }

  for (const button of sexes) button.addEventListener('click', () => {
    for (const item of sexes) item.setAttribute('aria-pressed', String(item === button));
    dog.value = button.dataset.sizeSex;
    render();
  });
  human.addEventListener('input', render);
  dog.addEventListener('input', () => {
    for (const item of sexes) item.setAttribute('aria-pressed', 'false');
    render();
  });
  root.querySelector('[data-size-controls]').hidden = false;
  render();
}

for (const root of document.querySelectorAll('[data-atlas-size]')) bindSizeComparison(root);
