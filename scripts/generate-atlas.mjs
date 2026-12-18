/* scripts/generate-atlas.mjs */

/**
 * @file Redaktionelle Atlas-Seitenerzeugung.
 * @description Erzeugt statische, indexierbare Atlas-Seiten aus geprüften Profilen; niemals Bestandteil des Deployments.
 * @author Benjamin Bennewitz [B²]
 */
import { renderLayout } from './render-layout.mjs';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { projectRoot } from './config.mjs';

const directory = resolve(projectRoot, 'docs/atlas');
const shell = readFileSync(resolve(directory, 'page.html'), 'utf8').replace(/\r\n/g, '\n');
const profiles = readdirSync(directory).filter(name => name.endsWith('.json') && !['phase-1.json', 'ratings.json'].includes(name))
  .map(name => JSON.parse(readFileSync(resolve(directory, name), 'utf8'))).sort((a, b) => a.name.localeCompare(b.name, 'de'));
const ratingSchema = JSON.parse(readFileSync(resolve(directory, 'ratings.json'), 'utf8'));
const checkOnly = process.argv.includes('--check');

/** @param {*} value Datenwert. @returns {string} HTML-sicherer Text. */
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
/** Leitet den Dateinamen der Detailseite aus der stabilen Rassenkennung ab. */
const pageName = breed => `hundeatlas/${breed.slug}.html`;
/** Verknüpft Rassenkennung und Perspektive mit der lokalen Bilddatei. */
const imagePath = (breed, view, small = false) => `assets/atlas/${breed.slug}-${view}${small ? '-small' : ''}.webp`;

/** Erzeugt eine responsive lokale Darstellung mit festem Bildformat. */
function image(breed, view, eager = false, size = '700px', root = '', thumbnail = false) {
  const path = root + imagePath(breed, view.id);
  const small = root + imagePath(breed, view.id, true);
  const source = thumbnail ? `src="${small}"` : `src="${path}" srcset="${small} 550w, ${path} 1100w" sizes="(max-width: 700px) 90vw, ${size}"`;
  return `<img ${source} width="${breed.images.width}" height="${breed.images.height}" alt="${escape(breed.name)} – ${escape(view.label)}, KI-generierte Illustration" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ' fetchpriority="low"'}>`;
}

/** Erzeugt die gemeinsame Profilgalerie. Markierungen sind perspektivbezogene Daten. */
function gallery(breed) {
  return `<figure class="atlas-gallery" data-atlas-gallery>
      <div class="atlas-gallery-label"><span class="eyebrow">Rasse im Detail</span><span>KI-Bild · Entwurf</span></div>
      <div class="atlas-gallery-viewport" tabindex="0" aria-label="Rassebild, bei Vergrößerung horizontal scrollbar">
        ${breed.images.views.map(
    /** Erzeugt den Bildbereich für eine Perspektive. */
    view => `<div class="atlas-image-frame" data-atlas-view="${view.id}"${view.id === 'side' ? '' : ' hidden'}>
          ${image(breed, view, view.id === 'side', '700px', '../')}
          ${view.markers.map(([name, text, x, y], i) => `<button type="button" class="atlas-marker" data-atlas-feature="${escape(text)}" data-x="${x}" data-y="${y}" aria-label="${escape(name)}">${i + 1}</button>`).join('\n          ')}
        </div>`).join('\n        ')}
      </div>
      <div class="atlas-gallery-tools" data-atlas-tools hidden>
        <div class="atlas-segments" role="group" aria-label="Perspektive">${breed.images.views.map(view => `<button type="button" data-atlas-perspective="${view.id}" aria-pressed="${view.id === 'side'}">${escape(view.label)}</button>`).join('')}</div>
        <div class="atlas-actions"><button type="button" data-atlas-markers aria-pressed="false">Merkmale anzeigen</button><button type="button" data-atlas-zoom aria-pressed="false">Vergrößern</button></div>
      </div>
      <p class="atlas-feature-note" data-atlas-description aria-live="polite" hidden></p>
      <figcaption class="microcopy">KI-generierte Bildserie, keine fotografische Dokumentation. Redaktioneller Entwurf; fachliche Bildfreigabe steht aus.</figcaption>
    </figure>`;
}

