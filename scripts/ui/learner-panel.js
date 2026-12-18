/* scripts/ui/learner-panel.js */

/**
 * @file Profilwahl vor dem Lernen und auf der Startseite.
 * @description Nutzt den gemeinsamen Dialog für Auswahl, Neuanlage und Bearbeitung lokaler Personenprofile.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';

(ui => {
  /**
   * Verknüpft die Porträts über ihre Kennungen mit der späteren Profilauswahl.
   * @param {object} people Profilverwaltung mit der Liste verfügbarer Hunde.
   * @returns {{picker: HTMLFieldSetElement, radios: Map}} Feld und Zugriff über die Hundekennung.
   */
  function dogPicker(people) {
    const picker = ui.node('fieldset', '', 'dog-picker');
    picker.append(ui.node('legend', 'Dein Companion'));
    const radios = new Map();
    for (const [id, caption] of Object.entries(people.dogs)) {
      const label = ui.node('label');
      const radio = ui.node('input');
      Object.assign(radio, { type: 'radio', name: 'profileDog', value: id, checked: id === 'fuelli' });
      const face = ui.node('span', '', 'dog-face');
      face.dataset.currentDog = id;
      face.setAttribute('aria-hidden', 'true');
      label.append(radio, face, ui.node('span', caption, 'dog-name'));
      picker.append(label);
      radios.set(id, radio);
    }
    return { picker, radios };
  }

  /** @param {object} modal Gemeinsame Modalsteuerung mit Release-Warteschlange. */
  ui.bindLearners = function bindLearners(modal) {
    const people = window.LHUNDG_LEARNERS;
    if (!people) return;
    const learning = document.body.classList.contains('learning-page');
    let opening = false;

    /** @returns {void} Aktualisiert die sichtbare Person und die passende Orientierung. */
    function refresh() {
      const person = people.current();
      for (const face of document.querySelectorAll('[data-current-dog]')) face.dataset.currentDog = person.dog || 'fuelli';
      for (const caption of document.querySelectorAll('[data-dog-name]')) caption.textContent = people.dogs[person.dog] || people.dogs.fuelli;
      for (const label of document.querySelectorAll('[data-learner-name]')) label.textContent = person.name;
      for (const label of document.querySelectorAll('[data-learner-goal]')) label.textContent = people.goals[person.goal];
    }

    /** @param {string} id Ausgewählte Person. @returns {Promise<boolean>} Ob gewechselt werden darf. */
    async function activate(id, prepared = false) {
      const previous = people.current().id;
      const changed = id !== previous;
      const initial = !people.chosen();
      const exam = learning && !initial && (changed || prepared) && window.LHUNDG_TRAINER?.examNavigation;
      if (exam?.active) {
        if (!(await exam.approve('Test abbrechen und Profil wechseln'))) return false;
      } else if (learning && changed && people.chosen() && !prepared) {
        const accepted = await window.LHUNDG_UI.confirm({ title: 'Personenprofil wechseln?',
          message: 'Der aktuelle Stand bleibt bei diesem Profil gespeichert. Ein laufender Test wird verlassen und bleibt in dieser Browsersitzung bei der bisherigen Person erhalten.',
          confirmLabel: 'Profil wechseln' });
        if (!accepted) return false;
      }
      if (!prepared) window.dispatchEvent(new Event('lhundg:before-profile-change'));
      const persisted = people.select(id);
      if (!persisted) window.LHUNDG_UI.toast('Die Profilwahl konnte nicht dauerhaft gespeichert werden.', { type: 'warning' });
      if (!persisted && learning && changed) {
        people.select(previous);
        return false;
      }
      if (learning && (changed || prepared) && !initial) {
        const discardedExam = exam?.discard();
        const target = new URL(location.href);
        /* Eine fremde Person erhält keine laufende Prüfungsfolge oder Importaktion als Einstieg. */
        if (changed) {
          target.searchParams.delete('ids');
          target.searchParams.delete('attempt');
        }
        target.searchParams.delete('action');
        target.hash = 'trainer';
        const mode = target.searchParams.get('mode');
        if (changed && Number.isInteger(window.LHUNDG_TRAINER?.profiles?.[mode]?.examCount)) target.searchParams.delete('mode');
        if (discardedExam) location.replace(target.href);
        else location.assign(target.href);
      } else {
        refresh();
        window.dispatchEvent(new Event('lhundg:profile-change'));
      }
      return true;
    }

    /** @param {string} id Person. @param {HTMLElement} origin Fokusziel. @returns {Promise<void>} Zwei Prüfungen und Löschung. */
    async function deletePerson(id, origin) {
      const person = people.list().find(item => item.id === id);
      if (!person) return;
      const first = await window.LHUNDG_UI.confirm({ title: `Profil „${person.name}“ löschen?`,
        message: 'Damit werden die Antworten, gemerkten Fragen, Bewertungen und Lernstände dieser Person in allen Katalogen entfernt. Sichere den Lernstand vorher, wenn du ihn behalten möchtest.',
        confirmLabel: 'Weiter zum Löschen', danger: true });
      if (!first) return;
      const second = await window.LHUNDG_UI.confirm({ title: 'Endgültig löschen?',
        message: `Letzte Bestätigung: Das Profil „${person.name}“ samt seinen lokalen Lern- und Testständen wird gelöscht. Andere Profile bleiben erhalten. Ohne Sicherung lässt sich dies nicht rückgängig machen.`,
        confirmLabel: 'Ja, Profil endgültig löschen', danger: true });
      if (!second) return;
      const active = people.current().id === id;
      try {
        people.remove(id);
        window.LHUNDG_UI.toast(`Profil „${person.name}“ gelöscht.`, { type: 'success' });
        if (learning && active) {
          location.assign(new URL('lernen.html#trainer', location.href).href);
        } else {
          refresh();
          window.dispatchEvent(new Event('lhundg:profile-change'));
          origin?.focus({ preventScroll: true });
        }
      } catch (failure) {
        window.LHUNDG_UI.toast(failure.message, { type: 'warning', duration: 0 });
      }
    }

    /** @param {HTMLElement} origin Auslöser für die Fokus-Rückgabe. @returns {Promise<void>} Dialogende. */
    async function open(origin) {
      if (opening) return;
      opening = true;
      const content = ui.node('div', '', 'learner-panel');
      const list = ui.node('div', '', 'learner-options');
      const form = ui.node('form', '', 'learner-form');
      const title = ui.node('h3', 'Neues Profil anlegen');
      const nameLabel = ui.node('label', 'Name oder Spitzname');
      const name = ui.node('input');
      Object.assign(name, { id: 'learnerName', name: 'learnerName', maxLength: 32, required: true, autocomplete: 'off' });
      nameLabel.htmlFor = name.id;
      const goalLabel = ui.node('label', 'Worauf bereitest du dich vor?');
      const goal = ui.node('select');
      goal.id = 'learnerGoal';
      goalLabel.htmlFor = goal.id;
      for (const [value, label] of Object.entries(people.goals)) {
        const option = ui.node('option', label);
        option.value = value;
        goal.append(option);
      }
      const hint = ui.node('p', people.list().length ? 'Das Lernziel gibt Orientierung. Alle Kataloge bleiben frei wählbar.' :
        'Dein bisheriger Lernstand wird beim ersten Profil übernommen. Alle Kataloge bleiben frei wählbar.', 'microcopy');
      const inherit = ui.node('input');
      inherit.type = 'checkbox';
      const inheritLabel = ui.node('label', '', 'learner-inherit');
      inheritLabel.append(inherit, document.createTextNode('Bisherigen unbenannten Lernstand übernehmen'));
      inheritLabel.hidden = !people.list().length || !people.legacyAvailable();
      const error = ui.node('p', '', 'learner-error');
      error.setAttribute('role', 'alert');
      const submit = ui.node('button', 'Profil anlegen und verwenden', 'primary');
      submit.type = 'submit';
      const { picker, radios } = dogPicker(people);
      form.append(title, nameLabel, name, picker, goalLabel, goal, inheritLabel, hint, error, submit);
      content.append(list, form);
      const goalControl = ui.CustomSelect ? new ui.CustomSelect(goal) : null;
      if (goalControl) {
        goalLabel.htmlFor = goalControl.trigger.id;
        goalControl.caption = goalLabel.textContent;
        goalControl.menu.setAttribute('aria-label', goalLabel.textContent);
        goalControl.refresh();
      }
      let editing;

      /** Übernimmt die Profildaten und sperrt die Lernstandübernahme beim Bearbeiten. */
      function editPerson(person) {
        editing = person.id;
        inherit.checked = false;
        inheritLabel.hidden = true;
        name.value = person.name;
        radios.get(person.dog || 'fuelli').checked = true;
        goal.value = person.goal;
        goalControl?.refresh();
        title.textContent = 'Profil bearbeiten';
        submit.textContent = 'Speichern und auswählen';
        error.textContent = '';
        name.focus();
      }

      /** Markiert das aktive Profil und zeigt dessen Lernziel. */
      function profileButton(person) {
        const choose = ui.node('button', '', 'secondary');
        choose.type = 'button';
        choose.dataset.personId = person.id;
        choose.setAttribute('aria-pressed', String(person.id === people.current().id));
        const detail = ui.node('span', people.goals[person.goal], 'microcopy');
        const picture = ui.node('span', '', 'dog-face');
        picture.dataset.currentDog = person.dog;
        picture.setAttribute('aria-hidden', 'true');
        choose.append(picture, document.createTextNode(person.name));
        choose.append(detail);
        return choose;
      }

      /** Ergänzt die Profilzeile um getrennte Aktionen zum Bearbeiten und Löschen. */
      function appendPerson(person) {
        const row = ui.node('div', '', 'learner-option');
        const choose = profileButton(person);

        const edit = ui.node('button', 'Bearbeiten', 'secondary');
        edit.type = 'button';
        edit.setAttribute('aria-label', `${person.name} bearbeiten`);
        edit.addEventListener('click', () => editPerson(person));
        const remove = ui.node('button', 'Löschen', 'danger-button');
        remove.type = 'button';
        remove.setAttribute('aria-label', `${person.name} löschen`);
        remove.addEventListener('click', () => modal.dialog.close(`delete:${person.id}`));
        row.append(choose, edit, remove);
        list.append(row);
      }

      /** @returns {void} Zeigt alle Personen; Profilnamen werden ausschließlich als Text gesetzt. */
      function render() {
        list.replaceChildren();
        for (const person of people.list()) {
          appendPerson(person);
        }
      }
      render();
      /* Die Wahl schließt zunächst diesen Dialog; Bestätigungen nutzen danach dieselbe Warteschlange. */
      list.addEventListener('click',
        /** Ermittelt die Profilkennung auch beim Klick auf das Porträt. */
        event => {
          const button = event.target.closest('[data-person-id]');
          if (button) modal.dialog.close(button.dataset.personId);
        });
      form.addEventListener('submit',
        /** Validiert die Eingaben vor dem lokalen Speichern. */
        event => {
          event.preventDefault();
          try {
            window.dispatchEvent(new Event('lhundg:before-profile-change'));
            const person = people.save(name.value, goal.value, editing, !editing && inherit.checked, [...radios.values()].find(radio => radio.checked)?.value);
            if (!editing && window.CustomEvent) window.dispatchEvent(new CustomEvent('lhundg:new-companion', { detail: person.id }));
            modal.dialog.close(`saved:${person.id}`);
          } catch (failure) {
            error.textContent = failure.message;
          }
        });
      try {
        const result = await modal.open({ title: 'Wer lernt heute?',
          message: 'Jede Person hat eigene Lernstände und gemerkte Fragen. Alles bleibt in diesem Browser – ohne Konto und ohne Zugriffsschutz.',
          content, closeButton: true, returnFocus: origin, actions: [] });
        if (result.startsWith('delete:')) await deletePerson(result.slice(7), origin);
        else if (result.startsWith('saved:')) await activate(result.slice(6), true);
        else if (people.list().some(person => person.id === result)) await activate(result);
        else people.select(people.current().id);
        refresh();
        window.dispatchEvent(new Event('lhundg:profile-change'));
      } finally {
        if (goalControl && ui.activeSelect === goalControl) goalControl.close();
        goalControl?.menu.remove();
        opening = false;
      }
    }

    document.addEventListener('click',
      /** Ordnet den Aufruf dem auslösenden Profilelement zu. */
      event => {
        const trigger = event.target.closest('[data-open-learners]');
        if (trigger) { event.preventDefault(); void open(trigger); }
        const select = event.target.closest('[data-select-learner]');
        if (select) void activate(select.dataset.selectLearner);
      });
    window.addEventListener('pageshow', refresh);
    window.addEventListener('storage', refresh);
    refresh();
    /* Release zuerst; der gemeinsame Dialog reiht die Profilwahl vor dem Grundlagenhinweis ein. */
    if (learning && !people.chosen()) return open(document.querySelector('[data-open-learners]'));
    return Promise.resolve();
  };
})(window.LHUNDG_UI_PARTS);
