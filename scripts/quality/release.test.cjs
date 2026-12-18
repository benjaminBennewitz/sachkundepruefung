/* scripts/quality/release.test.cjs */

/**
 * @file Prüfungen für den versionierten Release-Einstieg.
 * @description Prüft Dialogreihenfolge, Speicherausfälle und das Überschreiben einer einzigen Versionskennung.
 * @author Benjamin Bennewitz [B²]
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');
const source = readFileSync(resolve(__dirname, '../ui/release.js'), 'utf8');
const key = 'lhundg-release-seen';

/**
 * Erstellt isolierte Speicher- und Dialogschnittstellen ohne Browserabhängigkeit.
 * @param {string|null} previous Vorherige Release-Version.
 * @param {boolean} blocked Ob Lesen und Schreiben des Browserspeichers scheitern.
 * @returns {object} Testkontext mit noch offenem Dialog und Speichermitschnitt.
 */
function fixture(previous = null, blocked = false) {
  const values = new Map(previous ? [[key, previous]] : []);
  const writes = [];
  const opened = [];
  let close;
  const trigger = {
    handlers: {},
    /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */ addEventListener(name, handler) {
      this.handlers[name] = handler;
    }
  };
  const ui = {
    /** Erzeugt einen vereinfachten Knoten für die getestete Ansicht. */
    node(tag, text = '', className = '') {
      return {
        tag,
        text,
        className,
        children: [],
        /** Bildet das Anhängen an den Testknoten ab. */ append(...nodes) {
          this.children.push(...nodes);
        },
        /** Bildet das Setzen eines DOM-Attributs im Test ab. */ setAttribute() {}
      };
    }
  };
  const window = {
    LHUNDG_UI_PARTS: ui,
    localStorage: {
      /** Liest aus dem isolierten Testbestand. */
      getItem(name) {
        if (blocked) throw new Error('Speicher gesperrt');
        return values.get(name) ?? null;
      },
      /** Hält Schreibzugriffe im lokalen Testbestand. */
      setItem(name, value) {
        if (blocked) throw new Error('Speicher voll');
        values.set(name, value);
        writes.push([name, value]);
      }
    }
  };
  vm.runInNewContext(source, {
    window,
    document: {
      /** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */ querySelectorAll: () => [
        trigger
      ]
    }
  });
  const modal = {
    /** Ersetzt den Dialogaufruf durch eine kontrollierte Testantwort. */ open(options) {
      opened.push(options);
      return new Promise(
        /** Steuert den Abschluss des asynchronen Testschritts. */ resolve => {
          close = resolve;
        }
      );
    }
  };
  return {
    ui,
    modal,
    values,
    writes,
    opened,
    trigger,
    /** Simuliert das Schließen ohne nativen Browserdialog. */ close: value => close(value)
  };
}

test('Release wird sofort eingereiht und erst nach dem Schließen als gesehen gespeichert', async () => {
  const f = fixture();
  const pending = f.ui.bindRelease(f.modal);
  assert.equal(f.opened.length, 1);
  assert.equal(
    f.opened[0].content.children[0].children[1].children.filter(node => node.tag === 'section').length,
    4
  );
  assert.equal(f.writes.length, 0);
  f.close('close');
  await pending;
  assert.equal(f.values.size, 1);
  assert.equal(f.values.get(key), f.opened[0].eyebrow.split(' ').at(-1));
});

test('Gesehene aktuelle Version öffnet beim nächsten Seitenaufruf keinen Dialog', async () => {
  const first = fixture();
  const pending = first.ui.bindRelease(first.modal);
  first.close('close');
  await pending;
  const next = fixture(first.values.get(key));
  await next.ui.bindRelease(next.modal);
  assert.equal(next.opened.length, 0);
  assert.equal(next.writes.length, 0);
});