/** Erstellt eine gemeinsame maßstabstreue SVG-Bühne, unabhängig vom konkreten Rassebild. */
function sizeComparison(breed) {
  const { male, female } = breed.measurements;
  /** Nutzt bei einer Spanne deren gerundete Mitte als Ausgangshöhe. */
  const referenceHeight = sex => Math.round(sex.maxCm == null ? sex.minCm : (sex.minCm + sex.maxCm) / 2);
  const minimumOnly = male.maxCm == null && female.maxCm == null;
  const exactOnly = male.maxCm === male.minCm && female.maxCm === female.minCm;
  const dog = referenceHeight(male);
  const minDog = Math.min(13, male.minCm, female.minCm);
  const maxDog = Math.max(110, male.maxCm ?? male.minCm, female.maxCm ?? female.minCm);
  const presetButtons = breed.sharedMeasurements
    ? `<button type="button" data-size-sex="${dog}" aria-pressed="true">Typische Größe</button>`
    : `<button type="button" data-size-sex="${dog}" aria-pressed="true">Rüde · ${dog} cm</button><button type="button" data-size-sex="${referenceHeight(female)}" aria-pressed="false">Hündin · ${referenceHeight(female)} cm</button>`;
  return `<section id="groesse" class="atlas-section guide-register-panel" data-atlasprofile-chapter aria-labelledby="atlasSizeTitle" data-atlas-size>
      <div class="atlas-section-intro"><p class="eyebrow">02 / Proportionen</p><h2 id="atlasSizeTitle">Größe im Vergleich</h2><p>Setze die Widerristhöhe ins Verhältnis zu deiner eigenen Körpergröße. Das neutrale Vergleichsmotiv zeigt Größenverhältnisse, keine Rassemerkmale.</p></div>
      <div class="atlas-size-grid">
        <div class="atlas-size-stage"><svg viewBox="0 0 440 270" role="img" aria-label="Maßstabsgetreuer Größenvergleich" aria-describedby="sizeSvgDesc">
          <desc id="sizeSvgDesc">Neutrale Silhouetten eines Menschen und eines Hundes auf derselben Bodenlinie. Die Hundehöhe wird bis zum Widerrist gemessen.</desc>
          <g class="atlas-scale-grid" fill="none" stroke="currentColor" stroke-dasharray="3 5">${[40, 80, 120, 160, 200].map(h => `<path d="M22 ${248 - h * 1.08}H422"/>`).join('')}</g>
          <g fill="currentColor" class="atlas-scale-labels" font-size="9">${[40, 80, 120, 160, 200].map(h => `<text x="3" y="${245 - h * 1.08}">${h}</text>`).join('')}</g>
          <g class="atlas-human-shape" data-human-shape transform="translate(108 248) scale(${175 * 1.08 / 180})">
            <image href="../assets/atlas/size-human.webp?v=5" x="-28.397" y="-180" width="56.794" height="180"/>
          </g>
          <g class="atlas-dog-shape" data-dog-shape transform="translate(205 248) scale(${dog * 1.08 / 100})">
            <image href="../assets/atlas/size-dog.webp?v=5" x="0" y="-127.41" width="168.072" height="127.41"/>
            <circle cx="60.843" cy="-100" r="3.5" class="atlas-withers"/>
          </g>
          <g class="atlas-measure-lines" fill="none" stroke="currentColor" stroke-width="1.5"><line data-human-line x1="60" x2="155" y1="59" y2="59"/><line data-dog-line x1="${205 + 60.843 * dog * 1.08 / 100}" x2="424" y1="${248 - dog * 1.08}" y2="${248 - dog * 1.08}"/></g>
          <g fill="currentColor" class="atlas-measure-labels" font-size="12" font-weight="650"><text data-human-text x="60" y="53">175 cm</text><text data-dog-text x="424" text-anchor="end" y="${242 - dog * 1.08}">${dog} cm</text><text x="3" y="263" font-size="10">cm</text></g>
          <path d="M22 248H422" stroke="currentColor" stroke-width="1.5"/>
        </svg><p class="microcopy">Maßstab in cm · Der markierte Punkt zeigt den Widerrist. Neutrale Silhouetten, keine Rassezeichnung.</p></div>
        <div class="atlas-size-controls" data-size-controls hidden>
          <div class="atlas-segments" role="group" aria-label="Standardgröße auswählen">${presetButtons}</div>
          <label for="atlasHuman">Deine Körpergröße <output data-human-output for="atlasHuman">175 cm</output></label><input id="atlasHuman" type="range" min="140" max="210" value="175" step="1" data-human-height>
          <label for="atlasDog">Widerristhöhe · ${escape(breed.name)} <output data-size-output for="atlasDog">${dog} cm</output></label><input id="atlasDog" type="range" min="${minDog}" max="${maxDog}" value="${dog}" step="1" data-dog-height autocomplete="off">
          <p class="atlas-size-result" data-size-result aria-live="polite"></p><p class="microcopy">Voreinstellung: ${minimumOnly ? 'angegebene Mindesthöhe' : exactOnly ? 'angegebener Richtwert' : `Mitte der ${breed.measurementNote ? 'angegebenen Orientierungsspanne' : 'FCI-Größenspanne'}`}. Freier Vergleich: ${minDog}–${maxDog} cm, unabhängig von der Rasse.</p>
        </div>
      </div>
    </section>`;
}

