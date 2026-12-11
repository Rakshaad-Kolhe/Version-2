import { DIVISIONS, PRODUCTS, AWARDS, DOCS, CONTACT } from './data.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
root.classList.add('js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const div = Object.fromEntries(DIVISIONS.map((d, i) => [d.id, { ...d, i }]));
const gsap = window.gsap;
$('#yr').textContent = new Date().getFullYear();
$$('[data-count]').forEach(el => { el.textContent = PRODUCTS.length; });

/* ───────── Shared: specimen dish markup (client photo, cropped to the real powder) ───────── */
function dish(p, size = '') {
  const d = div[p.div];
  const vars = `--p1:${d.powder[0]};--p2:${d.powder[1]}`;
  if (!p.img) return `<span class="dish is-empty${size}" style="${vars}" aria-hidden="true"></span>`;
  const at = p.at ? ` style="left:${p.at[0]}%;top:${p.at[1]}%"` : '';
  return `<span class="dish${size}"${p.crop ? ` data-crop="${p.crop}"` : ''} style="${vars}"><img src="${p.img}"${at} alt="${esc(p.name)} — sample from Chaitanya’s product photo" loading="lazy" decoding="async" onerror="const s=this.parentNode;s.classList.add('is-empty');this.remove()"></span>`;
}

/* ───────── Bar, menu ───────── */
const bar = $('.bar'), menu = $('#menu'), menuBtn = $('.bar-menu');
let lastY = scrollY;
addEventListener('scroll', () => {
  const y = scrollY;
  bar.classList.toggle('is-scrolled', y > 30);
  bar.classList.toggle('is-hidden', y > lastY && y > 500 && !menu.classList.contains('is-open'));
  lastY = y;
}, { passive: true });

function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  $('.bar-menu-label').textContent = open ? 'Close' : 'Menu';
  root.classList.toggle('menu-open', open);
  $('#main').inert = open; $('.foot').inert = open;
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); setTimeout(() => $('#menu a').focus(), reduced ? 0 : 350); }
  else { menu.classList.remove('is-open'); setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, reduced ? 0 : 800); }
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); } });

/* ───────── Chapters ───────── */
$('#chList').innerHTML = DIVISIONS.map((d) => {
  const items = PRODUCTS.filter(p => p.div === d.id);
  const feat = d.feature.map(id => items.find(p => p.id === id)).filter(Boolean);
  return `<article class="ch" data-div="${d.id}" aria-labelledby="ch-${d.id}">
    <div class="ch-in">
      <h3 class="ch-name" id="ch-${d.id}">${esc(d.name)}</h3>
      <p class="ch-line">${esc(d.line)}</p>
      <ul class="ch-feature">${feat.map(p => `<li><button data-open="${p.id}">${dish(p)}<b>${esc(p.name)}</b><em>${esc(p.specs[0][1])}</em></button></li>`).join('')}</ul>
      <button class="link-gilt" data-filter="${d.id}">See all ${items.length} in the library</button>
    </div></article>`;
}).join('');
$('#chList').addEventListener('click', (e) => {
  const o = e.target.closest('[data-open]'); if (o) return openSheet(o.dataset.open, o, PRODUCTS.filter(p => p.div === PRODUCTS.find(x => x.id === o.dataset.open).div));
  const f = e.target.closest('[data-filter]'); if (f) { setTab(f.dataset.filter); $('#library').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); }
});

/* ───────── Library rail ───────── */
let tab = 'all', q = '', shown = PRODUCTS;
const tabs = $('#tabs'), rail = $('#rail');
tabs.innerHTML = `<button class="tab" role="tab" aria-selected="true" data-tab="all">All</button>` +
  DIVISIONS.map(d => `<button class="tab" role="tab" aria-selected="false" tabindex="-1" data-tab="${d.id}" style="--p1:${d.powder[0]}"><i aria-hidden="true"></i>${esc(d.short)}</button>`).join('');