test('Ein neues Release überschreibt denselben Schlüssel statt weitere Schlüssel anzulegen', async () => {
  const f = fixture('2026.12.10');
  const pending = f.ui.bindRelease(f.modal);
  assert.equal(f.opened.length, 1);
  assert.equal(f.values.get(key), '2026.12.10');
  f.close('close');
  await pending;
  assert.equal(f.values.size, 1);
  assert.equal(f.values.get(key), f.opened[0].eyebrow.split(' ').at(-1));
  assert.deepEqual(
    f.writes.map(([name]) => name),
    [key]
  );
});

test('Auch Schließen per Escape merkt die gesehene Version', async () => {
  const f = fixture();
  const pending = f.ui.bindRelease(f.modal);
  f.close('cancel');
  await pending;
  assert.equal(f.writes.length, 1);
});

test('Gesperrter Browserspeicher verhindert weder Anzeige noch Weiterlernen', async () => {
  const f = fixture(null, true);
  const pending = f.ui.bindRelease(f.modal);
  assert.equal(f.opened.length, 1);
  f.close('close');
  await pending;
  assert.equal(f.writes.length, 0);
});

test('Gemeinsamer Einstieg reiht Release vor Geschichte und weiteren Modalen ein', () => {
  const order = [];
  class Modal {
    /** Ersetzt den Dialogaufruf durch eine kontrollierte Testantwort. */ open() {}
  }
  class Toasts {
    /** Simuliert das Einblenden der getesteten Ansicht. */ show() {}
  }
  class Support {
    /** Ersetzt den Dialogaufruf durch eine kontrollierte Testantwort. */ open() {}
    /** Simuliert die Anbindung der getesteten Ansicht. */ bind() {
      order.push('support');
    }
  }
  const ui = { Modal, Toasts, Support };
  for (const name of ['Release', 'Accessibility', 'Story', 'Details', 'PageTools', 'Theme']) {
    /** Protokolliert die Reihenfolge der Modulbindung. */
    ui['bind' + name] = () => order.push(name.toLowerCase());
  }
  vm.runInNewContext(readFileSync(resolve(__dirname, '../ui/common.js'), 'utf8'), {
    window: {
      LHUNDG_UI_PARTS: ui,
      /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */ addEventListener() {}
    },
    document: {
      /** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */ querySelectorAll: () => []
    }
  });
  assert.equal(order[0], 'release');
  assert.ok(order.indexOf('release') < order.indexOf('story'));
});

/** Bereits gesehene Updates bleiben über den Footer erreichbar, ohne parallele Dialogkopien zu erzeugen. */
test('Footer öffnet auch ein bereits gesehenes Update erneut und erhält den Fokusauslöser', async () => {
  const f = fixture();
  const automatic = f.ui.bindRelease(f.modal);
  f.close('close');
  await automatic;
  let prevented = false;
  const click = {
    /** Ersetzt die native Unterdrückung der Standardaktion. */ preventDefault() {
      prevented = true;
    }
  };
  const manual = f.trigger.handlers.click(click);
  await f.trigger.handlers.click(click);
  assert.equal(f.opened.length, 2);
  assert.equal(f.opened[1].returnFocus, f.trigger);
  assert.equal(prevented, true);
  f.close('close');
  await manual;
  assert.equal(f.values.size, 1);
});

/** Modifizierte Linkklicks behalten die native Browserbedienung. */
test('Strg-Klick auf den Update-Link wird nicht als Popup-Klick abgefangen', async () => {
  const f = fixture();
  const automatic = f.ui.bindRelease(f.modal);
  f.close('close');
  await automatic;
  await f.trigger.handlers.click({
    ctrlKey: true,
    /** Ersetzt die native Unterdrückung der Standardaktion. */ preventDefault() {
      assert.fail('Native Navigation abgefangen');
    }
  });
  assert.equal(f.opened.length, 1);
});

/** @param {object} root Inhaltsbaum. @returns {object[]} Alle sicheren Textknoten. */
function nodes(root) {
  return [root, ...root.children.flatMap(nodes)];
}

