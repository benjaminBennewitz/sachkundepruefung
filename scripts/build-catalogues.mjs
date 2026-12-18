/** @file Erzeugt synchron ladbare Datenmodule aus den redaktionellen JSON-Dateien. */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { projectRoot } from './config.mjs';

/** Schützt die beiden Unicode-Zeilentrenner auch für ältere Browser. */
function literal(value) {
  return JSON.stringify(value).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

/**
 * Hält Datensätze beim Umbruch zusammen. Die lesbare Einzelfassung liegt unter docs/catalogues.
 * @param {object|Array} data Index oder geordnete Liste.
 * @param {number} count Anzahl vollständiger Einträge je Ausgabezeile.
 * @returns {string} JavaScript-Literal ohne zusätzliche Laufzeitabhängigkeit.
 */
function rows(data, count) {
  const list = Array.isArray(data);
  const keys = Object.keys(data);
  const lines = [];
  for (let i = 0; i < keys.length; i += count) {
    const items = [];
    for (const key of keys.slice(i, i + count)) {
      items.push((list ? '' : literal(key) + ':') + literal(data[key]));
    }
    lines.push('  ' + items.join(','));
  }
  return (list ? '[\n' : '{\n') + lines.join(',\n') + (list ? '\n]' : '\n}');
}

/** Schreibt jede regionale Teilsammlung separat, damit der Import dieselbe Struktur erzeugt. */
export function regionalLiteral(pack) {
  const fields = [];
  for (const [key, values] of Object.entries(pack)) {
    fields.push(literal(key) + ': ' + rows(values, key === 'questions' ? 2 : 32));
  }
  return '{\n' + fields.join(',\n') + '\n}';
}

/** Baut die Laufzeitfassung und lässt die Prüfsummen der redaktionellen Freigabe unangetastet. */
function build(name, format) {
  const source = resolve(projectRoot, 'docs/catalogues/' + name + '.json');
  const target = resolve(projectRoot, 'scripts/learning/' + name + '.js');
  const text = format(JSON.parse(readFileSync(source, 'utf8')));
  writeFileSync(target, text.replace(/\n/g, '\r\n'));
}

const dataHeader = `/* scripts/learning/data.js */
/* Generiert aus docs/catalogues/data.json mit scripts/build-catalogues.mjs. */

/**
 * @file Quellbezogener Fragenbestand.
 * @description Frageobjekte, redaktionelle Übungsfassungen und stabile Katalogreferenzen.
 * @author Benjamin Bennewitz [B²]
 */

/**
 * @typedef {object} SachkundeQuestion
 * @property {number} id Stabile numerische Frage-ID.
 * @property {string} uid Dauerhafte quellbezogene ID für gespeicherte Positionen.
 * @property {string} source Lesbarer Katalogname.
 * @property {string} sourceKey Schlüssel für Quellenangaben und Originalverweise.
 * @property {string} sourceId Originalnummer innerhalb des Katalogs.
 * @property {number} [sourcePage] Optionale Seitenangabe der Vorlage.
 * @property {string} prompt Wortlaut der Frage.
 * @property {string} category Themenbezeichnung aus dem Datenbestand.
 * @property {'multi'|'mapping'} type Fragetyp.
 * @property {string[]} options Antwortbuchstaben in der vorgesehenen Reihenfolge.
 * @property {Record<string, string>} answers Antworttexte nach Buchstaben.
 * @property {string[]} correct Vollständiger Lösungsschlüssel als Antworttokens.
 * @property {boolean} requiresVisual Ob die Aufgabenabbildung benötigt wird.
 * @property {string[]} images Lokale Bildpfade relativ zum HTML-Dokument.
 * @property {string[]} [mappingKeys] Positionen einer Zuordnungsaufgabe.
 * @property {string[]} [mappingChoices] Zulässige Ziele der Zuordnung.
 * @property {Record<string, string>} [mappingLabels] Sichtbare Positionsbeschriftungen.
 * @property {Record<string, string>} [mappingTargets] Erläuterungen möglicher Ziele.
 * @property {string[]} [topics] Redaktionell zugeordnete Themen für den Lernfilter.
 * @property {boolean} [reworded] Redaktionell neu formulierte Übungsfrage mit erhaltenem Quellenschlüssel.
 * @property {boolean} [referenceOnly] Kennzeichnet die gesondert einzuordnende historische Vorlage.
 * @property {string} [note] Ergänzender quellenbezogener Hinweis.
 */

/**
 * Redaktionell bestätigte Dubletten: Varianten-ID → gemeinsame Gruppen-ID.
 * Die Gruppen-ID ist eine vorhandene Frage-ID; die Varianten bleiben als Quellenreferenzen erhalten.
 * Weitere semantisch gleichwertige Aufgaben werden erst nach fachlicher Einzelprüfung zugeordnet.
 */
`;

/** Erzeugt data.js mit dem bisherigen öffentlichen Namensraum. */
export function dataModule(data) {
  return dataHeader + `window.LHUNDG_QUESTION_GROUPS = Object.freeze(${rows(data.groups, 24)});
window.LHUNDG_QUESTIONS = ${rows(data.questions, 2)};
window.LHUNDG_POOLS = ${rows(data.pools, 1)};

/** Verknüpft die Pools mit denselben Frageobjekten und baut den Index nur einmal auf. */
(function resolvePools() {
  const byId = new Map();
  const pools = {};
  for (const question of window.LHUNDG_QUESTIONS) byId.set(question.id, question);
  for (const [name, ids] of Object.entries(window.LHUNDG_POOLS)) {
    pools[name] = [];
    for (const id of ids) pools[name].push(byId.get(id));
  }
  window.LHUNDG_DATA = pools;
})();

window.LHUNDG_IMAGE_SIZES = ${rows(data.sizes, 8)};
window.LHUNDG_IMAGE_WIDE = ${rows(data.wide, 8)};
window.LHUNDG_IMAGE_FEATURES = ${rows(data.features, 4)};
`;
}

/** Erzeugt explanations.js mit dem bisherigen öffentlichen Namensraum. */
export function explanationsModule(data) {
  return `/* scripts/learning/explanations.js */
/* Generiert aus docs/catalogues/explanations.json mit scripts/build-catalogues.mjs. */

/**
 * @file Quellenbezogene ergänzende Frageerklärungen.
 * @description Quellenbezogene Lernhinweise; verändert weder Originalantworten noch Bewertung.
 * @author Benjamin Bennewitz [B²]
 */

window.LHUNDG_EXPLANATIONS = ${rows(data, 2)};
`;
}

/** Erzeugt regional-packs.js mit dem bisherigen öffentlichen Namensraum. */
export function regionalModule(data) {
  return `/* scripts/learning/regional-packs.js */
/* Generiert aus docs/catalogues/regional-packs.json mit scripts/build-catalogues.mjs. */

/**
 * @file Regionale Lernkataloge.
 * @description Enthält die deduplizierten Fragen und ihre Positionen in den Originalfassungen.
 * @author Benjamin Bennewitz [B²]
 */
window.LHUNDG_REGIONAL_PACKS = ${regionalLiteral(data)};
`;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  build('data', dataModule);
  build('explanations', explanationsModule);
  build('regional-packs', regionalModule);
}
