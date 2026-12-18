/* Gemeinsame Bereiche vor der Auslieferung einbetten.
   Nach Vorlagenänderungen: node scripts/render-layout.mjs && node scripts/generate-atlas.mjs */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projectRoot } from './config.mjs';

/** Liest eine Projektdatei unabhängig vom Arbeitsverzeichnis. */
const read = (path) => readFileSync(resolve(projectRoot, path), 'utf8').replace(/\r\n/g, '\n');
/** Liest den gemeinsamen Seitenbaustein vor dem Einbetten. */
const fragment = (name) =>
  read('templates/site-' + name + '.html')
    .trim()
    .replace(/^<[^>]+>|<\/\w+>$/g, '');
const settings = read('scripts/ui/include.js').split('const headerSettings = `')[1].split('`;')[0];
const support = settings.match(/<button[\s\S]+?<\/button>/)[0];
const display = settings.match(/<div class="header-display-tools"[\s\S]*?<\/div>/)[0];
const tools = settings.match(/<div class="header-learning-tools"[\s\S]*?<\/div>/)[0];
const menu =
  '<button type="button" class="icon-button header-menu-toggle" aria-label="Menü öffnen" aria-haspopup="dialog" aria-expanded="false">☰</button>';

/** Übernimmt nur auf der Trainerseite die dort bereits konfigurierte Werkzeuggruppe. */
function learningTools(page, original) {
  let local = tools;
  if (page === 'lernen.html') {
    local = original
      .match(/<div class="header-(?:learning-)?tools" role="group"[\s\S]*?<\/div>/)[0]
      .replace('class="header-tools"', 'class="header-learning-tools"');
    if (!local.includes('id="reset"')) throw Error('Traineraktionen fehlen');
  }
  return local;
}

/** Ergänzt die Navigationsmarkierung vor dem Umbasieren der relativen Pfade. */
function headerContent(content, local, current, nested) {
  const controls =
    '<div class="header-tools header-actions"><div class="header-utilities">' +
    support +
    '</div>' +
    local +
    display +
    '</div>';
  return content
    .replace('<div class="header-tools header-actions"></div>', menu + controls)
    .replace(/<nav class="header-nav"[\s\S]*?<\/nav>/,
      /** Markiert nur Links innerhalb der Hauptnavigation. */
      (nav) =>
        nav.replace(/<a href="([^"]+)"/g,
          /** Vergleicht Ziele unabhängig vom Kapitelanker. */
          (link, path) =>
            path.split('#')[0] === current
              ? link + ' aria-current="' + (nested ? 'location' : 'page') + '"'
              : link
        )
    );
}

/** Setzt Kopf und Fuß direkt ins HTML und erhält die Werkzeuge der Lernseite. */
export function renderLayout(source, page) {
  const nested = page.includes('/');
  const current = nested ? 'hundeatlas.html' : page === 'index.html' ? './' : page;
  /** Passt relative Ziele auf verschachtelten Atlasseiten an. */
  const rebase = (html) => (nested ? html.replace(/(href|src)="(?![a-z]+:|#|\/)/gi, '$1="../') : html);
  return source.replace(
    /<(header|footer) class="site-(header|footer) wrap" data-layout-src="[^"]+"[^>]*>[\s\S]*?<\/\1>/g,
    /** Ersetzt das Fragment und erhält die Attribute des äußeren Elements. */
    (original) => {
      const tag = original.startsWith('<header') ? 'header' : 'footer';
      const start =
        original.slice(0, original.indexOf('>')).replace(/ data-embedded/g, '') + ' data-embedded>';
      let content = fragment(tag);
      if (tag === 'header') content = headerContent(content, learningTools(page, original), current, nested);
      return start + rebase(content) + '</' + tag + '>';
    }
  );
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const page of readdirSync(projectRoot).filter((n) => n.endsWith('.html') && n !== 'hundeatlas.html')) {
    writeFileSync(resolve(projectRoot, page), renderLayout(read(page), page));
  }
}
