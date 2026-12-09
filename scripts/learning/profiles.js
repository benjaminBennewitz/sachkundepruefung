/* scripts/learning/profiles.js */

/**
 * @file Verfügbare Lern- und Prüfungsprofile.
 * @description Quellkataloge und Prüfungsprofile des Trainers.
 * @author Benjamin Bennewitz [B²]
 */
// Zentrale Profildefinitionen: mehrere Ortsprofile dürfen denselben Quellpool verwenden.
// pool verweist auf Fragen; key trennt Kataloglernstände und bleibt für Prüfungssitzungen null.
// examCount bestimmt den Testumfang, passCount die eigene Übungsgrenze; null bedeutet keine Bestehenszusage.
// sections aktiviert die getrennten Teilwertungen und die ausdrückliche Kennzeichnung des Essen-Beispiels.
window.LHUNDG_TRAINER = {
  certificateLabels: Object.freeze({
    para3: 'Für gefährliche Hunde (§ 3)',
    para3and10: 'Für gefährliche Hunde und Hunde bestimmter Rassen (§§ 3, 10)',
    para11: 'Für große Hunde (20/40-Regelung, § 11)'
  }),
  profiles: {
    // Gesamtpool mit Quellenvarianten und eigenem dauerhaftem Lernstand.
    all: {
      pool: 'allPool',
      title: 'Alle Fragen',
      key: 'lhundg-answers-all-v1',
      description: 'Fragen aus den regionalen Katalogen und dem Basispool.'
    },
    // Bisheriger §-3-Basispool, ohne Behauptung eines unveröffentlichten MG-Originalkatalogs.
    mg: {
      pool: 'mgPool',
      title: 'Basispool',
      key: 'lhundg-answers-mg-v1',
      description: '398 Fragen aus den ursprünglichen Rhein-Erft- und Köln-Vorlagen. Themen für §§ 3, 10 und 11 mit großen Überschneidungen zum Kammerkatalog; kein amtlicher Prüfungsbogen.'
    },
    // Rhein-Erft-203-Fassung mit dem ältesten weiter gültigen Antwortschlüssel.
    legacy203: {
      pool: 'legacy203',
      title: 'Rhein-Erft · 203 Fragen',
      key: 'lhundg-answers-v1',
      description: 'Bisheriger §-3-/§-10-Katalog mit seinem eigenen Lösungsschlüssel. Dein alter Lernstand bleibt erhalten.'
    },
    // Zugesandte 97er-Fassung mit eigener Herkunft und eigenem Lernstand.
    rhein97: {
      pool: 'rhein97',
      title: 'Rhein-Erft · 97 Fragen',
      key: 'lhundg-answers-rhein97-v1',
      description: 'Zugesandter Übungsbogen mit Multiple Choice und Zuordnungen. Öffentliche Originaladresse bisher nicht belegt.'
    },
    // Bereitgestellte Kölner Fassung mit eigenen Originalnummern A/B/C.
    koeln: {
      pool: 'koeln',
      title: 'Köln · A / B / C',
      key: 'lhundg-answers-koeln-v1',
      description: '115 aktive Fragen aus dem bereitgestellten Übungsbogen. A11 entfällt im Original.'
    },
    kammer197: {
      pool: 'kammer197',
      title: 'Tierärztekammern · 197 Übungsfragen',
      key: 'lhundg-answers-kammer197-v1',
      defaultExam: 'exam11',
      description: 'Neu formulierte Übungsfragen zur Kammerfassung ab 2025 für große Hunde (§ 11).'
    },
    exam11: {
      certificateScope: 'para11',
      pool: 'kammer197',
      title: '§-11-Übungsrunde · 30 Fragen',
      key: null,
      examCount: 30,
      passCount: null,
      learningMode: 'kammer197',
      description: 'Unverbindliche Prüfungssimulation für große Hunde mit 30 zufällig ausgewählten Übungsfragen. Die Auswertung zeigt deine Lernquote.'
    },
    // 34 zufällige Rhein-Erft-Fragen; Übungsgrenze 24 vollständig richtige Antworten.
    exam34: {
      certificateScope: 'para3and10',
      pool: 'legacy203',
      title: 'Rhein-Erft-Test · 34 Fragen',
      key: null,
      examCount: 34,
      passCount: 24,
      description: 'Unverbindliche, geschätzte Prüfungssimulation. 34 zufällige Fragen aus dem Rhein-Erft-203-Katalog. Übung nach dessen veröffentlichten Eckdaten: mindestens 24 richtig, kein Originalprüfungsbogen.'
    },
    // Eigenes 50er-Beispiel mit gesonderten Teilgrenzen; keine Essener Originalprüfung.
    essenexam: {
      certificateScope: 'para3',
      pool: 'essenExamples',
      title: 'Essen · geschätztes Beispiel',
      key: null,
      examCount: 50,
      passCount: 38,
      sections: window.LHUNDG_ESSEN_SECTIONS,
      description: 'Unverbindliches, geschätztes Beispiel mit 50 Fragen. Die amtliche Zeitvorgabe wurde nicht bestätigt. Die Übung läuft ohne Countdown. Eigene Aufteilung 17 / 17 / 16; 34 vorhandene Katalogfragen und 16 eigene Rechtsfragen. Übungswertung: 1 Punkt nur bei vollständig richtiger Auswahl, keine Teilpunkte. Mindestens 75 % insgesamt UND je Teil; keine Essener Originalprüfung.'
    },
    // 119er-Simulation nach privater Behördenauskunft; kein öffentlich belegter MG-Originalbogen.
    mgexam: {
      certificateScope: 'para3',
      pool: 'mgPool',
      title: 'Mönchengladbach · 119 Fragen',
      key: null,
      examCount: 119,
      passCount: 90,
      description: '119 zufällige Fragen aus dem Basispool. Unverbindliche, geschätzte Prüfungssimulation nach persönlicher Behördenauskunft: Übungsziel 90 richtige Antworten. Die Übung läuft ohne Countdown. Eine amtliche Zeitvorgabe für diese Eckdaten wurde nicht bestätigt.'
    }
  }
};