/** @param {Array} entries Titel/Text-Paare. @returns {string} Inhaltliche Karten ohne wiederholte Rahmen. */
const details = (entries, heading = 'h3') => entries.map(([title, text]) => `<div><${heading}>${escape(title)}</${heading}><p>${escape(text)}</p></div>`).join('\n        ');

/** Erzeugt ein für alle Rassen identisches, ordinales Eigenschaftsprofil. */
function ratings(breed) {
  const values = breed.ratings?.values ?? {};
  return `<section id="eigenschaften" class="atlas-section atlas-ratings guide-register-panel" data-atlasprofile-chapter aria-labelledby="atlasRatingsTitle">
      <div class="atlas-section-intro"><p class="eyebrow">Vergleichsprofil</p><h2 id="atlasRatingsTitle">Eigenschaften auf einen Blick</h2></div>
      <div class="atlas-ratings-panel">
        <div class="atlas-rating-legend"><span>1 · Sehr gering</span><span>3 · Mittel</span><span>5 · Sehr hoch</span></div>
        <div class="atlas-rating-grid">${ratingSchema.metrics.map(
    /** Verknüpft den Eintrag mit den Daten des Porträts. */
    metric => {
      const entry = values[metric.id];
      const value = entry?.value ?? null;
      const label = value === null ? 'Nicht erfasst' : ratingSchema.levels[value - 1];
      return `<div class="atlas-rating" data-rating="${escape(metric.id)}">
            <div class="atlas-rating-heading"><h3>${escape(metric.label)}</h3><span class="atlas-rating-value">${value === null ? label : `${value}/5 · ${label}`}</span></div>
            <div class="atlas-rating-track" aria-hidden="true">${Array.from({ length: 5 }, (_, i) => `<span${value !== null && i < value ? ' class="is-filled"' : ''}></span>`).join('')}</div>
          </div>`;
    }).join('')}</div>
        <p class="microcopy atlas-rating-note">Redaktionelle Orientierung – individuelle Hunde können davon abweichen.</p>
      </div>
    </section>`;
}

/** Erzeugt die einheitlich gegliederten Alltagshinweise, sofern redaktionell erfasst. */
function everyday(breed) {
  if (!breed.everyday) return '';
  const topics = [['coat', 'Fellaufbau und Felldichte'], ['cold', 'Winter und Kälte'], ['heat', 'Sommer und Hitze'], ['equipment', 'Geschirr und Leine']];
  const entries = topics.map(([key, title]) => [title, breed.everyday[key]?.text ?? 'Nicht erfasst.']);
  return `<section aria-labelledby="atlasEverydayTitle">
        <div class="atlas-section-intro"><h3 id="atlasEverydayTitle">Alltag &amp; Ausstattung</h3><p>Praktische Orientierung für ausgewachsene Hunde – angepasst an Wetter, Gesundheit und den einzelnen Hund.</p></div>
        <div class="atlas-details">${details(entries, 'h4')}</div>
        <p class="microcopy">Temperaturangaben sind keine festen Grenzen. Zittern oder eine steife Haltung können auf Kälte hinweisen. Starkes Hecheln, Schwäche oder Taumeln bei Hitze können Warnzeichen sein; bei Verdacht auf Hitzschlag sofort kühlen und tierärztliche Hilfe suchen. Ein Geschirr ersetzt weder Leinenführigkeit noch geltende Auflagen.</p>
      </section>`;
}

