/* scripts/quality/atlas.test.mjs */

/**
 * @file Daten- und Funktionsprüfung des Atlasprototyps.
 * @description Prüft Quelldaten, statische Seitenerzeugung und maßstabsgerechte Interaktion ohne DOM-Abhängigkeit.
 * @author Benjamin Bennewitz [B²]
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import vm from 'node:vm';
import { projectRoot } from '../config.mjs';
import fixtures from './learning-fixtures.cjs';

/** Liest den für die Prüfung benötigten Projektstand. */
const read = path => readFileSync(resolve(projectRoot, path), 'utf8');
const profile = JSON.parse(read('docs/atlas/rottweiler.json'));
const phase = JSON.parse(read('docs/atlas/phase-1.json'));

/** Stellt den deduplizierten Fragenbestand für die Auswahl bereit. */
function canonicalPool() {
  const { scope } = fixtures.environment(['data', 'essen', 'regional-packs', 'regional-catalogues']);
  const pack = scope.LHUNDG_REGIONAL_PACKS;
  const byId = new Map([...scope.LHUNDG_QUESTIONS, ...pack.questions, ...(pack.ownQuestions || [])].map(question => [question.id, question]));
  return scope.LHUNDG_BUILD_UNIFIED_QUESTIONS(byId);
}

test('Atlas-Arbeitsliste besitzt eindeutige IDs, 35 Rassen und vier gesonderte Begriffe', () => {
  assert.equal(phase.length, 39);
  assert.equal(new Set(phase.map(breed => breed.id)).size, 39);
  assert.equal(phase.filter(breed => breed.legalClass === '3').length, 4);
  assert.equal(phase.filter(breed => breed.legalClass === '10').length, 10);
  assert.equal(phase.filter(breed => breed.phaseGroup === 'terms').length, 4);
  const pool = canonicalPool();
  for (const breed of phase) for (const id of breed.activeQuestionIds) assert(pool.has(id), `${breed.name}: ${id}`);
  for (const [id] of profile.questions) assert(pool.has(id), `Profilfrage ${id}`);
});

test('Das Musterprofil enthält lokale Ansichten, eindeutige Markierungen und explizite Quellen', () => {
  assert.deepEqual(profile.images.views.map(view => view.id), ['side','front','rear']);
  for (const view of profile.images.views) {
    for (const suffix of ['', '-small']) assert(existsSync(resolve(projectRoot, `assets/atlas/${profile.slug}-${view.id}${suffix}.webp`)));
    for (const [name,text,x,y] of view.markers) assert(name && text && x > 0 && x < 100 && y > 0 && y < 100);
  }
  for (const sex of Object.values(profile.measurements)) assert(sex.minCm > 0 && sex.minCm < sex.maxCm && sex.weightKgApprox > 0);
  assert.equal(profile.lifespan, null);
  assert.equal(profile.images.status, 'ai-draft');
  for (const url of Object.values(profile.sources)) assert.equal(new URL(url).protocol, 'https:');
});