test('Nur das neueste Update startet geöffnet; ältere Einträge behalten ihren vollständigen Inhalt', async () => {
  const f = fixture();
  const pending = f.ui.bindRelease(f.modal);
  const entries = f.opened[0].content.children;
  assert(entries.length >= 12);
  assert(entries.every(entry => entry.tag === 'details' && entry.children[0].tag === 'summary'));
  assert.equal(entries[0].open, true);
  assert(entries.slice(1).every(entry => entry.open === false));
  /** Bestimmt den erwarteten Text zum Testeintrag. */
  const textFor = version => {
    const entry = entries.find(item => item.children[0].children[0].text.endsWith(`Version ${version}`));
    assert(entry, `Historieneintrag ${version} fehlt.`);
    return nodes(entry)
      .map(node => node.text)
      .join(' ');
  };
  const current = textFor('2026.12.17');
  for (const text of [
    'Neues Design',
    'Dein neuer Lernbereich',
    'Dein persönlicher Companion',
    'Hunderassen direkt vergleichen',
    'bis zu drei Rassen'
  ])
    assert(current.includes(text));
  assert(entries[0].children[0].children[0].text.endsWith('Version 2026.12.17'));
  const latest = textFor('2026.12.16.2');
  for (const text of [
    '2026.12.16.2',
    '35 Rasseprofile',
    '21 weitere Rasseprofile',
    'Chihuahua',
    'Irischen Wolfshund'
  ])
    assert(latest.includes(text));
  const expansion = textFor('2026.12.16');
  for (const text of [
    '2026.12.16',
    '14 gesetzlich genannten Rassen',
    'Tosa Inu',
    'Fell, Sommer und Winter',
    'Mindestmaße',
    'Sachkundefragen'
  ])
    assert(expansion.includes(text));
  const atlasText = textFor('2026.12.15.2');
  for (const text of [
    '2026.12.15.2',
    'Hundeatlas',
    'Staffordshire Bullterrier',
    'Bullmastiff',
    'drei Perspektiven',
    'Widerristhöhe',
    'Sachkundefragen'
  ])
    assert(atlasText.includes(text));
  const currentText = textFor('2026.12.15');
  for (const text of [
    '2026.12.15',
    'Zufallstest',
    '30 bis 50 Fragen',
    '75 %',
    'Testvorlagen',
    'Bestehensgrenze',
    'Zeitlimit',
    'Prüfungsverlauf löschen',
    'abbrechen',
    'Katalogende'
  ])
    assert(currentText.includes(text));
  const designText = textFor('2026.12.10');
  for (const text of [
    '2026.12.10',
    'Registerkarten',
    '587 Lernfragen',
    '20 Prüfungssimulationen',
    'Solingen',
    'Oberhausen',
    'Rhein-Kreis Neuss',
    'Rhein-Sieg-Kreis',
    'Paderborn'
  ])
    assert(designText.includes(text));
  const previousReleaseText = textFor('2026.12.07.2');
  for (const text of [
    'Zwölf neu gezeichnete Aufgabenbilder',
    'Merkmale anzeigen',
    'Testversuche vergleichen',
    'Alle begonnenen Lernkataloge',
    'Minden-Lübbecke'
  ])
    assert(previousReleaseText.includes(text));
  const aachenText = textFor('2026.12.07');
  for (const text of [
    'Prüfungsangaben der StädteRegion Aachen',
    '35 vollständig richtigen Antworten',
    'Single-Choice-Fragen'
  ])
    assert(aachenText.includes(text));
  const rbkText = textFor('2026.12.04.2');
  for (const text of ['Rheinisch-Bergischen Kreis', '27 von 38 Fragen', 'keine Teilpunkte'])
    assert(rbkText.includes(text));
  const previousText = textFor('2026.12.04');
  for (const text of [
    'Bonn',
    'Aachen',
    'Leverkusen',
    'Köln',
    'Rhein-Sieg-Kreis',
    'Rhein-Kreis Neuss',
    'Zusätzliche Übungsfragen',
    'Originalunterlagen'
  ])
    assert(previousText.includes(text));
  assert.match(textFor('2026.11.20'), /Meine Fehler/);
  const historyText = nodes(entries.at(-1))
    .map(node => node.text)
    .join(' ');
  for (const text of [
    '2026.11.17',
    'Design-Refactoring',
    'Naturfarben',
    'Magazinformat',
    'eigenständiger Lernbereich'
  ]) {
    assert(historyText.includes(text));
  }
  assert.equal(f.opened[0].closeButton, true);
  assert.equal(f.writes.length, 0);
  f.close('close');
  await pending;
  assert.deepEqual(f.writes, [[key, f.opened[0].eyebrow.split(' ').at(-1)]]);
});