tabs.addEventListener('click', (e) => { const t = e.target.closest('.tab'); if (t) setTab(t.dataset.tab); });
tabs.addEventListener('keydown', (e) => {
  if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  const all = $$('.tab', tabs), i = all.indexOf(document.activeElement), n = all[(i + (e.key === 'ArrowRight' ? 1 : -1) + all.length) % all.length];
  n.focus(); setTab(n.dataset.tab);
});
$('#find').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); renderRail(); });
function setTab(t) {
  tab = t;
  $$('.tab', tabs).forEach(b => { const on = b.dataset.tab === t; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
  renderRail();
}
function renderRail() {
  shown = PRODUCTS.filter(p => (tab === 'all' || p.div === tab) &&
    (!q || [p.name, p.summary, p.specs.flat().join(' '), p.uses.join(' '), div[p.div].name].join(' ').toLowerCase().includes(q)));
  rail.innerHTML = shown.map((p, i) => {
    const d = div[p.div];
    return `<li class="spec${reduced ? '' : ' is-in'}" style="--p1:${d.powder[0]};animation-delay:${Math.min(i, 8) * 60}ms">
      <button data-id="${p.id}" aria-haspopup="dialog"><span class="spec-plate">${dish(p)}</span>
      <span class="spec-name">${esc(p.name)}</span><span class="spec-div"><i aria-hidden="true"></i>${esc(d.name)}</span></button></li>`;
  }).join('');
  rail.scrollLeft = 0;
  $('#railEmpty').hidden = shown.length > 0;
  $('#railCount').textContent = `${shown.length} ingredient${shown.length === 1 ? '' : 's'}` + (tab !== 'all' ? ` in ${div[tab].name}` : '') + (q ? ` matching “${q}”` : '');
  updateRailBtns();
}
const updateRailBtns = () => {
  $('#railPrev').disabled = rail.scrollLeft < 8;
  $('#railNext').disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8;
};
rail.addEventListener('scroll', updateRailBtns, { passive: true });
addEventListener('resize', updateRailBtns);
$('#railPrev').addEventListener('click', () => rail.scrollBy({ left: -rail.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' }));
$('#railNext').addEventListener('click', () => rail.scrollBy({ left: rail.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' }));
rail.addEventListener('click', (e) => { const b = e.target.closest('button[data-id]'); if (b && !rail.dataset.dragged) openSheet(b.dataset.id, b, shown); });
// drag-to-scroll with a mouse (touch already scrolls natively)
let drag = null;
rail.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, left: rail.scrollLeft, moved: false }; });
addEventListener('pointermove', (e) => {
  if (!drag) return; const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 6 && !drag.moved) { drag.moved = true; rail.classList.add('is-dragging'); }
  if (drag.moved) rail.scrollLeft = drag.left - dx;
});
addEventListener('pointerup', () => {
  if (!drag) return;
  if (drag.moved) { rail.dataset.dragged = '1'; setTimeout(() => delete rail.dataset.dragged, 50); }
  rail.classList.remove('is-dragging'); drag = null;
});
renderRail();

/* ───────── Product sheet ───────── */
const sheet = $('#sheet');
let sheetList = PRODUCTS, sheetIdx = 0, opener = null;
function fillSheet(p) {
  const d = div[p.div];
  sheet.style.setProperty('--p1', d.powder[0]);
  $('#shVisual').innerHTML = dish(p);
  $('#shDiv').innerHTML = `<i aria-hidden="true"></i>${esc(d.name)}`;
  $('#sh-name').textContent = p.name;
  $('#shSum').textContent = p.summary;
  $('#shSpecs').innerHTML = p.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
  $('#shUses').innerHTML = p.uses.map(u => `<li>${esc(u)}</li>`).join('');
  $('#shPrev').hidden = $('#shNext').hidden = sheetList.length < 2;
  $('.sh-body').scrollTop = 0; sheet.scrollTop = 0;
}
function openSheet(id, from, list) {
  sheetList = list && list.length ? list : PRODUCTS;
  sheetIdx = Math.max(0, sheetList.findIndex(p => p.id === id));
  opener = from;
  if (from) { const r = from.getBoundingClientRect(); sheet.style.setProperty('--ox', `${r.left + r.width / 2}px`); sheet.style.setProperty('--oy', `${r.top + r.height / 2}px`); }
  fillSheet(sheetList[sheetIdx]);
  sheet.showModal(); document.body.style.overflow = 'hidden';
  $('#shClose').focus();
}
const step = (n) => { sheetIdx = (sheetIdx + n + sheetList.length) % sheetList.length; fillSheet(sheetList[sheetIdx]); };
$('#shPrev').addEventListener('click', () => step(-1));
$('#shNext').addEventListener('click', () => step(1));
sheet.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' && !e.target.closest('input,textarea')) step(1); if (e.key === 'ArrowLeft' && !e.target.closest('input,textarea')) step(-1); });
$('#shClose').addEventListener('click', () => sheet.close());
sheet.addEventListener('close', () => { document.body.style.overflow = ''; opener && opener.isConnected && opener.focus({ preventScroll: true }); });
$('#shEnq').addEventListener('click', (e) => {
  e.preventDefault();
  $('#pick').value = sheetList[sheetIdx].id;
  $$('#docPick input').forEach(i => { i.checked = ['Certificate of Analysis', 'Material Safety Data Sheet'].includes(i.value); });
  sheet.close();
  $('#contact').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  setTimeout(() => $('#form [name=name]').focus({ preventScroll: true }), reduced ? 0 : 900);
});

/* ───────── Quality docs, ledger ───────── */
$('#docs').innerHTML = DOCS.map(([t, s]) => `<li><b>${esc(t)}</b><span>${esc(s)}</span></li>`).join('');
$('[data-all-docs]').addEventListener('click', () => $$('#docPick input').forEach(i => { i.checked = true; }));
$('#ledger').innerHTML = AWARDS.slice().reverse().map(a => {
  const [by, why] = a.from.split(' — ');
  return `<tr><td>${a.year}</td><td>${esc(a.name)}${why ? `<small>${esc(why[0].toUpperCase() + why.slice(1))}</small>` : ''}</td><td>${esc(by)}</td></tr>`;
}).join('');

/* ───────── Enquiry form ───────── */
const pick = $('#pick');
DIVISIONS.forEach(d => { const g = document.createElement('optgroup'); g.label = d.name; PRODUCTS.filter(p => p.div === d.id).forEach(p => g.append(new Option(p.name, p.id))); pick.append(g); });
$('#docPick').innerHTML = DOCS.map(([t]) => `<label><input type="checkbox" name="docs" value="${esc(t)}">${esc(t.replace('Material Safety Data Sheet', 'MSDS').replace('Certificate of Analysis', 'CoA'))}</label>`).join('');
const form = $('#form'), err = $('#formErr');
const openUrl = (u) => (window.__openUrl ? window.__openUrl(u) : (location.href = u));   // single exit point (lets QA observe it)
function compose() {
  const f = new FormData(form), prod = PRODUCTS.find(p => p.id === f.get('product')), docs = f.getAll('docs');
  const opt = (k, l) => (f.get(k) || '').trim() ? `${l}: ${f.get(k).trim()}` : null;
  const lines = [opt('name', 'Name'), opt('company', 'Company'), opt('email', 'Email'), opt('phone', 'Phone'), opt('country', 'Country'),
    `Ingredient: ${prod ? prod.name : 'Not decided'}`, docs.length ? `Documents requested: ${docs.join(', ')}` : null, '', (f.get('msg') || '').trim()].filter(x => x !== null);
  return { subject: `Enquiry: ${prod ? prod.name : 'Chaitanya ingredients'}${(f.get('company') || '').trim() ? ' — ' + f.get('company').trim() : ''}`, body: lines.join('\n') };
}
function validate() {
  let first = null;
  ['name', 'email', 'msg'].forEach(n => {
    const el = form.elements[n], v = el.value.trim();
    const bad = !v || (n === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));
    el.setAttribute('aria-invalid', String(bad)); if (bad && !first) first = el;
  });
  if (first) { err.textContent = 'Add your name, a valid email address and a few words about what you need.'; err.hidden = false; first.focus(); return false; }
  err.hidden = true; return true;
}
form.addEventListener('submit', (e) => {
  e.preventDefault(); if (!validate()) return;
  const { subject, body } = compose();
  openUrl(`mailto:${CONTACT.emailPrimary}?cc=${CONTACT.emailAlt}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
});
form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) e.target.setAttribute('aria-invalid', 'false'); });
$('#wa').addEventListener('click', (e) => {
  const f = new FormData(form); if (!(f.get('msg') || '').trim() && !f.get('product')) return;
  e.preventDefault(); window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(compose().body)}`, '_blank', 'noopener');
});

/* ───────── Night → day, bowl, curtain ───────── */
const NIGHT = [13, 43, 34], DAY = [244, 239, 228];
const story = $('#chapters'), intro = $('.ch-intro'), canvas = $('#gl');
let bowl = null;
try {
  const { createBowl } = await import('./scene.js');
  bowl = createBowl(canvas, { reduced, divisions: DIVISIONS });
} catch (e) { console.warn('3D unavailable:', e); }
if (!bowl) root.classList.add('no-webgl');
// phones: fit the bowl between the hero wordmark and the hero copy
const fitBand = () => {
  if (!bowl) return;
  const wr = $('.hero-word').getBoundingClientRect(), fr = $('.hero-foot').getBoundingClientRect();
  bowl.setBand(wr.bottom + scrollY - 4, fr.top + scrollY - 10);
};
fitBand(); addEventListener('resize', fitBand); document.fonts && document.fonts.ready.then(fitBand);

let activeDiv = 'strata';
function onScroll() {
  const vh = innerHeight;
  const ir = intro.getBoundingClientRect();
  // background: night until the chapter intro rises, day by the time it's a fifth from the top
  const t = Math.min(1, Math.max(0, (vh - ir.top) / (vh * 0.8)));
  const c = NIGHT.map((n, i) => Math.round(n + (DAY[i] - n) * t));
  document.body.style.backgroundColor = `rgb(${c})`;
  document.body.dataset.tone = t > 0.55 ? 'day' : 'night';
  // bowl travels from hero centre to the chapters column
  bowl && bowl.setLayout(Math.min(1, Math.max(0, (vh * 0.95 - ir.top) / (vh * 0.9))));
  // which division is in view
  let current = 'strata';
  for (const ch of $$('.ch')) { const r = ch.getBoundingClientRect(); if (r.top < vh * 0.55 && r.bottom > vh * 0.45) current = ch.dataset.div; }
  if (current !== activeDiv) { activeDiv = current; bowl && bowl.setPowder(current === 'strata' ? 'strata' : div[current].i); }
  // past the chapters: hide and pause the canvas
  const past = story.getBoundingClientRect().bottom < vh * 0.15;
  canvas.classList.toggle('is-off', past); root.classList.toggle('past-story', past);
  bowl && bowl.setVisible(story.getBoundingClientRect().bottom > 0);
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

// one orchestrated load moment: the curtain lifts off the bowl
const curtain = $('.curtain');
const reveal = () => {
  if (!gsap || reduced) { curtain.classList.add('is-gone'); $$('.hero-title, .hero-side').forEach(e => e.style.opacity = 1); return; }
  gsap.timeline({ onComplete: () => curtain.classList.add('is-gone') })
    .to('.curtain-word', { opacity: 1, duration: 0.6, ease: 'power2.out' })
    .to('.curtain-word', { opacity: 0, y: -20, duration: 0.5, ease: 'power2.in' }, '+=0.25')
    .to(curtain, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, '-=0.15')
    .fromTo('.hero-word', { y: 60, opacity: 0 }, { y: 0, opacity: 0.96, duration: 1.4, ease: 'expo.out' }, '-=0.75')
    .fromTo('.hero-title, .hero-side', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.1 }, '-=1.1');
};
(document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]) : Promise.resolve()).then(reveal);
