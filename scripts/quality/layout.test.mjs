/* scripts/quality/layout.test.mjs */

/**
 * @file Regressionstests für die gemeinsamen Layoutvorlagen.
 * @description Prüft Browser-Includes, Navigationsanker, Traineraktionen und zentral gepflegte Fragmente.
 * @author Benjamin Bennewitz [B²]
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { projectRoot } from '../config.mjs';
import { elements } from './markup.mjs';
import { readLayoutFragment } from './layout-includes.mjs';
import { edit, snapshot } from './quality-fixtures.mjs';

const navigationLinks = ['./', 'lernen.html#trainer', 'grundlagen.html', 'gut-zu-wissen.html', 'hundewissen.html', 'hundeatlas.html', 'quellen.html'];

test('Öffentliche Seiten referenzieren gemeinsame Layoutvorlagen und erhalten die Traineraktionen', () => {
  const pages = snapshot(projectRoot);
  for (const [name, html] of pages) {
    const source = html.toString('utf8');
    const tags = elements(source);
    const isWorkspace = name === 'lernen.html';
    const prefix = name.startsWith('hundeatlas/') ? '../' : '';
    assert.equal(tags.find(tag => tag.name === 'html')?.attributes['data-site-root'] || '', prefix, name);
    const headers = tags.filter(tag => tag.name === 'header' && tag.attributes.class === 'site-header wrap');
    const footers = tags.filter(tag => tag.name === 'footer' && tag.attributes.class === 'site-footer wrap');
    assert.equal(headers.length, 1, name);
    assert.match(headers[0].attributes['data-layout-src'].slice(prefix.length), /^templates\/site-header\.html(?:\?v=\d+)?$/, name);
    assert.equal(footers.length, isWorkspace ? 0 : 1, name);
    if (!isWorkspace) {
      assert.match(footers[0].attributes['data-layout-src'].slice(prefix.length), /^templates\/site-footer\.html(?:\?v=\d+)?$/, name);
      const footer = elements(readLayoutFragment(join(projectRoot, name), 'footer'));
      assert.equal(footer[0].name, 'footer', name);
      assert.equal(footer[0].attributes.class, 'site-footer wrap', name);
    }
    const includes = tags.filter(tag => tag.name === 'script' && /^scripts\/ui\/include\.js(?:\?v=\d+)?$/.test((tag.attributes.src ?? '').slice(prefix.length)));
    assert.equal(includes.length, 1, name);
    assert(Object.hasOwn(includes[0].attributes, 'defer'), name);
    assert.doesNotMatch(source, /<!--#(?:include|if|else|endif)\b/, name);

    const header = readLayoutFragment(join(projectRoot, name), 'header');
    const headerTags = elements(header);
    assert.equal(headerTags[0].name, 'header', name);
    assert.equal(headerTags[0].attributes.class, 'site-header wrap', name);
    const nav = header.match(/<nav\b[^>]*class="header-nav"[^>]*>[\s\S]*?<\/nav>/);
    assert(nav, name);
    const links = elements(nav[0]).filter(tag => tag.name === 'a');
    assert.deepEqual(links.map(tag => tag.attributes.href), navigationLinks, name);
    assert(!links.some(tag => Object.hasOwn(tag.attributes, 'aria-current')), name);

    for (const id of ['importTrigger', 'importProgress', 'exportProgress', 'reset', 'previous', 'next']) {
      assert.equal(tags.filter(tag => tag.attributes.id === id).length, isWorkspace ? 1 : 0, `${name}: ${id}`);
    }
    assert.equal(tags.filter(tag => tag.attributes.id === 'geschichte').length, name === 'index.html' || isWorkspace ? 1 : 0, name);
    assert.equal(tags.filter(tag => tag.attributes.class === 'workspace-footer').length, isWorkspace ? 1 : 0, name);
  }
});

test('Eine Änderung an der referenzierten Vorlage wirkt zentral, ohne Root-HTML zu verändern', context => {
  const root = mkdtempSync(join(tmpdir(), 'lhundg-layout-'));
  context.after(() => rmSync(root, { force: true, recursive: true }));
  for (const name of ['index.html', 'quellen.html', 'templates', 'hundeatlas']) {
    cpSync(join(projectRoot, name), join(root, name), { recursive: true });
  }

  const original = snapshot(root);
  edit(root, 'templates/site-footer.html', html => html.replace('Originalquellen</a>', 'Quellen ansehen</a>'));

  for (const name of original.keys()) {
    const file = join(root, name);
    assert.match(readLayoutFragment(file, 'footer'), /Quellen ansehen<\/a>/);
    assert.deepEqual(readFileSync(file), original.get(name));
  }
});


test('Der gemeinsame Header nutzt eine zugängliche Wortmarke, eindeutige Cache-Versionen und einen aktiven Positionsmarker', () => {
  const versions = { character: new Set(), navigation: new Set(), header: new Set(), favicon: new Set() };
  const header = readFileSync(join(projectRoot, 'templates/site-header.html'), 'utf8');
  const brand = header.match(/<a class="brand"[\s\S]*?<\/a>/)?.[0];
  assert(brand);
  assert.match(brand, /href="\.\/" aria-label="Hunde-Sachkundetrainer NRW – Startseite"/);
  assert.match(brand, /<svg[^>]*focusable="false"[^>]*aria-hidden="true"/);
  assert.match(brand, /class="brand-name">Hundesachkunde/);
  assert.match(brand, /class="brand-monogram"/);
  assert.match(brand, /class="brand-accent"/);
  const logoPaths = elements(brand).filter(tag => tag.name === 'path').map(tag => tag.attributes.d);
  const favicon = readFileSync(join(projectRoot, 'favicon.svg'), 'utf8');
  const faviconPaths = elements(favicon).filter(tag => tag.name === 'path').map(tag => tag.attributes.d);
  assert.equal(logoPaths.length, 3);
  assert.deepEqual(faviconPaths, logoPaths);

  const character = readFileSync(join(projectRoot, 'styles/character.css'), 'utf8');
  assert.match(character, /\.header-nav a:is\(\[aria-current=page\], \[aria-current=location\]\)::after\s*\{/);
  assert.match(character, /\.header-nav a:focus-visible\s*\{[^}]*outline: 2px solid var\(--focus\)/);
  assert.match(character, /\.mobile-navigation-overlay \.header-nav a:is\(\[aria-current=page\], \[aria-current=location\]\)::after\s*\{[^}]*width: 3px/);

  for (const [name, html] of snapshot(projectRoot)) {
    const source = html.toString('utf8');
    for (const style of ['character', 'navigation']) {
      const match = source.match(new RegExp(`styles/${style}\\.css\\?v=(\\d+)"`));
      assert(match, name);
      versions[style].add(match[1]);
    }
    const match = source.match(/templates\/site-header\.html\?v=(\d+)"/);
    assert(match, name);
    versions.header.add(match[1]);
    for (const extension of ['svg', 'png', 'ico']) {
      const icon = source.match(new RegExp(`favicon\\.${extension}\\?v=(\\d+)"`));
      assert(icon, name);
      versions.favicon.add(icon[1]);
    }
  }
  for (const [name, values] of Object.entries(versions)) {
    assert.equal(values.size, 1, `Uneinheitliche Cache-Version: ${name}`);
  }
});