test('Auch der manuelle Einstieg zeigt die Historie und speichert keine einzelnen Historieneinträge', async () => {
  const f = fixture();
  const automatic = f.ui.bindRelease(f.modal);
  f.close('close');
  await automatic;
  const current = f.values.get(key);
  const manual = f.trigger.handlers.click({
    /** Ersetzt die native Unterdrückung der Standardaktion. */ preventDefault() {}
  });
  assert(nodes(f.opened[1].content).some(node => node.text === 'Das große Design-Refactoring.'));
  assert.equal(f.opened[1].content.children[0].open, true);
  assert(f.opened[1].content.children.slice(1).every(entry => entry.open === false));
  assert.equal(f.values.get(key), current);
  f.close('cancel');
  await manual;
  assert.equal(f.values.size, 1);
  assert(f.writes.every(([name, value]) => name === key && value === current));
});

test('Das globale Release-Modal erhält auf jeder öffentlichen Seite dieselben Styles', async () => {
  const { projectRoot, listPublicPages } = await import('../config.mjs');
  const global = readFileSync(resolve(projectRoot, 'styles/interface.css'), 'utf8');
  const magazine = readFileSync(resolve(projectRoot, 'styles/magazine.css'), 'utf8');

  assert.match(global, /\.release-entry>summary\s*\{[^}]*display:\s*grid/);
  assert.match(global, /\.release-entry-meta\s*\{[^}]*font-size:/);
  assert.match(global, /\.release-entry-content\s*\{[^}]*padding:/);
  assert.doesNotMatch(magazine, /\.release-entry(?:[\s>:{\[]|-)/);

  const globalVersions = new Set();
  const magazineVersions = new Set();
  for (const page of listPublicPages()) {
    const html = readFileSync(resolve(projectRoot, page), 'utf8');
    assert.match(html, /<script src="(?:\.\.\/)?scripts\/ui\/release\.js\?v=\d+"/, page);
    const globalStyle = html.match(
      /<link rel="stylesheet" href="(?:\.\.\/)?styles\/interface\.css\?v=(\d+)">/
    );
    const magazineStyle = html.match(
      /<link rel="stylesheet" href="(?:\.\.\/)?styles\/magazine\.css\?v=(\d+)">/
    );
    assert(globalStyle, page);
    globalVersions.add(globalStyle[1]);
    if (magazineStyle) magazineVersions.add(magazineStyle[1]);
  }
  assert.equal(globalVersions.size, 1, 'Uneinheitliche Cache-Version der globalen Styles.');
  assert.equal(magazineVersions.size, 1, 'Uneinheitliche Cache-Version der Magazin-Styles.');
  const overview = readFileSync(resolve(projectRoot, 'hundeatlas.html'), 'utf8');
  assert.doesNotMatch(overview, /styles\/magazine\.css/);
});

test('Startseite stellt die Neuigkeiten nur auf ausdrücklichen Aufruf dar', async () => {
  const f = fixture();
  await f.ui.bindRelease(f.modal, { automatic: false });
  assert.equal(f.opened.length, 0);
  assert.equal(f.values.has(key), false);
  const manual = f.trigger.handlers.click({
    /** Ersetzt die native Unterdrückung der Standardaktion. */ preventDefault() {}
  });
  assert.equal(f.opened.length, 1);
  f.close('close');
  await manual;
});
