/* scripts/learning/essen.js */

/**
 * @file Unverbindliche Beispielsimulation nach Essener Rahmenbedingungen.
 * @description Getrennte Auswahl vorhandener Katalogfragen in drei Themenbereichen. Keine Essener Originalfragen.
 * @author Benjamin Bennewitz [B²]
 */
// global LHUNDG_DATA
(() => {
  'use strict';

  /**
   * @typedef {SachkundeQuestion & {examSection: string, example?: boolean,
   *   legalReference?: string, sourceUrl?: string, explanation?: string}} EssenQuestion
   */

  /** @type {{id: string, label: string}[]} Die Dreiteilung ist bestätigt, die konkrete Verteilung unsere Annahme. */
  // Bestätigte Themenbereiche; die konkrete Fragenverteilung bleibt eine eigene Annahme.
  const sections = [
    { id: 'biology', label: 'Biologie und Gesundheit' },
    { id: 'behavior', label: 'Verhalten und Erziehung' },
    { id: 'law', label: 'Recht' }
  ];

  /**
   * Übernimmt ausschließlich Kopien; Originalkatalog, Herkunft und Lösungsschlüssel bleiben unverändert.
   * @param {number[]} ids Ausgewählte Originalnummern aus dem 203er-Katalog.
   * @param {string} section Schlüssel des zugehörigen Übungsteils.
   * @returns {EssenQuestion[]} Eigene Auswahl bestehender Fragen mit Abschnittszuordnung.
   */
  function selectQuestions(ids, section) {
    return ids.map(
      /** Ordnet das Beispiel der passenden Originalaufgabe zu. */
      id => {
        const question = LHUNDG_DATA.legacy203.find(item => item.id === id);  // Originalfrage aus Rhein-Erft 203; übernommen wird anschließend nur eine Kopie.
        // Eine fehlende Originalfrage bricht den Aufbau ab, statt still einen unvollständigen Test zu erzeugen.
        if (!question) throw new Error(`Fehlende Essen-Beispielfrage: ${id}`);
        return { ...question, examSection: section };
      });
  }

  // Stellt die gemeinsamen Abschnittsnamen für Profilbeschreibung, Fragenkarten und Teilwertung bereit.
  window.LHUNDG_ESSEN_SECTIONS = sections;
  // Baut das feste 17/17/16-Beispiel ausschließlich aus kopierten Katalogfragen auf.
  LHUNDG_DATA.essenExamples = [
    ...selectQuestions([94, 97, 105, 113, 115, 118, 124, 127, 130, 133, 137, 140, 142, 146, 152, 154, 158], 'biology'),
    ...selectQuestions([1, 3, 8, 9, 11, 13, 18, 21, 24, 25, 28, 31, 33, 51, 62, 70, 77], 'behavior'),
    ...selectQuestions([20, 30, 35, 40, 50, 55, 69, 74, 83, 104, 120, 194, 198, 200, 201, 203], 'law')
  ];
})();
