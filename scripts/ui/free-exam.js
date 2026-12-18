/* scripts/ui/free-exam.js */

/**
 * @file Konfigurator für freie Übungstests.
 * @description Nutzt den gemeinsamen Dialog, Custom Controls und die profilbezogene Vorlagenverwaltung.
 * @author Benjamin Bennewitz [B²]
 */
(() => {
  'use strict';
  const learning = document.body.classList.contains("learning-page");
  const trainer = window.LHUNDG_TRAINER;
  const free = trainer.FreeExam;
  const { node } = trainer.dom;
  const button = trainer.dom.button.bind(trainer.dom);
  /** Zeigt einen Hinweis aus der Testkonfiguration im gemeinsamen Dialog. */
  const notify = error => window.LHUNDG_UI.toast(error.message, { type: 'warning' });

  /** Startet einen neuen Versuch über dieselbe Navigation wie regionale Tests. */
  async function launch(config) {
    await window.LHUNDG_LEARNERS_READY;
    await free.loadPool();
    const url = free.createUrl(config);
    if (new URLSearchParams(location.search).get('tv') === '1') url.searchParams.set('tv', '1');
    if (trainer.examNavigation) {
      const moved = await trainer.examNavigation.move(url, 'Test abbrechen und neu starten');
      if (!moved) {
        const base = free.configPrefix + url.searchParams.get('attempt');
        sessionStorage.removeItem(window.LHUNDG_LEARNERS?.key(base) || base);
      }
      return moved;
    }
    location.assign(url);
    return true;
  }

  /** Beendet die aktuelle Konfigurationsansicht. */
  function close(value) { document.querySelector('dialog.ui-modal[open]').close(value); }
  /** Verbindet eine Dialogaktion mit ihrer Beschriftung. */
  function action(text, handler, primary = false) { return button(text, primary ? 'primary' : 'secondary', handler); }

  /** Visuell eigene Checkboxen mit nativer Semantik und Tastaturbedienung. */
  function checkbox(text, checked, change, switchStyle = false) {
    const label = node('label', undefined, `free-check${switchStyle ? ' free-switch' : ''}`);
    const input = node('input');
    input.type = 'checkbox';
    input.checked = checked;
    if (switchStyle) input.setAttribute('role', 'switch');
    input.addEventListener('change', () => change(input.checked));
    label.append(input, node('span', text));
    return label;
  }

  /** Behält den zugänglichen Range-Input, ersetzt jedoch alle sichtbaren Standardteile. */
  function range(id, title, min, max, step, value, suffix, change) {
    const root = node('div', undefined, 'free-range');
    const header = node('div', undefined, 'free-range-heading');
    const label = node('label', title);
    const output = node('output');
    const input = node('input');
    Object.assign(input, { id, type: 'range', min, max, step, value });
    label.htmlFor = id;
    output.htmlFor = id;
    /** Zeigt den aktuellen Reglerwert mit Einheit an. */
    const update = () => { output.textContent = `${input.value}${suffix}`; };
    input.addEventListener('input', () => { update(); change(Number(input.value)); });
    header.append(label, output);
    root.append(header, input);
    update();
    return { root, input, update };
  }

  /** Ordnet die eingestellte Bestehensgrenze einer lesbaren Stufe zu. */
  function difficulty(percent) {
    if (percent < 65) return 'Einsteiger';
    if (percent < 75) return 'Leicht';
    if (percent === 75) return 'Standard';
    if (percent < 90) return 'Anspruchsvoll';
    return percent < 100 ? 'Experte' : 'Fehlerfrei';
  }

  /** Aktualisiert Vorschau, Grenzwerte und Startfreigabe direkt bei jeder Änderung. */
  function updateForm(config, controls) {
    const available = free.pool(config.topics).length;
    const max = Math.min(100, available);
    controls.count.input.max = Math.max(5, max);
    config.count = Math.max(5, Math.min(config.count, max));
    controls.count.input.value = config.count;
    controls.count.update();
    controls.count.input.disabled = max < 5;
    const valid = max >= 5 && !!free.validate(config);
    controls.start.disabled = !valid;
    controls.save.disabled = !valid;
    controls.summary.textContent = valid
      ? `${config.count} Fragen · ${config.percent} % (${difficulty(config.percent)}) · ${Math.ceil(config.count * config.percent / 100)} richtig nötig · ${config.minutes === null ? 'Kein Zeitlimit' : config.minutes + ' Min.'}`
      : 'Wähle Themen mit mindestens fünf verfügbaren Fragen.';
    controls.available.textContent = `${available} unterschiedliche Fragen verfügbar.`;
    controls.all.checked = config.topics.length === free.topics.length;
    controls.all.indeterminate = config.topics.length > 0 && config.topics.length < free.topics.length;
  }

  /** Verwendet bei leerer Eingabe den Standardnamen. */
  function appendName(topicsColumn, config, update) {
    const nameLabel = node('label', 'Testname');
    const name = node('input');
    Object.assign(name, { type: 'text', id: 'freeTestName', maxLength: 60, value: config.name, placeholder: 'Eigener Übungstest' });
    nameLabel.htmlFor = name.id;
    name.addEventListener('input', () => { config.name = name.value.trim() || 'Eigener Übungstest'; update(); });
    topicsColumn.append(nameLabel, name);
  }

  /** Synchronisiert Einzelauswahl und Sammelschalter. */
  function appendTopics(topicsColumn, config, controls, update) {
    const field = node('fieldset', undefined, 'free-topics');
    field.append(node('legend', 'Themengebiete'));
    const all = checkbox('Alle Themen auswählen', config.topics.length === free.topics.length,
      /** Gleicht alle Themen mit dem Sammelschalter ab. */
      checked => {
        config.topics = checked ? [...free.topics] : [];
        for (const [topic, input] of topicInputs) input.checked = config.topics.includes(topic);
        update();
      });
    controls.all = all.querySelector('input');
    const grid = node('div', undefined, 'free-topic-grid');
    const topicInputs = new Map();
    for (const topic of free.topics) {
      const label = checkbox(topic, config.topics.includes(topic),
        /** Erhält die Reihenfolge der Themen beim Einzelauswählen. */
        checked => {
          config.topics = free.topics.filter(t => t === topic ? checked : config.topics.includes(t));
          update();
        });
      topicInputs.set(topic, label.querySelector('input'));
      grid.append(label);
    }
    field.append(all, grid);
    controls.available = node('p', '', 'microcopy');
    field.append(controls.available);
    topicsColumn.append(field);
  }

  /** Koppelt Dauer und Bestehensgrenze an die Vorschau. */
  function appendLimits(settingsColumn, config, controls, update) {
    controls.count = range('freeQuestionCount', 'Fragenanzahl', 5, 100, 1, config.count, '', value => { config.count = value; update(); });
    const percent = range('freePassRate', 'Schwierigkeit / Bestehensgrenze', 50, 100, 5, config.percent, ' %', value => { config.percent = value; update(); });
    settingsColumn.append(controls.count.root, percent.root, node('p', 'Die Schwierigkeit bestimmt die Bestehensgrenze, nicht die Auswahl der Fragen.', 'microcopy'));
    const duration = range('freeDuration', 'Prüfungsdauer', 5, 150, 5, config.minutes ?? 45, ' Min.', value => { config.minutes = value; update(); });
    duration.root.hidden = config.minutes === null;
    settingsColumn.append(checkbox('Countdown aktivieren', config.minutes !== null,
      /** Verwendet ohne Countdown keine Zeitgrenze. */
      checked => {
        config.minutes = checked ? Number(duration.input.value) : null;
        duration.root.hidden = !checked;
        update();
      }, true), duration.root);
  }

  /** Erstellt das Formular; Einstellungen sind erst bei einer ausdrücklichen Aktion dauerhaft. */
  function buildForm(initial, templateId, choose) {
    const config = free.validate(initial) || free.defaults();
    const form = node('div', undefined, 'free-test-form');
    const fields = node('div', undefined, 'free-test-fields');
    const topicsColumn = node('div', undefined, 'free-test-column');
    const settingsColumn = node('div', undefined, 'free-test-column');
    fields.append(topicsColumn, settingsColumn);
    form.append(fields);
    const controls = {};
    /** Berechnet Verfügbarkeit und Startfreigabe nach Eingaben neu. */
    const update = () => updateForm(config, controls);
    appendName(topicsColumn, config, update);
    appendTopics(topicsColumn, config, controls, update);
    appendLimits(settingsColumn, config, controls, update);
    let saveOnStart = Boolean(templateId);
    form.append(checkbox('Als persönliche Testvorlage speichern', saveOnStart, checked => { saveOnStart = checked; }));
    controls.summary = node('p', '', 'free-test-summary');
    controls.summary.setAttribute('aria-live', 'polite');
    const actions = node('div', undefined, 'dialog-actions');
    controls.start = action('Test starten ↗', () => choose({ action: 'start', config, templateId: saveOnStart ? templateId : null, save: saveOnStart }), true);
    controls.save = action('Nur Vorlage speichern', () => choose({ action: 'save', config, templateId }));
    actions.append(controls.start, controls.save);
    form.append(controls.summary, actions);
    update();
    return form;
  }

  /** Hält Vorlagen in einer eigenen Ansicht innerhalb des vorhandenen Modals. */
  function buildTemplates(choose, edit) {
    const list = node('div', undefined, 'free-template-list');
    const rows = free.templates();
    if (!rows.length) list.append(node('p', 'Noch keine persönlichen Vorlagen gespeichert.', 'microcopy'));
    for (const { id, config } of rows) {
      const card = node('article', undefined, 'catalogue-progress-card');
      const actions = node('div', undefined, 'dialog-actions');
      const start = action('Starten ↗', () => choose({ action: 'start', config }), true);
      start.disabled = free.pool(config.topics).length < config.count;
      actions.append(start, action('Bearbeiten', () => edit(config, id)), action('Löschen', () => choose({ action: 'delete', id })));
      card.append(node('h3', config.name), node('p', `${config.count} Fragen · ${config.percent} % · ${config.minutes === null ? 'Kein Zeitlimit' : config.minutes + ' Min.'}`, 'microcopy'),
        node('p', config.topics.join(', '), 'microcopy'), actions);
      list.append(card);
    }
    return list;
  }

  /** Öffnet Konfiguration und Vorlagen ohne verschachtelte Modale. */
  async function openConfigurator(origin, showSaved = false, topic = null) {
    origin = origin.closest('#learning-tests') ? document.querySelector('[data-learning-tool="tests"]') : origin;
    await window.LHUNDG_LEARNERS_READY;
    await free.loadPool();
    const content = node('div', undefined, 'free-test-configurator');
    const tabs = node('div', undefined, 'free-test-tabs');
    const panel = node('div');
    let decision;
    /** Übergibt die Auswahl an den aufrufenden Dialog. */
    const choose = value => { decision = value; close('apply'); };
    const initial = free.topics.includes(topic) ? { ...free.defaults(), topics: [topic], name: `Übungstest ${topic}` } :
      topic === null ? free.last() : free.defaults();
    /** Lädt die gewählte Vorlage in den Konfigurator. */
    const edit = (config = initial, id = undefined) => {
      newTab.setAttribute('aria-pressed', 'true');
      savedTab.setAttribute('aria-pressed', 'false');
      panel.replaceChildren(buildForm(config, id, choose));
    };
    /** Wechselt von der Neuanlage zur Liste persönlicher Vorlagen. */
    const show = () => {
      newTab.setAttribute('aria-pressed', 'false');
      savedTab.setAttribute('aria-pressed', 'true');
      panel.replaceChildren(buildTemplates(choose, edit));
    };
    const newTab = action('Neuer Test', () => edit());
    const savedTab = action(`Vorlagen (${free.templates().length})`, show);
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', 'Testkonfiguration');
    tabs.append(newTab, savedTab);
    content.append(tabs, panel);
    if (showSaved) show(); else edit();
    const result = await window.LHUNDG_UI.modal({ title: learning ? 'Eigener Test' : 'Eigenen Übungstest erstellen',
      message: learning ? 'Wähle deine Themen und lege die Testbedingungen fest.' : 'Deine Themen. Deine Schwierigkeit. Deine Zeit.', content, closeButton: true,
      returnFocus: origin, actions: [] });
    if (result !== 'apply' || !decision) return;
    if (decision.action === 'delete') {
      if (await window.LHUNDG_UI.confirm({ title: 'Vorlage löschen?', message: 'Nur die Vorlage wird gelöscht. Testergebnisse bleiben erhalten.', danger: true, confirmLabel: 'Löschen' })) free.deleteTemplate(decision.id);
      return openConfigurator(origin, true);
    }
    const config = free.validate(decision.config);
    if (!config) return;
    free.remember(config);
    if (decision.save || decision.action === 'save') free.saveTemplate(config, decision.templateId ?? undefined);
    if (decision.action === 'save') {
      window.LHUNDG_UI.toast('Testvorlage gespeichert.', { type: 'success' });
      return openConfigurator(origin, true);
    }
    await launch(config);
  }

  /** Zeigt die Regeln der Zufallsauswahl vor dem Start. */
  function randomOverview(config) {
    const overview = node('dl', undefined, 'random-overview');
    for (const [label, value] of [
      ['Fragen', config.count],
      ['Minuten', config.minutes.toLocaleString('de-DE')],
      ['Richtig nötig', Math.ceil(config.count * .75)]
    ]) {
      const item = node('div');
      item.append(node('dt', label), node('dd', String(value)));
      overview.append(item);
    }
    return overview;
  }

  /** Bereitet eine neue Zufallsauswahl für den Teststart vor. */
  async function random(origin) {
    origin = origin.closest('#learning-tests') ? document.querySelector('[data-learning-tool="tests"]') : origin;
    await window.LHUNDG_LEARNERS_READY;
    await free.loadPool();
    const config = free.randomSettings();
    const result = await window.LHUNDG_UI.modal({ title: 'Dein Zufallstest',
      content: learning ? randomOverview(config) : undefined, closeButton: learning,
      message: learning ? 'Du bekommst Fragen aus allen Themen. Mit 75 % richtigen Antworten bestehst du.' : `${config.count} Fragen · ${config.minutes.toLocaleString('de-DE')} Minuten · 75 % zum Bestehen (${Math.ceil(config.count * .75)} richtig).`,
      note: learning ? 'Dieser Übungstest ist keine amtliche Prüfung.' : 'Freier Übungstest mit allen Themengebieten, keine amtliche Prüfung.', returnFocus: origin,
      actions: [{ label: 'Abbrechen', value: 'cancel' }, { label: 'Test starten ↗', value: 'start', primary: true }] });
    if (result === 'start') await launch(config);
  }

  document.querySelectorAll('[data-free-random]').forEach(control => control.addEventListener('click', () => random(control).catch(notify)));
  document.querySelectorAll('[data-free-custom]').forEach(control => control.addEventListener('click', () => openConfigurator(control).catch(notify)));
  /** Öffnet den Konfigurator aus dem Lernbereich. */
  trainer.openFreeExamConfigurator = (origin, topic) => openConfigurator(origin, false, topic).catch(notify);
  /** Übergibt die bestätigten Einstellungen an den Teststart. */
  trainer.launchFreeExam = config => launch(config).catch(notify);
})();
