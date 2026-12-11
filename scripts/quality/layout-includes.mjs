/* scripts/quality/layout-includes.mjs */

/**
 * @file Prüfhilfe für gemeinsame Browser-Includes.
 * @description Liest die tatsächlich referenzierte lokale Vorlage unabhängig von Cache-Parametern.
 * @author Benjamin Bennewitz [B²]
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { elements } from './markup.mjs';

/**
 * Liest die Vorlage eines Layout-Landmarks für die statische Strukturprüfung.
 * @param {string} file Absoluter Pfad zur Root-HTML-Datei.
 * @param {'header'|'footer'} landmark Erwarteter Seitenbereich.
 * @returns {string} Unverändertes HTML der referenzierten Vorlage.
 */
export function readLayoutFragment(file, landmark) {
  const slots = elements(readFileSync(file, 'utf8')).filter(tag =>
    tag.name === landmark && Object.hasOwn(tag.attributes, 'data-layout-src')
  );
  assert.equal(slots.length, 1, `${file}: ${landmark}-Include`);
  const target = new URL(slots[0].attributes['data-layout-src'], pathToFileURL(file));
  assert.equal(target.protocol, 'file:', `${file}: lokale Vorlage erforderlich`);
  return readFileSync(fileURLToPath(target), 'utf8');
}