test('Die erzeugten Atlas-Seiten stimmen bytebereinigt mit den redaktionellen Quelldaten überein', () => {
  const result = spawnSync(process.execPath, ['scripts/generate-atlas.mjs','--check'], { cwd: projectRoot, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stdout + result.stderr);
});

/** Minimaler Ersatz für die vom Modul tatsächlich genutzten DOM-Schnittstellen. */
function element(value = '') {
  return {value, attributes: {}, dataset: {}, listeners: {}, hidden: true, textContent: '',
    /** Bildet das Setzen eines DOM-Attributs im Test ab. */
    setAttribute(name, val) { this.attributes[name] = String(val); },
    /** Ersetzt die Browserregistrierung für die geprüfte Ereignisquelle. */
    addEventListener(name, callback) { this.listeners[name] = callback; }};
}

test('Größenvergleich synchronisiert Geschlecht, manuelle Werte und maßstabstreue SVG-Linien', () => {
  const selectors = ['human-height','dog-height','human-shape','dog-shape','human-line','dog-line','human-text','dog-text','size-result','size-controls'];
  const nodes = Object.fromEntries(selectors.map(key => [`[data-${key}]`, element()]));
  const human = nodes['[data-human-height]']; const dog = nodes['[data-dog-height]'];
  human.value = '175'; dog.value = '65';
  const male = element(); male.dataset.sizeSex = '65';
  const female = element(); female.dataset.sizeSex = '60';
  const root = {/** Löst den im Test benötigten Selektor ohne Browser auf. */
    querySelector: key => nodes[key],
    /** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */
    querySelectorAll: () => [male,female]};
  vm.runInNewContext(read('scripts/atlas/size.js'), {document: {/** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */
    querySelectorAll: () => [root]}});
  assert.equal(nodes['[data-human-line]'].attributes.y1, String(248 - 175*1.08));
  female.listeners.click(); assert.equal(dog.value, '60');
  assert.equal(nodes['[data-dog-line]'].attributes.y1, String(248 - 60*1.08));
  assert.equal(Number(nodes['[data-dog-line]'].attributes.x1), 205 + 60.843 * 60 * 1.08 / 100); 
  assert.equal(female.attributes['aria-pressed'], 'true');
  dog.value = '70'; dog.listeners.input();
  assert.equal(female.attributes['aria-pressed'], 'false');
  assert.match(nodes['[data-size-result]'].textContent, /70 cm Widerristhöhe/);
  for (const height of [13, 110]) {
    dog.value = String(height); dog.listeners.input();
    assert.equal(Number(nodes['[data-dog-line]'].attributes.y1), 248 - height*1.08);
  }
});

test('Galerie schaltet nur die aktive Perspektive frei und setzt Zoom beim Wechsel zurück', () => {
  const views = ['side','front','rear'].map(name => ({...element(), dataset: {atlasView: name}}));
  const buttons = ['side','front','rear'].map(name => ({...element(), dataset: {atlasPerspective: name}}));
  const marker = {...element(), style: {}, dataset: {x: '40', y: '50', atlasFeature: 'Testmerkmal'}};
  const markers = element(); const zoom = element(); const description = element(); const tools = element();
  const viewport = {scrollLeft: 20}; const classes = new Set();
  const all = {'[data-atlas-view]': views, '[data-atlas-perspective]': buttons, '[data-atlas-feature]': [marker]};
  const one = {'[data-atlas-markers]': markers, '[data-atlas-zoom]': zoom, '[data-atlas-description]': description,
    '.atlas-gallery-viewport': viewport, '[data-atlas-tools]': tools};
  const gallery = {/** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */
    querySelectorAll: key => all[key],
    /** Löst den im Test benötigten Selektor ohne Browser auf. */
    querySelector: key => one[key],
    classList: {/** Bildet den Zustandswechsel der getesteten Klasse ab. */
      toggle(name, active) { if (active) classes.add(name); else classes.delete(name); }}};
  vm.runInNewContext(read('scripts/atlas/profile.js'), {document: {/** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */
    querySelectorAll: () => [gallery]}});
  assert.equal(views[0].hidden, false); assert.equal(views[1].hidden, true);
  markers.listeners.click(); assert(classes.has('atlas-markers-visible'));
  marker.listeners.click(); assert.equal(description.textContent, 'Testmerkmal');
  zoom.listeners.click(); assert(classes.has('atlas-zoomed'));
  buttons[1].listeners.click(); assert.equal(views[1].hidden, false); assert.equal(views[0].hidden, true);
  assert.equal(zoom.attributes['aria-pressed'], 'false'); assert.equal(viewport.scrollLeft, 0);
});

test('Atlaskartensuche erkennt Synonyme und blendet ausschließlich nicht passende Karten aus', () => {
  const tools = element(); const search = {...element(),
    /** Liefert den im Test relevanten Vorfahren des Ereignisziels. */
    closest: () => tools}; const count = element();
  const cards = ['Rottweiler Metzgerhund','Mastín Español'].map(name => ({...element(), dataset: {atlasCard: name}, hidden: false}));
  const document = {/** Löst den im Test benötigten Selektor ohne Browser auf. */
    querySelector: key => key === '[data-atlas-search]' ? search : count,
    /** Beschränkt die Treffermenge auf den nachgebildeten DOM-Ausschnitt. */
    querySelectorAll: () => cards};
  vm.runInNewContext(read('scripts/atlas/overview.js'), {document});
  search.value = 'mastin espanol'; search.listeners.input(); assert.equal(cards[0].hidden, true); assert.equal(cards[1].hidden, false);
  search.value = 'Metzgerhund'; search.listeners.input(); assert.equal(cards[0].hidden, false); assert.equal(cards[1].hidden, true);
  search.value = ''; search.listeners.input(); assert(cards.every(card => !card.hidden));
  assert.equal(count.textContent, '2 Rasseprofile');
});


test('Vergleichsprofil verwendet eine einheitliche fünfstufige Skala mit belegten Einzelwerten', () => {
  const schema = JSON.parse(read('docs/atlas/ratings.json'));
  assert.equal(schema.version, profile.ratings.version);
  assert.equal(schema.levels.length, 5);
  assert.equal(schema.metrics.length, 6);
  assert.equal(new Set(schema.metrics.map(metric => metric.id)).size, schema.metrics.length);
  assert.equal(profile.ratings.status, 'editorial');
  const html = read('hundeatlas/rottweiler.html');
  for (const metric of schema.metrics) {
    assert.equal(metric.anchors.length, 5);
    assert(metric.anchors.every(Boolean));
    const entry = profile.ratings.values[metric.id];
    assert(entry && Number.isInteger(entry.value) && entry.value >= 1 && entry.value <= 5);
    assert(entry.reason && entry.sources.length > 0);
    for (const key of entry.sources) assert.equal(new URL(profile.sources[key]).protocol, 'https:');
    const rating = html.split(`data-rating="${metric.id}"`)[1].split('</div>\n          </div>')[0];
    const track = rating.match(/class="atlas-rating-track"[^>]*>(.*?)<\/div>/)[1];
    assert.equal((track.match(/<span/g) || []).length, 5);
    assert.equal((track.match(/is-filled/g) || []).length, entry.value);
    assert(rating.includes(`${entry.value}/5`));
  }
  assert.match(html, /Redaktionelle Orientierung/);
  assert.doesNotMatch(html, /atlas-rating-source|atlas-rating-method/);
  for (const entry of Object.values(profile.ratings.values)) assert(!html.includes(entry.reason));
});


test('Atlas bleibt allgemein; Rechtsinformationen sind regional und Quellen bleiben intern', () => {
  const overview = read('hundeatlas.html');
  const html = read('hundeatlas/rottweiler.html');
  const main = html.split('<main ')[1].split('</main>')[0];
  assert.doesNotMatch(overview.split('<main ')[1].split('</main>')[0], /NRW|LHundG/);
  assert.doesNotMatch(html.match(/<div class="atlas-profile-heading">.*?<\/div>/s)[0], /NRW|LHundG/);
  assert.match(main, /Haltung in NRW/);
  assert.match(main, /Haltungserlaubnis erforderlich/);
  assert.match(main, /Haltung &amp; Recht in NRW/);
  assert.match(main, /In anderen Regionen können andere Vorschriften gelten/);
  for (const url of Object.values(profile.sources)) assert(!main.includes(url));
});


test('Atlasprofil enthält sieben statische Register und freien Größenbereich für ausgewachsene Hunde', () => {
  const html = read('hundeatlas/rottweiler.html');
  const tabs = html.match(/<nav id="atlasProfileTabs".*?<\/nav>/s)[0];
  const targets = [...tabs.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
  const panels = [...html.matchAll(/<section id="([^"]+)"[^>]*data-atlasprofile-chapter[^>]*>/g)].map(match => match[1]);
  assert.equal(targets.length, 7);
  assert.deepEqual(targets, panels);
  assert.match(html, /id="atlasDog"[^>]*min="13" max="110"/);
  assert.match(html, /href="#recht" data-chapter-link="atlasProfile"/);
  for (const name of ['human', 'dog']) {
    const path = `assets/atlas/size-${name}.webp`;
    assert(html.includes(`<image href="../${path}?v=5"`));
    assert(existsSync(resolve(projectRoot, path)));
    assert(read('deployment/deploy-lhundg-server.sh').includes(`'${path}'`));
  }
});


test('Neue Atlasprofile sind vollständig, regional korrekt verlinkt und im Deployment enthalten', () => {
  const pool = canonicalPool();
  for (const { id: slug, legalClass: legal } of phase.filter(entry => entry.status === 'prototype')) {
    const breed = JSON.parse(read(`docs/atlas/${slug}.json`));
    const page = `hundeatlas/${slug}.html`;
    const html = read(page);
    if (legal != null) assert.equal(breed.law.class, legal);
    else assert([null, '11'].includes(breed.law.class));
    assert(phase.some(entry => entry.id === slug && entry.status === 'prototype' && entry.legalClass === legal));
    assert.match(html, /id="atlasDog"[^>]*min="13" max="110"/);
    assert(html.includes('class="action-link" href="../lernen.html?mode=all'));
    assert(!html.includes('null kg'));
    for (const [id] of breed.questions) assert(pool.has(id));
    assert.deepEqual(breed.images.views.map(view => view.id), ['side','front','rear']);
    for (const view of breed.images.views) {
      assert(view.markers.length > 0);
      for (const suffix of ['', '-small']) {
        const path = `assets/atlas/${slug}-${view.id}${suffix}.webp`;
        assert(existsSync(resolve(projectRoot, path)));
        assert(read('deployment/deploy-lhundg-server.sh').includes(`'${path}'`));
      }
      for (const [name,text,x,y] of view.markers) assert(name && text && x > 0 && x < 100 && y > 0 && y < 100);
    }
    assert.equal(Object.keys(breed.ratings.values).length, 6);
    for (const url of Object.values(breed.sources)) assert(!html.includes(url));
    for (const entry of Object.values(breed.ratings.values)) {
      assert(entry.value >= 1 && entry.value <= 5 && entry.reason);
      for (const key of entry.sources) assert.equal(new URL(breed.sources[key]).protocol, 'https:');
    }
    assert(read('sitemap.xml').includes(page));
    assert.match(read('deployment/deploy-lhundg-local.cmd'), /hundeatlas\.html hundeatlas /);
    assert(read('deployment/deploy-lhundg-server.sh').includes(page));
  }
});


test('Alltagshinweise sind vollständig, intern belegt und im bestehenden Haltungsregister sichtbar', () => {
  for (const { id: slug } of phase.filter(entry => entry.status === 'prototype')) {
    const breed = JSON.parse(read(`docs/atlas/${slug}.json`));
    const html = read(`hundeatlas/${slug}.html`);
    const care = html.split('<section id="haltung"')[1].split('<section id="gesundheit"')[0];
    assert.match(care, /Alltag &amp; Ausstattung/);
    assert.deepEqual(Object.keys(breed.everyday), ['coat', 'cold', 'heat', 'equipment']);
    for (const entry of Object.values(breed.everyday)) {
      assert(entry.text && entry.sources.length);
      assert(care.includes(entry.text));
      for (const key of entry.sources) {
        const source = breed.sources[key];
        assert.equal(new URL(source).protocol, 'https:');
        assert(!care.includes(source));
      }
    }
    assert.match(care, /Temperaturangaben sind keine festen Grenzen/);
  }
});

test('Atlas unterstützt nicht FCI-anerkannte Rassen und gemeinsame Orientierungsmaße ohne Scheingenauigkeit', () => {
  const overview = read('hundeatlas.html');
  assert.match(overview, /35 Rasseprofile/);
  assert.equal(phase.filter(entry => entry.legalClass === '3' && entry.status === 'prototype').length, 4);
  assert.equal(phase.filter(entry => entry.legalClass === '10' && entry.status === 'prototype').length, 10);
  for (const slug of ['american-pit-bull-terrier', 'american-bulldog', 'alano']) {
    const breed = JSON.parse(read(`docs/atlas/${slug}.json`));
    const html = read(`hundeatlas/${slug}.html`);
    assert.equal(breed.fci, null);
    assert.equal(breed.registry, slug === 'alano' ? 'RSCE 406' : 'UKC');
    assert.match(html, /FCI-Anerkennung<\/dt><dd>Nicht anerkannt/);
    assert.match(html, /Standard<\/dt><dd>(UKC|RSCE 406)/);
    assert.match(html, /Mitte der angegebenen Orientierungsspanne/);
    assert.doesNotMatch(html, /FCI-Größenspanne|FCI null|FCI undefined/);
  }
  const bull = read('hundeatlas/bullterrier.html');
  assert.match(bull, /Typische Maße<\/dt>/);
  assert.match(bull, /keine Größen- oder Gewichtsgrenzen/);
  assert.equal((bull.match(/data-size-sex=/g) || []).length, 1);
  assert.match(bull, /Typische Größe<\/button>/);
  assert.doesNotMatch(bull, /FCI-Größenspanne|<dt>Rüde<\/dt>|<dt>Hündin<\/dt>/);
});


test('Offene Maßangaben werden als Mindesthöhen und Mindestgewichte ohne erfundene Obergrenze dargestellt', () => {
  for (const [slug, male, female] of [['mastiff', 76, 70], ['mastin-espanol', 77, 72], ['tosa-inu', 60, 55]]) {
    const breed = JSON.parse(read(`docs/atlas/${slug}.json`));
    const html = read(`hundeatlas/${slug}.html`);
    for (const [sex, height] of [['male', male], ['female', female]]) {
      assert.equal(breed.measurements[sex].maxCm, null);
      assert.equal(breed.measurements[sex].minCm, height);
      assert(html.includes(`<dd>ab ${height} cm`));
      assert(html.includes(`data-size-sex="${height}"`));
    }
    assert.match(html, /Voreinstellung: angegebene Mindesthöhe/);
    assert.doesNotMatch(html, /null cm|NaN|null kg/);
    if (slug !== 'mastiff') assert.match(html, /Gewicht \(Orientierung\)/);
  }
  const fila = read('hundeatlas/fila-brasileiro.html');
  assert.match(fila, /mind. 50 kg/);
  assert.match(fila, /mind. 40 kg/);
});

test('Alle 35 Rassen sind verfügbar; für nicht genannte Rassen gilt § 11 nur bei Erreichen der Maße', () => {
  assert.equal(phase.filter(entry => entry.status === 'prototype').length, 35);
  for (const slug of ['beagle', 'englische-bulldogge', 'cane-corso-italiano', 'deutscher-schaferhund', 'kangal']) {
    const html = read(`hundeatlas/${slug}.html`);
    assert.match(html, /§ 11 · Große Hunde/);
    assert.match(html, /mindestens 40 cm oder ein Gewicht von mindestens 20 kg/);
    assert.doesNotMatch(html, /§ 11 · Gefährliche Hunde/);
  }
  for (const slug of ['chihuahua', 'mops', 'dackel', 'west-highland-white-terrier']) {
    const html = read(`hundeatlas/${slug}.html`);
    assert.match(html, /atlas-legal-tag">Allgemeine Pflichten/);
    assert.doesNotMatch(html, /§ null/);
  }
  const chihuahua = read('hundeatlas/chihuahua.html');
  assert.match(chihuahua, /13–20 cm/);
  assert.match(chihuahua, /id="atlasDog"[^>]*min="13" max="110"/);
  assert.match(read('hundeatlas/gordon-setter.html'), /<dd>66 cm · ca. 29,5 kg<\/dd>/);
  assert.doesNotMatch(read('hundeatlas/gordon-setter.html'), /66–66 cm/);
});


test('Profil-Migration ist vollständig und behält eindeutige öffentliche Adressen', () => {
  const overview = read('hundeatlas.html');
  const sitemap = read('sitemap.xml');
  const redirects = read('.htaccess');
  assert.match(redirects, /RewriteCond %1hundeatlas\/\$1\.html -f/);
  assert(redirects.includes('RewriteRule ^hundeatlas-([a-z0-9-]+)\\.html$ hundeatlas/$1.html [R=301,L]'));
  for (const { id } of phase.filter(entry => entry.status === 'prototype')) {
    const page = `hundeatlas/${id}.html`;
    const url = `https://hunde-sachkundetrainer.de/nrw/${page}`;
    const html = read(page);
    assert(!existsSync(resolve(projectRoot, `hundeatlas-${id}.html`)), id);
    assert(overview.includes(`href="${page}"`), id);
    assert(html.includes(`rel="canonical" href="${url}"`), id);
    assert(html.includes(`property="og:url" content="${url}"`), id);
    assert(sitemap.includes(`<loc>${url}</loc>`), id);
    assert(html.includes('href="../hundeatlas.html"'), id);
  }
  assert(!/\/nrw\/hundeatlas-[a-z0-9-]+\.html/.test(sitemap));
});

test('Vergleich übernimmt die sechs Skalen und Höhenvorgaben jedes veröffentlichten Profils', () => {
  const scope = {window: {}};
  vm.runInNewContext(read('scripts/atlas/scales.js'), scope);
  const {labels, dogs} = scope.window.LHUNDG_SCALES;
  const schema = JSON.parse(read('docs/atlas/ratings.json'));
  assert.deepEqual([...labels], schema.metrics.map(metric => metric.label));
  assert.equal(new Set(dogs.map(dog => dog.slug)).size, dogs.length);
  assert.equal(dogs.length, 35);
  const overview = read('hundeatlas.html');
  for (const dog of dogs) {
    const source = JSON.parse(read('docs/atlas/' + dog.slug + '.json'));
    const html = read('hundeatlas/' + dog.slug + '.html');
    assert.deepEqual([...dog.values], schema.metrics.map(metric => source.ratings?.values?.[metric.id]?.value ?? null));
    for (const page of [html,overview]) assert.ok(page.includes('data-compare="' + dog.slug + '"'));
    const {male, female} = source.measurements;
    const heights = (source.sharedMeasurements ? [male] : [male,female]).map(sex =>
      Math.round((sex.minCm + (sex.maxCm ?? sex.minCm)) / 2));
    assert.deepEqual([...html.matchAll(/data-size-sex="([0-9]+)"/g)].map(match => Number(match[1])), heights);
    assert.ok(html.includes('data-size-output for="atlasDog">' + heights[0] + ' cm'));
  }
});
