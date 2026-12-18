/* Vergleich der redaktionellen Skalen des Hundeatlas. */
(() => {
  'use strict';
  const data = window.LHUNDG_SCALES;
  if (!data) return;
  const { dogs, labels } = data;
  const find = slug => dogs.find(dog => dog.slug === slug);
  const key = 'lhundg-atlas-comparison';
  const root = document.documentElement.dataset.siteRoot || '';
  const normalize = s => s.toLocaleLowerCase('de').normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[^a-z0-9ß]/g,'');
  let chosen = [];
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    if (Array.isArray(saved)) chosen = [...new Set(saved)].filter(find).slice(0,3);
  } catch { /* Auch ohne Speicher vergleichbar. */ }
  function el(parent, tag, text='', cls='') {
    const item = document.createElement(tag);
    if (cls) item.className = cls;
    item.textContent = text;
    if (tag === 'button') item.type = 'button';
    parent.append(item);
    return item;
  }
  function photo(parent,dog) {
    const img = el(parent,'img');
    img.alt = '';
    img.src = root + 'assets/atlas/' + dog.slug + '-side-small.webp';
  }
  const dialog = el(document.body,'dialog');
  dialog.id = 'atlas-compare';
  dialog.setAttribute('aria-labelledby','compare-title');
  const head = el(dialog,'header');
  const title = el(head,'h2','Rassenvergleich');
  title.id = 'compare-title';
  title.tabIndex = -1;
  const close = el(head,'button','×','compare-close');
  close.setAttribute('aria-label','Vergleich schließen');
  close.onclick = () => dialog.close();
  const body = el(dialog,'div','','compare-body');
  function save() {
    try { sessionStorage.setItem(key,JSON.stringify(chosen)); } catch { /* Nur im Speicher. */ }
    const button = document.querySelector('.compare-directory');
    if (button) button.textContent = chosen.length ? 'Vergleich öffnen · ' + chosen.length + '/3' : 'Rassen vergleichen';
  }
  function reveal() {
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    body.getAnimations().forEach(animation => animation.cancel());
    body.animate([{opacity:.74,translate:'0 4px'}, {opacity:1,translate:'0 0'}],
      {duration:165,easing:'ease-out'});
  }
  function picker(index) {
    body.replaceChildren();
    title.textContent = 'Rasse auswählen';
    const bar = el(body,'div','','compare-search');
    const search = el(bar,'input');
    search.type = 'search';
    search.placeholder = 'Name oder Synonym';
    search.setAttribute('aria-label','Rasse suchen');
    if (chosen.length) el(bar,'button','Zurück').onclick = () => render();
    const list = el(body,'div','','compare-list');
    const empty = el(body,'p','Keine passende Rasse gefunden.');
    empty.setAttribute('role','status');
    const options = dogs.filter(dog => !chosen.includes(dog.slug)).map(dog => {
      const button = el(list,'button');
      photo(button,dog);
      el(button,'span',dog.name);
      button.onclick = () => {
        chosen[index] = dog.slug;
        save();
        render();
      };
      return { button, terms: normalize([dog.name,...dog.aliases].join(' ')) };
    });
    function filter() {
      const q = normalize(search.value);
      for (const option of options) option.button.hidden = !option.terms.includes(q);
      empty.hidden = options.some(option => !option.button.hidden);
    }
    search.oninput = filter;
    filter();
    dialog.scrollTop = 0;
    search.focus({preventScroll:true});
    reveal();
  }
  function render(suggestion) {
    if (!chosen.length) return picker(0);
    body.replaceChildren();
    title.textContent = 'Rassenvergleich';
    const full = !!suggestion && chosen.length === 3 && !chosen.includes(suggestion);
    const reference = find(chosen[0]);
    const intro = full ? 'Welche Rasse soll ' + find(suggestion).name + ' ersetzen?' :
      '1 = sehr gering · 5 = sehr hoch. Individuelle Hunde können abweichen.';
    el(body,'p',intro,'compare-info');
    if (!full && chosen.length > 1) {
      const legend = el(body,'div','','compare-key');
      el(legend,'strong','Verglichen mit ' + reference.name);
      el(legend,'span','+ höher','delta up');
      el(legend,'span','− niedriger','delta down');
      el(legend,'span','= gleich','delta same');
    }
    const slots = el(body,'div','','compare-columns compare-slots');
    for (const [i,slug] of chosen.entries()) {
      const dog = find(slug);
      const slot = el(slots,'div','','compare-slot');
      const change = el(slot,'button','','compare-change');
      change.setAttribute('aria-label',dog.name + (full ? ' durch ' + find(suggestion).name + ' ersetzen' : ' wechseln'));
      photo(change,dog);
      el(change,'strong',dog.name);
      el(change,'span',full ? 'Ersetzen' : 'Wechseln');
      change.onclick = () => {
        if (!full) return picker(i);
        chosen[i] = suggestion;
        save();
        render();
      };
      if (!full && chosen.length > 1) {
        if (i === 0) {
          el(slot,'strong','Referenz','compare-base');
        } else {
          const promote = el(slot,'button','Als Referenz','compare-promote');
          promote.setAttribute('aria-label',dog.name + ' als Referenz verwenden');
          promote.onclick = () => {
            [chosen[0],chosen[i]] = [chosen[i],chosen[0]];
            save();
            render();
          };
        }
      }
      const remove = el(slot,'button','×','compare-remove');
      remove.setAttribute('aria-label',dog.name + ' entfernen');
      remove.onclick = () => { chosen.splice(i,1); save(); render(); };
    }
    if (chosen.length < 3) {
      const add = el(slots,'button','','compare-add');
      el(add,'span','+');
      el(add,'strong','Rasse hinzufügen');
      add.onclick = () => picker(chosen.length);
    }
    for (const [idx,label] of labels.entries()) {
      const row = el(body,'section','','compare-row');
      el(row,'h3',label);
      const columns = el(row,'div','','compare-columns');
      for (const slug of chosen) {
        const dog = find(slug);
        const value = dog.values[idx];
        const cell = el(columns,'div','','compare-cell');
        el(cell,'span',dog.name + ' · ','visually-hidden');
        const track = el(cell,'div','','compare-track');
        track.setAttribute('aria-hidden','true');
        const base = reference.values[idx];
        const diff = dog === reference || value == null || base == null ? null : value - base;
        for (let i=1; i<=5; i++) {
          const mark = el(track,'span');
          if (value != null && i <= value) mark.className = 'filled';
          if (diff > 0 && i > base && i <= value) mark.className = 'added';
          if (diff < 0 && i > value && i <= base) mark.className = 'missing';
        }
        const score = el(cell,'div','','compare-score');
        el(score,'strong',value == null ? 'Nicht erfasst' : value + '/5');
        if (diff !== null) {
          const sign = diff > 0 ? '+' : diff < 0 ? '−' : '';
          const label = diff === 0 ? '=' : sign + Math.abs(diff);
          const badge = el(score,'span',label,'delta ' + (diff > 0 ? 'up' : diff < 0 ? 'down' : 'same'));
          badge.setAttribute('aria-hidden','true');
          const detail = diff === 0 ? 'gleich' : Math.abs(diff) + (Math.abs(diff) === 1 ? ' Stufe ' : ' Stufen ') + (diff > 0 ? 'höher' : 'niedriger');
          el(score,'span',', ' + detail + ' im Vergleich zu ' + reference.name,'visually-hidden');
        }
      }
    }
    dialog.scrollTop = 0;
    title.focus({preventScroll:true});
    reveal();
  }
  for (const button of document.querySelectorAll('[data-compare]')) {
    button.hidden = false;
    button.addEventListener('click',() => {
      const slug = button.dataset.compare;
      if (find(slug) && !chosen.includes(slug) && chosen.length < 3) chosen.push(slug);
      save();
      dialog.showModal();
      render(slug);
    });
  }
  save();
})();