/** Erstellt das vollständige statische, auch ohne JavaScript lesbare Rasseprofil. */
function profile(breed) {
  const { male, female } = breed.measurements;
  /** Formatiert Einzelwert und Spannweite mit gemeinsamer Einheit. */
  const formatRange = values => values.map(value => String(value).replace('.', ',')).join('–');
  /** Formatiert das Gewicht für das Rasseporträt. */
  const weight = sex => sex.weightKgMin != null ? `mind. ${formatRange([sex.weightKgMin])} kg` : sex.weightKgRange ? `ca. ${formatRange(sex.weightKgRange)} kg` : sex.weightKgApprox == null ? 'Kein festes Standardgewicht' : `ca. ${formatRange([sex.weightKgApprox])} kg`;
  /** Formatiert die Widerristhöhe für das Rasseporträt. */
  const height = sex => sex.maxCm == null ? `ab ${formatRange([sex.minCm])} cm` : `${formatRange(sex.minCm === sex.maxCm ? [sex.minCm] : [sex.minCm, sex.maxCm])} cm`;
  /** Fasst die Maße für die Geschlechter zur Anzeige zusammen. */
  const formatMeasurements = sex => breed.typicalWeightKgRange ? height(sex) : `${height(sex)} · ${weight(sex)}`;
  const classification = breed.fci
    ? [['FCI-Gruppe', `${breed.fci.group} · ${breed.fci.section}`], ['Standard', `Nr. ${breed.fci.standard} · ${breed.fci.recognition}`]]
    : [['FCI-Anerkennung', 'Nicht anerkannt'], ['Standard', breed.registry]];
  const legalTag = { '3': '§ 3 · Gefährliche Hunde nach Gesetz', '10': '§ 10 · Hunde bestimmter Rassen', '11': '§ 11 · Große Hunde (20/40-Regel)' }[breed.law.class] ?? 'Allgemeine Pflichten';
  const dimensions = breed.sharedMeasurements
    ? [['Typische Maße', formatMeasurements(male)]]
    : [['Rüde', formatMeasurements(male)], ['Hündin', formatMeasurements(female)]];
  const facts = [['Herkunft', breed.origin], ...classification, ...dimensions, ...(breed.typicalWeightKgRange ? [['Gewicht (Orientierung)', `ca. ${formatRange(breed.typicalWeightKgRange)} kg`]] : []), ['Lebenserwartung', breed.lifespan ?? 'Nicht belastbar erfasst'], ['Weitere Namen', breed.aliases.join(', ')], ['Verwendung', breed.use]];
  return `  <main id="inhalt" class="atlas wrap" tabindex="-1">
    <!-- BLOCK START: Rasseprofil und Bildgalerie -->
    <article itemscope itemtype="https://schema.org/Article">
      <meta itemprop="dateModified" content="${breed.reviewed}">
      <div class="atlas-profile-tools"><a class="atlas-back" href="../hundeatlas.html">← Alle Rassen</a><button type="button" class="compare-open" data-compare="${escape(breed.slug)}" aria-haspopup="dialog" hidden>Rasse vergleichen</button></div>
      <header class="atlas-profile-hero">
        <div class="atlas-profile-heading"><p class="eyebrow">Hundeatlas / Rasseprofil</p><h1 itemprop="headline">${escape(breed.name)}</h1><p class="atlas-lead" itemprop="description">${escape(breed.intro)}</p></div>
        ${gallery(breed)}
        <div class="atlas-facts"><p class="eyebrow">Auf einen Blick</p><dl>${facts.map(([key, value]) => `<div><dt>${escape(key)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl><p class="microcopy">${escape(breed.measurementNote ?? 'Standardmaße, keine individuellen Messwerte.')}</p><div class="atlas-facts-law"><h3>Haltung in NRW</h3><p>${escape(breed.law.summary)}</p><a href="#recht" data-chapter-link="atlasProfile">Auflagen ansehen <span aria-hidden="true">→</span></a></div></div>
      </header>
      <!-- BLOCK END: Rasseprofil und Bildgalerie -->
      <div class="atlas-profile-register guide-register">
      <nav id="atlasProfileTabs" class="atlas-jumps chapter-navigation" aria-label="Profilabschnitte"><a href="#eigenschaften">Eigenschaften</a><a href="#merkmale">Aussehen</a><a href="#groesse">Größe</a><a href="#haltung">Haltung</a><a href="#gesundheit">Gesundheit</a><a href="#recht">Recht in NRW</a><a href="#sachkunde">Sachkunde</a></nav>
      <!-- BLOCK START: Wissensbereiche -->
      <div id="atlasProfileChapters">
      ${ratings(breed)}
      <section id="merkmale" class="atlas-section guide-register-panel" data-atlasprofile-chapter><div class="atlas-section-intro"><p class="eyebrow">01 / Anatomie</p><h2>Typische Rassemerkmale</h2><p>Merkmale des Rassestandards dienen der Orientierung, nicht der rechtlichen Identifikation.</p></div><div class="atlas-details">${details(breed.anatomy)}</div></section>
      ${sizeComparison(breed)}
      <section id="haltung" class="atlas-section guide-register-panel" data-atlasprofile-chapter><div class="atlas-section-intro"><p class="eyebrow">03 / Zusammenleben</p><h2>Wesen und Haltung</h2><p>Herkunft, Lernen, Gesundheit und individuelle Erfahrungen beeinflussen das Verhalten.</p></div><div class="atlas-details">${details(breed.care)}</div>${everyday(breed)}</section>
      <section id="gesundheit" class="atlas-section guide-register-panel" data-atlasprofile-chapter><div class="atlas-section-intro"><p class="eyebrow">04 / Gesundheit</p><h2>Gesundheit im Blick</h2><p>Rassetypische Risiken sind keine Diagnose und keine vollständige Liste möglicher Erkrankungen.</p></div><div class="atlas-details">${details(breed.health)}</div></section>
      <section id="recht" class="atlas-section atlas-law guide-register-panel" data-atlasprofile-chapter><div class="atlas-section-intro"><p class="eyebrow">05 / NRW</p><h2>Haltung &amp; Recht in NRW</h2><span class="atlas-legal-tag">${escape(legalTag)}</span></div><div class="atlas-details">${details(breed.law.items)}</div><p class="microcopy">Rechtsstand: ${breed.reviewed}. Die Angaben gelten für Nordrhein-Westfalen. In anderen Regionen können andere Vorschriften gelten. Keine Rechtsberatung; verbindliche Auskünfte erteilt die zuständige Behörde.</p></section>
      <section id="sachkunde" class="atlas-section guide-register-panel" data-atlasprofile-chapter><div class="atlas-section-intro"><p class="eyebrow">06 / Wissen anwenden</p><h2>Im Trainer vertiefen</h2><p>Diese Fragen aus dem aktiven Lernpool greifen passende Themen zu Rassen, Haltung, Gesundheit oder Recht auf.</p></div><div class="atlas-question-links">${breed.questions.map(([id, label]) => `<a class="action-link" href="../lernen.html?mode=all&amp;frage=${id}#trainer"><span><small>Frage ${id}</small><strong>${escape(label)}</strong></span><span class="action-arrow" aria-hidden="true">→</span></a>`).join('')}</div></section>
      </div>
      <!-- BLOCK END: Wissensbereiche -->
      </div>
    </article>
  </main>`;
}

/** Baut die Übersicht nur aus verfügbaren Profilen; geplante Rassen erhalten keine leeren Seiten. */
function overview() {
  return `  <main id="inhalt" class="atlas wrap" tabindex="-1">
    <!-- BLOCK START: Atlasübersicht -->
    <header class="atlas-overview-hero">
      <div class="atlas-overview-copy"><p class="eyebrow">${profiles.length} Rassen · Körperbau und Haltung</p><h1>Hundeatlas<span class="atlas-title-dot">.</span></h1><p class="atlas-lead">Vom Chihuahua bis zum Wolfshund. Entdecke Körperbau, Verhalten und Haltung jeder Rasse.</p><a class="atlas-explore" href="#atlasDirectoryTitle">Alle Rassen ansehen <span aria-hidden="true">↓</span></a></div>
      <a class="atlas-cover" href="hundeatlas/rottweiler.html"><img src="assets/atlas/rottweiler-front.webp" srcset="assets/atlas/rottweiler-front-small.webp 550w, assets/atlas/rottweiler-front.webp 1100w" sizes="(max-width: 720px) 94vw, 45vw" fetchpriority="high" width="1100" height="820" alt="Rottweiler von vorne, KI-generierte Illustration"><span>Rottweiler entdecken ↗</span></a>
    </header>
    <section class="atlas-directory" aria-labelledby="atlasDirectoryTitle"><div class="atlas-directory-top"><div><p class="eyebrow">Rassen entdecken</p><h2 id="atlasDirectoryTitle">Rasseprofile</h2><p class="microcopy atlas-directory-count" data-atlas-count aria-live="polite">${profiles.length} ${profiles.length === 1 ? 'Rasseprofil' : 'Rasseprofile'}</p></div><div data-atlas-search-tools hidden><label for="atlasSearch">Rassen suchen</label><input id="atlasSearch" type="search" placeholder="Name oder Synonym" data-atlas-search></div></div>
      <button type="button" class="compare-open compare-directory" data-compare="" aria-haspopup="dialog" hidden>Rassen vergleichen</button>
      <div class="atlas-cards">${profiles.map(breed => `<article class="atlas-card" data-atlas-card="${escape([breed.name, ...breed.aliases].join(' '))}"><a class="atlas-card-link" href="${pageName(breed)}"><div class="atlas-card-image">${image(breed, breed.images.views[0], false, '420px', '', true)}</div><div class="atlas-card-content"><span class="eyebrow">${escape(breed.origin)} · ${breed.fci ? `FCI ${breed.fci.standard}` : escape(breed.registry)}</span><h3>${escape(breed.name)}</h3><p>${escape(breed.intro)}</p><span class="atlas-card-cta">Rasseprofil ansehen <span aria-hidden="true">→</span></span></div></a><button type="button" class="compare-open compare-card" data-compare="${escape(breed.slug)}" aria-label="${escape(breed.name)} vergleichen" aria-haspopup="dialog" hidden>Vergleichen</button></article>`).join('')}</div>

    </section>
    <!-- BLOCK END: Atlasübersicht -->
  </main>`;
}

/** Schreibt ausschließlich die Atlas-Seiten oder prüft sie auf Übereinstimmung mit den Quelldaten. */
function writePage(page, title, description, content, scripts) {
  const root = page.includes('/') ? '../' : '';
  const values = { ROOT: root, REGISTER_STYLE: scripts.includes('profile') ? `  <link rel="stylesheet" href="${root}styles/magazine.css?v=96">` : '', PAGE: page, TITLE: escape(`${title} | Hunde-Sachkundetrainer`), DESCRIPTION: escape(description), CONTENT: content, SCRIPTS: scripts.map(name => `  <script src="${root}scripts/atlas/${name}.js?v=${name === 'size' ? 4 : 1}" defer></script>`).join('\n') };
  const html = renderLayout(shell.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]).trimEnd() + '\n', page);
  const path = resolve(projectRoot, page);
  if (checkOnly) {
    if (readFileSync(path, 'utf8').replace(/\r\n/g, '\n') !== html) throw new Error(`${page}: Atlas-Seite veraltet.`);
  } else {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, html.replace(/\n/g, '\r\n'));
  }
}

// Dieselben redaktionellen Werte wie auf den Detailseiten, ohne zusätzliche Netzabfragen.
const scales = {
  labels: ratingSchema.metrics.map(metric => metric.label),
  dogs: profiles.map(
    /** Beschränkt die Vergleichsdaten auf die öffentlichen Skalen. */
    breed => ({
      slug: breed.slug, name: breed.name, aliases: breed.aliases,
      values: ratingSchema.metrics.map(metric => breed.ratings?.values?.[metric.id]?.value ?? null)
    }))
};
const scaleFile = resolve(projectRoot, 'scripts/atlas/scales.js');
const scaleSource = '// Automatisch erstellt durch generate-atlas.mjs\nwindow.LHUNDG_SCALES = ' + JSON.stringify(scales) + ';\n';
if (!checkOnly) writeFileSync(scaleFile, scaleSource);
else if (readFileSync(scaleFile, 'utf8').replace(/\r\n/g, '\n') !== scaleSource) throw new Error('Skalen veraltet.');

writePage('hundeatlas.html', 'Hundeatlas', 'Interaktiver Hundeatlas: Hunderassen entdecken und vergleichen. Rasseprofile mit Anatomie, Größenvergleich, Gesundheit und Haltung.', overview(), ['overview']);
for (const breed of profiles) writePage(pageName(breed), `${breed.name} – Hundeatlas`, `${breed.name} im Hundeatlas: Rassemerkmale, Größe, Gesundheit, Haltung und typische Eigenschaften.`, profile(breed), ['profile', 'size']);
if (checkOnly) {
  const legacy = readdirSync(projectRoot).filter(name => /^hundeatlas-[a-z0-9-]+\.html$/.test(name));
  if (legacy.length) throw new Error(`Veraltete Atlas-Seiten im Root: ${legacy.join(', ')}.`);
  const expected = new Set(profiles.map(breed => `${breed.slug}.html`));
  const unexpected = readdirSync(resolve(projectRoot, 'hundeatlas')).filter(name => !expected.has(name));
  if (unexpected.length) throw new Error(`Unerwartete Atlas-Dateien: ${unexpected.join(', ')}.`);
}
console.log(`${profiles.length} Atlasprofil(e) ${checkOnly ? 'geprüft' : 'erzeugt'}.`);
