/* Lokale Hilfetouren und Rückmeldungen. Keine Übertragung von Profildaten. */
(() => {
  'use strict';
  const pending = 'lhundg-companion-welcome';
  let welcome;
  window.addEventListener('lhundg:new-companion',
    /** Merkt sich die Begrüßung auch über den folgenden Seitenwechsel. */
    e => {
      welcome = e.detail;
      try { sessionStorage.setItem(pending, welcome); } catch { /* privates Fenster */ }
    });
  /** Sucht das Tourziel auf der aktuellen Seite. */
  const find = selector => document.querySelector(selector);
  /** Erzeugt ein Textelement im angegebenen Elternknoten ohne HTML-Auswertung. */
  function node(parent, tag, text = '', cls = '') {
    const el = document.createElement(tag);
    if (tag === 'button') el.type = 'button';
    if (cls) el.className = cls;
    el.textContent = text;
    parent.append(el);
    return el;
  }

  // Jede Station referenziert das tatsächliche Bedienelement der aktuellen Seite.
  /** Wählt die zur aktuellen Seite passenden Ziele und Hilfetexte aus. */
  function stations() {
    if (find('#questionStage')) {
      const exam = !find('#abortExam').hidden;
      return [
        ['.session-progress', 'Deine Übersicht', 'Hier siehst du, wie viele Fragen du beantwortet hast. Der Fortschritt zeigt nicht, wie viele davon richtig waren.'],
        ['[aria-controls="learningActions"]', 'Lernprofil', 'Hier findest du deine Merkliste, Fehler und die Fragenübersicht. Über „Testreihe starten“ öffnest du die Testauswahl.'],
        ['[aria-controls="learningFilters"]', 'Suche & Filter', 'Suche nach einem Begriff oder grenze die Fragen nach Thema und Bearbeitungsstand ein.'],
        ['#tvToggle', 'TV-Modus', 'Größere Schrift und ein gut sichtbarer Fokus helfen am Fernseher. Wähle mit ↑ und ↓, bestätige mit OK und blättere in der Frage mit ← und →.'],
        ['#quietToggle', 'Ruhemodus', 'Blende die Werkzeuge aus, um dich auf die Frage zu konzentrieren. Mit „Zurück zur Ansicht“ kehrst du zurück.'],
        ['.question-prompt', 'Die Frage', exam ? 'Im Test erhältst du keine Lösungstipps. Prüfe vor dem Abschluss, ob du alle Fragen beantwortet hast.' : 'Lies besonders genau, wenn nach einer falschen Aussage gefragt wird. Bei Mehrfachauswahl müssen alle passenden Antworten markiert sein.'],
        ['.question-card .bookmark', 'Für später merken', 'Mit dem Stern speicherst du diese Frage in deiner Merkliste. Du findest sie im Lernprofil.'],
        ['.workspace-footer', 'Die untere Leiste', exam ? 'Hier wechselst du zwischen den Fragen und kannst den Test abschließen oder abbrechen.' : 'Blättere zwischen den Fragen, schalte Sofort-Feedback ein oder aus und sieh dir dein Zwischenergebnis oder die Auswertung an.']
      ];
    }
    if (find('#kataloge')) return [
      ['.catalogue-heading', 'Katalog wählen', 'Öffne einen regionalen Katalog oder übe mit allen Fragen. Dein Fortschritt wird für jeden Katalog einzeln gespeichert.'],
      ['#testLauncherTitle', 'Prüfung vorbereiten', 'Wähle einen Zufallstest, stelle deinen eigenen Test zusammen oder nutze eine vorgefertigte Testreihe.'],
      ['.learner-bar', 'Dein Profil', 'Hier wechselst du zwischen lokalen Profilen. Jede Person hat ihren eigenen Lernstand und Companion.']
    ];
    if (find('.atlas-gallery')) return [
      ['.atlas-profile-heading', 'Rasseporträt', 'Hier lernst du die Rasse kennen. Der Steckbrief ergänzt Angaben zu Herkunft, Größe und Haltung.'],
      ['.atlas-gallery-tools', 'Genau hinsehen', 'Wechsle die Perspektive oder blende die Markierungen ein. Tippe auf einen Punkt, um die Erklärung zu lesen.'],
      ['#atlasProfileTabs', 'Mehr zur Rasse', 'Öffne „Größe“ für den Größenvergleich. Unter „Gesundheit“ und „Recht in NRW“ findest du weitere Hinweise.']
    ];
    const pages = [
      ['.atlas-directory-top', 'Hundeatlas', 'Suche nach einer Rasse oder einem anderen Namen für sie. Öffne ein Porträt für die Bildansichten und den Größenvergleich.'],
      ['#foundationsTabs', 'Grundlagen', 'Vom Einzug bis zur Gesundheit. Wähle ein Kapitel für Alltagstipps und Beispiele.'],
      ['.masthead-quicklinks', 'Gut zu wissen', 'Hier erfährst du, wie die Tests bewertet werden und wie du deinen Lernstand mitnimmst. Wähle einen der vier Einstiege.'],
      ['.magazine--law .read-start', 'Haltung & Recht', 'Hier findest du die Hundekategorien in NRW, die Nachweise und die Schritte zur Haltungserlaubnis. Die Übersicht führt dich zum Vergleich.'],
      ['.source-jumps', 'Quellen', 'Hier kannst du Fragenkataloge, Rechtsgrundlagen und Auskünfte der Prüfstellen nachlesen. Wähle einen Bereich.'],
      ['.doc-index strong', find('main h1')?.textContent, 'Das Inhaltsverzeichnis führt dich direkt zum gewünschten Abschnitt.']
    ];
    return pages.filter(([selector]) => find(selector));
  }

  /**
   * Isoliert bisherige Versuche und Erfolgsserien für genau ein Lernprofil.
   * @returns {Function} Auswertung mit eigener Versuchshistorie für das gewählte Profil.
   */
  function feedback() {
    const success = ['Genau richtig!', 'Stark gelöst!', 'Das sitzt!', 'Gut aufgepasst!', 'Volltreffer!', 'Klasse gemacht!'];
    const retry = ['Bleib dran.', 'Du kannst es noch einmal versuchen.', 'Ein Schritt nach dem anderen.', 'Lass dir ruhig Zeit.'];
    const improved = ['Jetzt passt es!', 'Gut nachgebessert!', 'Geschafft, jetzt stimmt alles!'];
    const hints = {
      Verhalten: 'Welche Signale zeigt der Hund in dieser Situation?',
      Erziehung: 'Überlege, welches Verhalten der Hund dabei lernt.',
      'Haltung und Pflege': 'Achte darauf, was der Hund in dieser Situation braucht.',
      Gesundheit: 'Lies die Lösung noch einmal und merke dir das entscheidende Detail.',
      Recht: 'Schau noch einmal, auf welche Hunde und welche Situation sich die Regel bezieht.',
      Schaubilder: 'Vergleiche das Bild mit der Beschreibung.'
    };
    const previous = new Map();  // Letzte Formulierung je Textvorrat.
    const attempts = new Map();  // Letzte Auswahl je Frage.
    let streak = 0;              // Serie seit dem letzten Fehler.
    let solved = 0;              // Unterschiedliche erfolgreich gelöste Fragen.
    /** Zählt jede gelöste Frage einmal und unterscheidet Korrekturen von Serien. */
    function praiseAnswer(q, before, solvedBefore, matched, topic) {
      if (!solvedBefore) { streak++; solved++; }
      const praise = pick(before && !before.right ? improved : success);
      if (!solvedBefore && solved % 10 === 0) return praise + ' Schon ' + solved + ' verschiedene Fragen in dieser Runde gelöst.';
      if (!solvedBefore && streak >= 3) return praise + ' ' + streak + ' Fragen in Folge richtig.';
      if (q.type === 'mapping') return praise + ' Alle Zuordnungen stimmen.';
      if (matched === 2) return praise + ' Beide richtigen Antworten erkannt.';
      if (matched > 1) return praise + ' Alle ' + matched + ' richtigen Antworten erkannt.';
      return hints[topic] ? praise + ' Ein Treffer im Thema „' + topic + '“.' : praise;
    }

    /** Unterscheidet fehlende und überzählige Antworten sowie wiederholte Fehler. */
    function encourage(q, before, matched, missing, extra, topic) {
      streak = 0;
      const support = pick(retry);
      if (before && !before.right && hints[topic]) return support + ' ' + hints[topic];
      if (q.type === 'mapping') return matched + ' von ' + q.correct.length + ' Zuordnungen stimmen. ' + support;
      if (!extra && missing) return (missing === 1 ? 'Eine richtige Antwort fehlt noch.' : missing + ' richtige Antworten fehlen noch.') + ' ' + support;
      if (!missing && extra) return (extra === 1 ? 'Eine Auswahl ist zu viel.' : extra + ' Antworten sind zu viel.') + ' ' + support;
      if (/\b(nicht|kein(e|en|er|es)?|falsch|unzutreffend)\b/i.test(q.prompt)) return 'Achte besonders auf die Verneinung in der Frage. ' + support;
      if (q.requiresVisual) return 'Sieh dir das Bild noch einmal genau an. ' + support;
      if (matched) return matched + ' von ' + q.correct.length + ' richtigen Antworten gefunden. ' + support;
      return support + ' ' + (hints[topic] || 'Lies die Lösung und probiere es danach noch einmal.');
    }

    /** Vermeidet eine unmittelbare Wiederholung aus demselben Textvorrat. */
    function pick(pool) {
      const last = previous.get(pool);
      const choices = pool.filter(line => line !== last);
      const text = choices[Math.floor(Math.random() * choices.length)];
      previous.set(pool, text);
      return text;
    }
    return evaluateAttempt;

    /**
     * Bewertet nur geänderte Antworten, damit Mehrfachklicks keine Serie erzeugen.
     * @param {SachkundeQuestion} q Aktuelle Aufgabe mit stabilem Schlüssel.
     * @param {Set<string>} selected Gewählte Antwortkennungen.
     * @returns {string|undefined} Rückmeldung oder keine erneute Ansage.
     */
    function evaluateAttempt(q, selected) {
      const key = q.uid || q.id;
      const before = attempts.get(key);
      const right = window.LHUNDG_CORE.exact(selected, q.correct);
      const signature = JSON.stringify([...selected].sort());
      if (before?.signature === signature) return;
      const solvedBefore = !!before?.solved;
      attempts.set(key, { signature, right, solved: solvedBefore || right });
      const matched = q.correct.filter(token => selected.has(token)).length;
      const missing = q.correct.length - matched;
      const extra = selected.size - matched;
      const topic = window.LHUNDG_CORE.learningTopics?.(q)?.[0];
      if (right) {
        return praiseAnswer(q, before, solvedBefore, matched, topic);
      }
      return encourage(q, before, matched, missing, extra, topic);
    }
  }

  /** Zeichnet das Symbol unabhängig von externen Icon-Dateien. */
  function appendMuteIcon(mute) {
    const ns = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(ns, 'svg');
    for (const [attr, value] of Object.entries({
      viewBox: '0 0 24 24', width: 23, height: 23, fill: 'none',
      stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true'
    })) {
      icon.setAttribute(attr, value);
    }
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M2 9h5l5-5v16l-5-5H2z M16 9l6 6m0-6-6 6');
    icon.append(path);
    mute.append(icon);
  }

  /** Baut den Dialog einmal auf und gibt die veränderlichen Teile zurück. */
  function createTour() {
    const dialog = node(document.body, 'dialog');
    dialog.id = 'dog-tour';
    dialog.setAttribute('aria-labelledby', 'tour-heading');
    const spot = node(dialog, 'div', '', 'tour-spot');
    const card = node(dialog, 'div', '', 'tour-card');
    const badge = node(card, 'div', '', 'tour-badge');
    const photo = node(badge, 'span', '', 'dog-face');
    const name = node(badge, 'strong');
    const exit = node(badge, 'button', '×');
    exit.setAttribute('aria-label', 'Tour schließen');
    const copy = node(card, 'div');
    copy.setAttribute('aria-live', 'polite');
    const title = node(copy, 'h2');
    title.id = 'tour-heading';
    const text = node(copy, 'p');
    const links = node(card, 'div', '', 'tour-links');
    const actions = node(card, 'div', '', 'tour-actions');
    const back = node(actions, 'button', 'Zurück');
    const next = node(actions, 'button');
    return { dialog, spot, card, photo, name, exit, title, text, links, back, next };
  }

  /** Verbindet die lokale Profilwahl mit Rundgang und Lernrückmeldungen. */
  function bindCompanion() {
    const people = window.LHUNDG_LEARNERS;
    if (!people) return;
    const root = node(document.body, 'aside', '', 'companion');
    const mute = node(root, 'button', '', 'companion-mute');
    mute.hidden = !find('#questionStage');
    appendMuteIcon(mute);
    const toggle = node(root, 'button', '', 'companion-toggle');
    const face = node(toggle, 'span', '', 'dog-face');
    const message = node(root, 'div', '', 'companion-message');
    message.setAttribute('role', 'status');
    message.hidden = true;
    const { dialog, spot, card, photo, name, exit, title, text, links, back, next } = createTour();
    let steps;                  // Sichtbare Tourziele beim Öffnen.
    let index;                  // Aktueller Schritt innerhalb dieser Auswahl.
    let target;                 // Element für Ausschnitt und Positionierung.
    let dog;                    // Anzeigename des gewählten Begleiters.
    let profile;                // Kennung für den Wechsel der Lernstatistik.
    let timer;                  // Ausstehendes Ausblenden der Rückmeldung.
    let muted = false;          // Betrifft nur Reaktionen auf Antworten.
    let response = feedback();  // Eigene Versuche und Serien je Profil.

    /** Beendet die Anzeige und holt die Meldung aus dem Fragenbereich zurück. */
    function clear() {
      clearTimeout(timer);
      message.hidden = true;
      if (message.parentNode !== root) root.append(message);
    }
    /** Hält Beschriftung und gedrückten Zustand der Stummschaltung konsistent. */
    function syncMute() {
      mute.setAttribute('aria-pressed', String(muted));
      mute.title = muted ? 'Reaktionen einschalten' : 'Reaktionen stummschalten';
      mute.setAttribute('aria-label', mute.title);
    }
    /** Speichert die Stummschaltung unabhängig vom Rundgang. */
    mute.onclick = () => {
      muted = !muted;
      clear();
      syncMute();
      try { localStorage.setItem(people.key('lhundg-companion-muted'), String(muted)); } catch { /* Sitzungsstatus */ }
    };
    /** Platziert eine zeitlich begrenzte Rückmeldung beim aktuellen Lernschritt. */
    function say(line, anchor) {
      if (!line || muted || dialog.open || document.body.classList.contains('quiet-study')) return;
      clear();
      if (anchor && matchMedia('(max-width:760px)').matches) {
        anchor.after(message);
        message.textContent = dog + ' · ' + line;
        message.hidden = false;
        return;
      }
      message.textContent = line;
      message.hidden = false;
      timer = setTimeout(clear, 4900);
    }
    window.LHUNDG_COMPANION = {
      /** Wählt die Abschlussmeldung nach der Zahl richtig gelöster Fragen. */
      summary({ correct, total }) {
        if (!total) return;
        const suffix = correct === total ? 'Alles richtig, Glückwunsch!' :
          correct === 0 ? 'Fang mit einer Frage an und lies die Erklärung dazu.' :
            'Übe die offenen und falschen Fragen in deinem Tempo weiter.';
        say(correct + ' von ' + total + ' richtig. ' + suffix, find('#result h3'));
      },
      /** Wertet Antworten nur bei aktivierten Rückmeldungen aus. */
      react(q, selected) {
        if (!muted) say(response(q, selected), find('.question-card .question-actions'));
      }
    };
    document.addEventListener('click', e => {
      if (e.target.closest('#next,#previous,.nav-q,#quietToggle,#tvToggle')) clear();
    }, true);
    document.addEventListener('change', e => { if (e.target.closest('.answer-option')) clear(); });
    /** Verbraucht den einmaligen Willkommenshinweis des aktiven Profils. */
    function welcomeProfile() {
      if (profile === welcome && profile) {
        welcome = null;
        try { sessionStorage.removeItem(pending); } catch { /* optional */ }
        if (!muted) {
          message.textContent = 'Hallo, ich bin ' + dog + '! Tippe auf mein Bild für eine kurze Tour.';
          message.hidden = false;
          timer = setTimeout(clear, 8000);
        }
      }
    }

    /** Wechselt Begleiter und Stummschaltung mit dem aktiven Profil. */
    function update() {
      const person = people.current();
      if (profile !== person.id) { response = feedback(); clear(); }
      profile = person.id;
      dog = people.dogs[person.dog] || 'Fülli';
      face.dataset.currentDog = photo.dataset.currentDog = person.dog || 'fuelli';
      root.setAttribute('aria-label', dog + ' · Companion');
      toggle.setAttribute('aria-label', 'Tour mit ' + dog);
      toggle.setAttribute('aria-haspopup', 'dialog');
      try {
        muted = localStorage.getItem(people.key('lhundg-companion-muted')) === 'true';
        welcome = sessionStorage.getItem(pending) || welcome;
      } catch { /* Speicher optional */ }
      syncMute();
      if (muted) clear();
      welcomeProfile();
    }

    // Das Dialogfenster hält den Fokus. Der Schatten lässt das echte Ziel frei.
    /** Richtet Ausschnitt und Hinweiskarte am aktuellen Tourziel aus. */
    function position() {
      if (!dialog.open || !target) return;
      const r = target.getBoundingClientRect();
      const w = dialog.clientWidth, h = dialog.clientHeight;
      const x = Math.max(5, r.left - 5), y = Math.max(5, r.top - 5);
      const width = Math.min(w - 5, r.right + 5) - x;
      const height = Math.min(h - 5, r.bottom + 5) - y;
      Object.assign(spot.style, { left: x + 'px', top: y + 'px', width: width + 'px', height: height + 'px' });
      const below = h - y - height, above = y;
      const room = Math.max(above, below);
      card.style.maxHeight = Math.max(115, room - 26) + 'px';
      const top = below >= above ? y + height + 12 : y - card.offsetHeight - 12;
      card.style.top = Math.max(8, Math.min(top, h - card.offsetHeight - 8)) + 'px';
      card.style.left = Math.max(12, Math.min(x + width / 2 - card.offsetWidth / 2, w - card.offsetWidth - 12)) + 'px';
    }
    /**
     * Aktualisiert Ziel, Beschreibung und Navigation für einen Tourabschnitt.
     * @param {number} i Position in der Liste der sichtbaren Tourziele.
     */
    function show(i) {
      index = i;
      const [selector, label, tip] = steps[i];
      target = find(selector);
      title.textContent = label;
      text.textContent = tip;
      name.textContent = dog + (steps.length > 1 ? ' · ' + (i + 1) + ' von ' + steps.length : '');
      links.replaceChildren();
      if (steps.length === 1) {
        const choices = document.querySelectorAll('.doc-index a,.source-jumps a,.masthead-quicklinks a,#foundationsTabs a,.editorial-layout>.chapter-navigation a');
        for (const link of [...choices].slice(0, 2)) {
          const jump = node(links, 'button', link.textContent.replace('↘', '').trim() + ' ↗');
          /** Folgt dem gewählten Link nach dem Schließen des Dialogs. */
          jump.onclick = () => { dialog.close(); link.click(); };
        }
      }
      back.hidden = i === 0;
      next.textContent = i === steps.length - 1 ? 'Fertig' : 'Weiter →';
      if (!dialog.open) dialog.showModal();
      const tall = target.offsetHeight > innerHeight / 4;
      target.scrollIntoView({ block: tall ? 'start' : 'center', inline: 'nearest', behavior: 'instant' });
      card.scrollTop = 0;
      position();
      next.focus({ preventScroll: true });
    }
    /** Ermittelt die aktuell sichtbaren Tourziele beim Öffnen neu. */
    toggle.onclick = () => {
      clear();
      steps = stations().filter(([selector]) => find(selector)?.getClientRects().length);
      if (!steps.length) steps = [['main', 'Willkommen', 'Hier kannst du deinen Lernstand ansehen und weiterüben.']];
      show(0);
    };
    /** Beendet die Tour am letzten Schritt. */
    next.onclick = () => index === steps.length - 1 ? dialog.close() : show(index + 1);
    /** Kehrt zum vorigen Tourziel zurück. */
    back.onclick = () => show(index - 1);
    /** Schließt die Tour unabhängig vom Fortschritt. */
    exit.onclick = () => dialog.close();
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown',
      /** Begrenzt die Pfeiltastennavigation auf die vorhandenen Tourziele. */
      e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          if (e.key === 'ArrowRight') next.click();
          else if (index) back.click();
        }
      });
    dialog.addEventListener('close', () => { target = null; });
    window.addEventListener('resize', position);
    document.addEventListener('keydown', e => {
      if (!dialog.open && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) clear();
    });
    document.addEventListener('scroll', position, { capture: true, passive: true });
    const footer = find('.workspace-footer');
    if (footer) {
      /** Hält den Begleiter oberhalb der unteren Lernleiste. */
      const place = () => {
        const rect = footer.getBoundingClientRect();
        root.style.setProperty('--dock', Math.min(rect.height, Math.max(0, innerHeight - rect.top)) + 'px');
      };
      const sizes = new ResizeObserver(place);
      for (const el of [footer, find('#questionStage'), find('.study-tools')]) sizes.observe(el);
      window.addEventListener('resize', place);
      window.addEventListener('scroll', place, { passive: true });
      place();
    }
    window.addEventListener('lhundg:profile-change', update);
    window.addEventListener('pageshow', update);
    window.addEventListener('storage', update);
    update();
  }
  document.addEventListener('DOMContentLoaded', bindCompanion);
})();
