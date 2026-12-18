/* scripts/learning/regional-exams.js */

/**
 * @file Regionale Orientierungssimulationen.
 * @description Verknüpft bestehende Fragen mit lokalen Übungsregeln und Sachgebieten.
 * @author Benjamin Bennewitz [B²]
 */
(() => {
  'use strict';

  /* Die Zuordnung folgt dem Inhalt einzelner Fragen. Zahlen je Gebiet sind Übungsannahmen. */
  const subjects = [
    { id: 'puppies', label: 'Welpenkauf und Aufzucht', ids: [11, 63, 73, 112, 4] },
    { id: 'learning', label: 'Lernverhalten', ids: [15, 136, 141, 165, 1041] },
    { id: 'public', label: 'Hund und Öffentlichkeit', ids: [53, 102, 106, 111, 116, 122, 128, 3500607564] },
    { id: 'expression', label: 'Ausdrucksverhalten', ids: [6, 16, 26, 41, 46, 51, 65, 75, 76, 1051] },
    { id: 'care', label: 'Haltung, Pflege und Gesundheit', ids: [101, 115, 124, 127, 140, 1057, 96213885, 1274190750, 2691468189] },
    { id: 'law', label: 'Hund und Recht', ids: [50, 1036, 64, 1050478809, 3822197351, 1770259903, 2257700140] },
    { id: 'human', label: 'Hund und Mensch', ids: [18, 33, 82, 170, 1085, 2369081525] },
    { id: 'nrw', label: 'Rechtsfragen zum Landeshundegesetz NRW', ids: [3389489200, 1942766358, 822134745, 1027769061] }
  ];

  /* Eindeutige Bestandsfragen für das Acht-Gebiete-Modell und dessen Sieben-Gebiete-Fassung.
     Oberhausen behält seine eigenständige Fünf-Gebiete-Auswahl (u. a. die Variante ID 2006). */
  const orientationExtraIds = {
    puppies: [2],                       /* Rassetypische Veranlagungen bei der Auswahl eines Hundes. */
    public: [667063932],                /* Sichere Begegnung zwischen kleinem und großem Hund. */
    care: [77, 1210689515],             /* Gesundheitliche Ursachen von Aggression; Tollwutübertragung. */
    human: [8, 3098, 2016]             /* Einfluss des Menschen, Eigenschutz und sichere Führung. */
  };

  /* Für Oberhausen wird nur der dortige Pool um fachlich passende Bestandsfragen erweitert. */
  const oberhausenExtraIds = [[2, 1083], [1015], [104, 2006, 50], [56], [64, 1210689515, 77]];
  const nrwDraw = [5, 5, 8, 7, 7, 5, 5, 4];
  const standardDraw = [4, 5, 6, 5, 6, 5, 5];
  const sectionRate = 0.5;
  const totalRate = 0.75;

  const editions = {
    duesseldorf: {
      title: 'Düsseldorf', examCount: 34, passCount: 24, timeWithoutLimit: true,
      source: 'regional-koeln-2019',
      description: 'Behördlich mitgeteilt: 34 Fragen ohne Zeitlimit, mindestens 24 vollständig richtig. Mehrere Antworten können richtig sein. Unvollständige Lösungen zählen als falsch, Teilpunkte gibt es nicht. Düsseldorf empfiehlt den offiziellen Kölner Fragenkatalog zum Lernen.'
    },
    wesel: {
      title: 'Kreis Wesel', durationMinutes: 45, draw: nrwDraw,
      description: 'Mitgeteilt für den D.O.Q.-Test NRW: 46 Single-Choice-Fragen in 45 Minuten, mindestens 75 % insgesamt und 50 % je Sachgebiet. Die Unterlagen nennen auch Plus- und Minuspunkte. Da deren Anwendung offen ist, zählt hier jede vollständig richtige Antwort als ein Punkt. Fragen und Verteilung sind eine Übungsauswahl.'
    },
    borken: {
      title: 'Kreis Borken', durationMinutes: 45, draw: nrwDraw,
      description: 'Schriftliche Behördenauskunft vom 14. Dezember 2026 für gefährliche Hunde (§ 3): 46 Fragen, 45 Minuten, acht Sachgebiete, mindestens 75 % insgesamt und 50 % je Sachgebiet. Eigene Übungsannahmen: acht fachlich passende Gebiete nach dem vorhandenen Modell, Verteilung 5 / 5 / 8 / 7 / 7 / 5 / 5 / 4, Single Choice mit vier Optionen und ein Punkt je richtiger Antwort. Amtliche Gebietsbezeichnungen, Verteilung, Antwortformat und Prüfungssystem sind unbekannt.'
    },
    'siegen-wittgenstein': {
      title: 'Kreis Siegen-Wittgenstein', examCount: 35, passCount: 27, timeWithoutLimit: true,
      certificateScope: 'para3and10and11', source: 'allPool', resultKind: 'goal',
      resultNote: 'Eigene Übungswertung: 27 von 35 vollständig richtig, ohne Teilpunkte. Die Behörde bestätigt mindestens 75 %; eine Teilpunktewertung wurde nicht mitgeteilt. Das Ergebnis ist keine amtliche Bestehensentscheidung.',
      description: 'Schriftliche Behördenauskunft vom 14. Dezember 2026: etwa 35 Multiple-Choice-Fragen mit möglichen Mehrfachantworten, mindestens 75 %, Präsenzprüfung ohne Zeitlimit, 80 €. Einheitliche Sachkundeprüfung nach § 6; der Nachweis umfasst dort auch Hunde nach § 10 und § 11. Die Übung legt 35 Fragen fest, nutzt vorhandene Lernfragen und Schaubilder und zählt nur vollständig richtige Lösungen (27 von 35). Die amtliche Teilpunktewertung ist nicht bekannt.'
    },
    mettmann: {
      title: 'Kreis Mettmann', durationMinutes: 45, draw: standardDraw,
      description: 'Orientierung an der übermittelten Standardordnung für D.O.Q.-Test 2.0: 36 Single-Choice-Fragen in 45 Minuten, mindestens 27 richtig und mindestens 50 % in jedem der sieben Sachgebiete. Die Ordnung lässt regionale Varianten zu. Die Fragen und ihre Verteilung stammen aus dieser Lernhilfe.'
    },
    unna: {
      title: 'Kreis Unna', examCount: 45, durationMinutes: 60, maxWrong: 10,
      source: 'mgPool',
      description: 'Schriftliche Behördenauskunft vom Dezember 2026: 45 Fragen in 60 Minuten, höchstens zehn falsche Antworten. Zum Bestehen sind mindestens 35 richtige Antworten nötig. Jede richtige Lösung zählt einen Punkt, ohne gesonderte Punktewertung. Einzelne Aufgaben können Buchstaben oder Zahlen zuordnen lassen. Die Prüfungsgebühr beträgt laut Auskunft 40 €. Empfohlen ist der Kölner Fragenkatalog vom Mai 2019.'
    },
    muenster: {
      title: 'Münster', draw: nrwDraw,
      description: 'Mitgeteilt sind 46 Single-Choice-Fragen aus acht Kategorien, mindestens 75 % insgesamt und 50 % je Kategorie. Die amtliche Zeitvorgabe, Kategorien im Detail und Fragenpool bleiben offen. Die Übung übernimmt acht fachlich passende Sachgebiete und nutzt eine eigene Fragenverteilung.'
    },
    paderborn: {
      title: 'Kreis Paderborn', durationMinutes: 45, draw: nrwDraw,
      description: 'Mitgeteilt sind 46 Single-Choice-Fragen in 45 Minuten, mindestens 75 % insgesamt und 50 % in jedem der acht Sachgebiete. Ergänzende Auskunft vom 9./10. Dezember 2026: Externer Online-Anbieter, kein Bezug zu öffentlichen Fragenkatalogen und keine festgelegte Anzahl je Sachgebiet. Die Übung nutzt eigene Ziehungsanteile und vorhandene Lernfragen; der Anbieter ist nicht bekannt.'
    },
    solingen: {
      title: 'Solingen', examCount: 36, passCount: 27, timeWithoutLimit: true,
      source: 'allPool', resultKind: 'goal',
      resultNote: 'Eigenes Übungsziel: 27 von 36 vollständig richtig (75 %), ohne Teilpunkte. Die gewichtete Originalprüfung wird nicht nachgebildet. Das Ergebnis ist keine amtliche Bestehensentscheidung.',
      description: 'Schriftliche Behördenauskunft und drei übermittelte Prüfungsvarianten: 33, 36 oder 33 Fragen, unterschiedliche Punktwerte und kein Zeitlimit. Unsere Orientierung umfasst 36 vorhandene Lernfragen, auch Zuordnungen und Schaubilder. Eigenes strengeres Übungsziel: 27 vollständig richtige Lösungen (75 %), ohne Teilpunkte; nicht die amtliche Bestehensgrenze.'
    },
    oberhausen: {
      title: 'Oberhausen', durationMinutes: 45, draw: [7, 6, 11, 10, 12], sectionRate: 0.6,
      resultKind: 'written',
      resultNote: 'In Oberhausen folgt unabhängig vom Testergebnis ein Fachgespräch, in dem insbesondere falsch beantwortete Fragen besprochen werden können. Diese Übung bildet ausschließlich den computergestützten Prüfungsteil ab.',
      description: 'Bestätigt: D.O.Q.-Test mit 46 Single-Choice-Fragen in 45 Minuten, mindestens 35 richtig insgesamt und mindestens 60 % je Sachgebiet. Eigene Verteilung 7 / 6 / 11 / 10 / 12, keine amtliche Fragenquote. Das anschließende Fachgespräch ist immer erforderlich und wird nicht simuliert.'
    },
    'rhein-sieg': {
      title: 'Rhein-Sieg-Kreis', examCount: 38, passCount: 28, durationMinutes: 60,
      source: 'regional-rhein-sieg',
      description: 'Schriftliche Behördenauskunft vom 10. Dezember 2026: 38 Fragen, mindestens 28 richtig, 60 Minuten, eine Wiederholung möglich. Die Übung zieht aus fachlich eingeordneten vorhandenen Lernfragen und zwei eigenen nichtrechtlichen Ergänzungen; Zufallsauswahl und Bewertung nur vollständiger Lösungen sind eigene Übungsregeln. Übungsversuche sind nicht begrenzt.'
    },
    neuss: {
      title: 'Rhein-Kreis Neuss', examCount: 34, passCount: 24, timeWithoutLimit: true,
      certificateScope: 'para3and10', source: 'regional-rhein-kreis-neuss',
      description: 'Schriftliche Behördenauskunft vom 9./10. Dezember 2026 für § 3 und § 10: 34 schriftliche Fragen, mindestens 24 richtig, kein Zeitlimit, 80 € pro Person. Der Kreis empfiehlt seinen offiziellen Fragenkatalog. Die Übung nutzt vorhandene neu formulierte Lernfragen aus dieser Katalogzuordnung und wertet vollständige Lösungen. Ein verpflichtendes Fachgespräch wurde nicht genannt.'
    },
    dueren: {
      title: 'Kreis Düren', examCount: 30, maxWrong: 10, source: 'koeln',
      description: 'Mitgeteilt sind 25 bis 30 Fragen und höchstens zehn Fehler. Die Übung umfasst 30 Fragen. Offene oder unvollständige Lösungen zählen als Fehler. Die amtliche Zeitvorgabe ist unbekannt.'
    },
    koeln: {
      title: 'Köln', examCount: 34, passCount: 24, source: 'regional-koeln-2019',
      description: 'Schriftliche Auskunft der Stadt Köln vom Dezember 2026: etwa 34 Fragen, höchstens zehn falsche Antworten. Die Stadt empfiehlt ihren offiziellen Fragenkatalog zur Vorbereitung. Die Übung umfasst genau 34 Fragen. Zum Bestehen sind mindestens 24 vollständig richtige Antworten nötig. Die amtliche Zeitvorgabe ist unbekannt, die Übung läuft ohne Countdown.'
    }
  };

  /**
   * Erstellt die einheitliche Konfiguration für Optionen, Karten und Testlogik.
   * @param {string} slug Ortskennung.
   * @param {object} edition Eckdaten und Quellenbeschreibung.
   * @returns {object} Profilparameter für die bestehende Prüfungssteuerung.
   */
  function definition(slug, { title, source, draw, description, ...rules }) {
    const sections = draw?.map(
      /** Überträgt die Vorgaben des Prüfungsabschnitts. */
      (drawCount, index) => {
        const { id, label } = subjects[index];
        return { id, label, drawCount };
      });
    const examCount = draw ? draw.reduce((sum, count) => sum + count, 0) : rules.examCount;
    const passCount = rules.passCount ?? (draw ? Math.ceil(examCount * totalRate) : examCount - rules.maxWrong);
    return {
      title, source,
      exam: {
        ...rules, examCount, passCount, sections, sectionRate: sections && (rules.sectionRate ?? sectionRate),
        mode: `${slug}exam`, certificateScope: rules.certificateScope || 'para3',
        learningMode: source === 'mgPool' ? 'mg' : source === 'allPool' ? 'all' : source || 'all',
        examInfo: ['dueren', 'muenster', 'paderborn', 'solingen', 'oberhausen', 'neuss', 'rhein-sieg', 'borken', 'siegen-wittgenstein'].includes(slug)
          ? `hundewissen.html#ort-${slug}` : `gut-zu-wissen.html#test-${slug}`,
        description
      }
    };
  }

  /**
   * Übernimmt nur vorhandene, überarbeitete Aufgaben aus der benannten Fassung.
   * @param {string} slug Ortskennung.
   * @param {string} source Schlüssel des bestehenden Katalogs.
   * @returns {object[]} Frageobjekte mit ihren unveränderten Schlüsseln.
   */
  function catalogueQuestions(slug, source) {
    const selected = (window.LHUNDG_DATA[source] || []).filter(question => question.reworded &&
      (slug !== 'dueren' || !/^(?:A(?:38|41|49|52)|C\d+)$/u.test(question.sourceId)));
    if (slug !== 'rhein-sieg') return selected;

    /* Fachlich oder sprachlich offene Altfragen bleiben außerhalb dieser Simulation. */
    const entries = window.LHUNDG_REGIONAL_PACKS.catalogues['rhein-sieg'] || [];
    const excluded = new Set(entries.filter(entry => ['A52', 'B12'].includes(entry.sourceId)).map(entry => entry.id));
    return [...selected.filter(question => !excluded.has(question.id)),
      ...(window.LHUNDG_REGIONAL_PACKS.ownQuestions || []).filter(question => !question.topics.includes('Recht'))];
  }

  /**
   * Verwendet den bestehenden Gesamtpool ohne identische Fragetexte in derselben Übung.
   * @param {Map<number, object>} questions Vorhandene Aufgaben.
   * @param {number[]} ids Auswahl vorhandener Frage-IDs.
   * @returns {object[]} Redaktionell überarbeitete Lernfragen.
   */
  function learningQuestions(questions, ids) {
    const seen = new Set();
    return ids.map(id => questions.get(id)).filter(
      /** Erlaubt nur passende Aufgaben aus dem Lernbestand. */
      question => {
        if (!question?.reworded || seen.has(question.prompt)) return false;
        seen.add(question.prompt);
        return true;
      });
  }

  /** Wählt Abschnittsfragen oder den regionalen Lernbestand gemäß Prüfungsprofil. */
  function selectExamQuestions(slug, profile, sections, questions) {
    return sections
      ? sections.flatMap(
        /** Ergänzt je Abschnitt die regionalen Zusatzfragen. */
        (section, index) => {
          const extraIds = slug === 'oberhausen'
            ? oberhausenExtraIds[index] : (orientationExtraIds[section.id] || []);
          const ids = [...subjects[index].ids, ...extraIds];
          return ids.map(
            /** Markiert unzulässige Aufgaben für die Prüfung des gesamten Satzes. */
            id => {
              const question = questions.get(id);
              if (!question?.reworded && !question?.example) return null;
              if (question.type !== 'multi' || question.options.length !== 4 || question.correct.length !== 1) return null;
              return { ...question, examSection: section.id, singleChoice: true };
            });
        })
      : slug === 'solingen'
        ? learningQuestions(questions, window.LHUNDG_REGIONAL_PACKS.allQuestionIds)
        : slug === 'siegen-wittgenstein'
          ? learningQuestions(questions, window.LHUNDG_REGIONAL_PACKS.learningQuestionIds)
            .filter(question => question.type === 'multi')
          : catalogueQuestions(slug, profile.source);
  }

  /** Bündelt die vorgeschriebenen Aufgabentypen je Prüfungsort als Fragen-IDs. */
  function requiredGroups(slug, selected) {
    if (slug === 'solingen') {
      /* Die Orientierung enthält auch bei Zufallsauswahl die bekannten Aufgabenarten. */
      return [
        /** Zuordnungsaufgaben müssen vertreten sein. */
        question => question.type === 'mapping',
        /** Bildfragen bleiben eine eigene Auswahlgruppe. */
        question => question.type === 'multi' && question.requiresVisual,
        /** Mehrfachlösungen ohne Bild werden gesondert gezogen. */
        question => question.type === 'multi' && question.correct.length > 1 && !question.requiresVisual,
        /** Deckt rechtliche Pflichten ab. */
        question => question.topics.includes('Recht'),
        /** Sichert den Gesundheitsanteil. */
        question => question.topics.includes('Gesundheit'),
        /** Berücksichtigt Erziehungsfragen. */
        question => question.topics.includes('Erziehung'),
        /** Sichert Aufgaben zu Haltung und Pflege. */
        question => question.topics.includes('Haltung und Pflege')
      ].map(matches => selected.filter(matches).map(question => question.id));
    }
    if (slug === 'siegen-wittgenstein') {
      /* Die Übung enthält Schaubilder und Aufgaben mit mehreren richtigen Antworten. */
      return [
        /** Mindestens eine visuelle Aufgabe ist vorgesehen. */
        question => question.requiresVisual,
        /** Die Mehrfachlösung darf keine Bildfrage sein. */
        question => !question.requiresVisual && question.correct.length > 1
      ].map(matches => selected.filter(matches).map(question => question.id));
    }
    return [];
  }

  /**
   * Registriert neue Prüfungen über denselben Weg wie die übrigen regionalen Tests.
   * @param {Function} registerExam Registrierungsfunktion des Trainers.
   * @param {Map<number, object>} byId Vorhandene Katalogfragen.
   * @returns {void} Ergänzt ausschließlich Prüfungsprofile und ihre Pools.
   */
  function register(registerExam, byId) {
    const questions = new Map(byId);
    for (const question of window.LHUNDG_DATA.essenExamples || []) {
      if (question.example) questions.set(question.id, question);
    }
    for (const [slug, edition] of Object.entries(editions)) {
      const profile = definition(slug, edition);
      const pool = `exam-${slug}`;
      const sections = profile.exam.sections;
      const selected = selectExamQuestions(slug, profile, sections, questions);
      if (selected.some(question => !question) || new Set(selected.map(question => question.id)).size !== selected.length ||
          sections?.some(section => selected.filter(question => question.examSection === section.id).length < section.drawCount)) continue;

      const groups = requiredGroups(slug, selected);
      if (groups.some(group => !group.length)) continue;
      if (groups.length) profile.exam.requiredQuestionGroups = groups;
      window.LHUNDG_DATA[pool] = selected;
      const learning = window.LHUNDG_TRAINER.profiles[profile.source];
      registerExam(profile, pool, selected.length, learning?.catalogueEntries ? {
        regionalSource: learning.regionalSource, catalogueEntries: learning.catalogueEntries
      } : undefined);
    }
  }

  /** Ergänzt die vorhandene Startseitenauswahl aus denselben Regeln wie im Trainer. */
  function appendShortcuts(container) {
    if (!container) return;
    const labels = window.LHUNDG_TRAINER.certificateLabels;
    for (const [slug, edition] of Object.entries(editions)) {
      const { title, exam } = definition(slug, edition);
      const link = document.createElement('a');
      link.href = `lernen.html?mode=${exam.mode}`;
      const name = document.createElement('strong');
      name.textContent = title;
      const category = document.createElement('span');
      category.className = 'test-certificate';
      category.textContent = labels[exam.certificateScope];
      const parameters = document.createElement('span');
      parameters.className = 'test-parameters';
      const threshold = exam.maxWrong ? `max. ${exam.maxWrong} falsche/offene`
        : `ab ${exam.passCount} richtig${exam.sections ? ` und je Sachgebiet ${exam.sectionRate * 100} %` : ''}`;
      const time = exam.durationMinutes ? `${exam.durationMinutes} Minuten`
        : exam.timeWithoutLimit ? 'Kein Zeitlimit' : 'Übung ohne Countdown';
      parameters.textContent = exam.resultKind === 'goal'
        ? `${exam.examCount} Übungsfragen · Übungsziel ${exam.passCount} richtig · ${time}`
        : `${exam.examCount} Fragen · ${threshold} · ${time}${exam.resultKind === 'written' ? ' · Anschließendes Fachgespräch' : ''}`;
      link.append(name, category, parameters);
      container.append(link);
    }
  }

  /**
   * Liefert Angaben für die Startseiten-Historie ohne Laden der Fragen.
   * @param {string} mode Stabile Kennung eines Prüfungsprofils.
   * @returns {object|null} Name und Umfang eines bekannten Profils.
   */
  function historyProfile(mode) {
    const slug = typeof mode === 'string' && mode.endsWith('exam') ? mode.slice(0, -4) : '';
    if (!Object.hasOwn(editions, slug)) return null;
    const { title, exam } = definition(slug, editions[slug]);
    return { title, examCount: exam.examCount, resultKind: exam.resultKind };
  }

  window.LHUNDG_REGIONAL_EXAMS = { register, appendShortcuts, historyProfile };
})();
