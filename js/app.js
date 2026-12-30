/* Truffelstunter — gedeelde site-logica
   - kop en voet van elke pagina
   - leeftijdscheck 18+
   - productkaarten en productvenster
   - winkelwagen (opgeslagen in de browser) met overdracht naar Mellogrow */
{
  const P = window.TS_PARTNER;
  const PRODUCTS = window.TS_PRODUCTS || [];
  const LEVELS = window.TS_LEVELS || [];
  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const eur = n => '€ ' + n.toFixed(2).replace('.', ',');
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch { return d } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* geen opslag beschikbaar */ } }
  };

  /* ---------- partnerlinks ---------- */
  const withParams = (url, campaign) => {
    const u = new URL(url, P.base);
    const utm = new URLSearchParams(P.utm);
    if (campaign) utm.set('utm_campaign', campaign);
    utm.forEach((v, k) => u.searchParams.set(k, v));
    if (P.ref) u.searchParams.set('ref', P.ref);
    return u.toString();
  };
  const partnerLink = (path = '/', campaign) => withParams(path, campaign);
  const productLink = p => {
    if (p.partnerUrl) return withParams(p.partnerUrl, 'product');
    return withParams(P.searchPath.replace('{q}', encodeURIComponent(p.name)), 'product');
  };
  const decoratePartnerLinks = (root = document) => {
    $$('a[data-partner]', root).forEach(a => {
      let path = a.dataset.partner || '/';
      if (path === '@cart') path = P.cartPath;
      else if (path === '@contact') path = P.contactPath;
      else if (path.startsWith('@page:')) path = (P.pages || {})[path.slice(6)] || '/';
      else if (path.startsWith('@search:')) path = P.searchPath.replace('{q}', encodeURIComponent(path.slice(8)));
      a.href = partnerLink(path, a.dataset.campaign || 'link');
      a.target = '_blank';
      a.rel = 'noopener sponsored';
    });
  };

  /* ---------- illustraties ---------- */
  const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const blob = (cx, cy, rx, ry, seed, n = 36) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const t = 2 * Math.PI * i / n;
      const r = 1 + .08 * Math.sin(5 * t + seed) + .045 * Math.sin(9 * t + 1.7 + seed) + .025 * Math.sin(13 * t + seed * 2);
      pts.push([cx + rx * r * Math.cos(t), cy + ry * r * Math.sin(t)]);
    }
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return d + 'Z';
  };
  let uid = 0;
  const nugget = (cx, cy, rx, ry, seed, face) => {
    const id = 'n' + (++uid);
    const d = blob(cx, cy, rx, ry, seed);
    const f = face ? `
      <ellipse cx="${cx - rx * .25}" cy="${cy - ry * .02}" rx="${rx * .13}" ry="${ry * .19}" fill="#fff"/>
      <ellipse cx="${cx + rx * .25}" cy="${cy - ry * .02}" rx="${rx * .13}" ry="${ry * .19}" fill="#fff"/>
      <circle cx="${cx - rx * .22}" cy="${cy + ry * .04}" r="${rx * .075}" fill="#241332"/>
      <circle cx="${cx + rx * .28}" cy="${cy + ry * .04}" r="${rx * .075}" fill="#241332"/>
      <path d="M${cx - rx * .2},${cy + ry * .34}q${rx * .2},${ry * .2} ${rx * .4},0" fill="none" stroke="#241332" stroke-width="${rx * .06}" stroke-linecap="round"/>
      <ellipse cx="${cx - rx * .48}" cy="${cy + ry * .28}" rx="${rx * .1}" ry="${ry * .07}" fill="#ff3d8b" opacity=".7"/>
      <ellipse cx="${cx + rx * .48}" cy="${cy + ry * .28}" rx="${rx * .1}" ry="${ry * .07}" fill="#ff3d8b" opacity=".7"/>` : '';
    return `<ellipse cx="${cx + rx * .08}" cy="${cy + ry * 1.02}" rx="${rx * .95}" ry="${ry * .18}" fill="#241332" opacity=".22"/>
      <clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#7a4a2a"/>
      <g clip-path="url(#${id})"><ellipse cx="${cx + rx * .45}" cy="${cy + ry * .8}" rx="${rx * 1.2}" ry="${ry * .8}" fill="#55301b"/>
      <ellipse cx="${cx - rx * .4}" cy="${cy - ry * .72}" rx="${rx * .62}" ry="${ry * .34}" fill="#b8835a" opacity=".9"/>
      <circle cx="${cx - rx * .62}" cy="${cy + ry * .15}" r="${rx * .06}" fill="#55301b"/><circle cx="${cx + rx * .6}" cy="${cy - ry * .3}" r="${rx * .05}" fill="#55301b"/>
      <circle cx="${cx + rx * .15}" cy="${cy - ry * .62}" r="${rx * .04}" fill="#55301b"/></g>${f}`;
  };
  const sparkle = (x, y, r, c) => { const k = r * .22; return `<path d="M${x},${y - r}Q${x + k},${y - k} ${x + r},${y}Q${x + k},${y + k} ${x},${y + r}Q${x - k},${y + k} ${x - r},${y}Q${x - k},${y - k} ${x},${y - r}Z" fill="${c}"/>` };
  const art = p => {
    const s = hash(p.id) % 100 / 10;
    let inner = '';
    if (p.cat === 'truffels') {
      inner = nugget(78, 150, 46, 36, s + 1, false) + nugget(222, 152, 42, 34, s + 2, false) + nugget(150, 128, 70, 56, s, true);
    } else if (p.cat === 'micro') {
      inner = `<rect x="44" y="150" width="212" height="34" rx="17" fill="#fff" stroke="#241332" stroke-width="5"/>`;
      for (let i = 0; i < 5; i++) inner += nugget(70 + i * 40, 140, 17, 14, s + i, false);
      inner += nugget(150, 88, 30, 24, s + 9, true);
    } else if (p.cat === 'box') {
      inner = nugget(110, 104, 34, 28, s + 1, false) + nugget(190, 104, 34, 28, s + 2, false) + nugget(150, 92, 40, 32, s, true) +
        `<path d="M58 118h184l-14 76H72z" fill="#fff" stroke="#241332" stroke-width="6" stroke-linejoin="round"/>
         <path d="M58 118l-22-26 70 6M242 118l22-26-70 6" fill="none" stroke="#241332" stroke-width="6" stroke-linejoin="round"/>
         <path d="M96 156h108" stroke="${p.color}" stroke-width="14" stroke-linecap="round"/>`;
    } else if (p.id.includes('thee')) {
      inner = `<path d="M84 100h120v56a46 46 0 0 1-46 46h-28a46 46 0 0 1-46-46z" fill="#fff" stroke="#241332" stroke-width="6"/>
        <path d="M204 116h12a22 22 0 0 1 0 44h-14" fill="none" stroke="#241332" stroke-width="6"/>
        <path d="M84 120h120" stroke="${p.color}" stroke-width="12"/>
        <path d="M118 84c-10-14 10-22 0-38M148 84c-10-14 10-22 0-38M178 84c-10-14 10-22 0-38" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
        ${nugget(144, 156, 20, 16, s, false)}`;
    } else {
      inner = `<rect x="58" y="70" width="184" height="124" rx="22" fill="#fff" stroke="#241332" stroke-width="6"/>
        <rect x="84" y="92" width="132" height="40" rx="8" fill="#241332"/>
        <text x="150" y="122" text-anchor="middle" font-family="monospace" font-weight="700" font-size="26" fill="#00ffb4">1,00 g</text>
        <ellipse cx="150" cy="166" rx="60" ry="12" fill="${p.color}" stroke="#241332" stroke-width="4"/>`;
    }
    return `<svg viewBox="0 0 300 225" aria-hidden="true">${sparkle(36, 40, 14, '#fff')}${sparkle(262, 56, 10, '#fff')}${sparkle(266, 190, 8, '#241332')}${inner}</svg>`;
  };
  window.TS_ART = art;

  const levelHtml = p => p.level ? `<div class="level" title="Sterkte volgens Mellogrow: ${esc(LEVELS[p.level])} (${p.level}/5)"><span class="dots">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= p.level ? 'on' : ''}"></i>`).join('')}</span>${esc(LEVELS[p.level])}</div>` : `<div class="level">Kweekset</div>`;
  // keuzes (gewicht): elke keuze heeft een eigen prijs en variatie-ID bij de partner
  const optOf = (p, v) => (p.options || [])[v] || null;
  const unitPrice = (p, v) => optOf(p, v)?.price ?? p.price ?? null;
  const lineLabel = (p, v) => optOf(p, v)?.label || p.weight;
  const priceText = p => p.price == null ? 'Prijs bij Mellogrow' : (p.options?.length > 1 ? 'vanaf ' : '') + eur(p.price);
  const priceHtml = p => `<span class="price${p.price == null ? ' tbd' : ''}">${p.was ? `<s>${eur(p.was)}</s>` : ''}${priceText(p)}</span>`;
  const optHtml = (p, where) => p.options?.length ? `<label class="opt"><span class="sr">Kies gewicht voor ${esc(p.name)}</span>
      <select data-opt="${esc(p.id)}" data-where="${where}">${p.options.map((o, i) => `<option value="${i}">${esc(o.label)} · ${eur(o.price)}</option>`).join('')}</select></label>` : '';
  const picHtml = (p, cls = '') => p.img
    ? `<img class="photo ${cls}" src="${esc(p.img)}" alt="${esc(p.name)} van Mellogrow" loading="lazy" width="600" height="600">`
    : art(p);
  window.TS_PIC = picHtml;

  const cardHtml = p => `<article class="card" data-id="${esc(p.id)}">
    <button class="pic${p.img ? ' has-photo' : ''}" style="background:${p.img ? '#fffaf2' : esc(p.color)}" data-open="${esc(p.id)}" aria-label="Bekijk ${esc(p.name)}">
      ${picHtml(p)}</button>
    <div class="body">
      <h3><a href="${esc(p.page)}">${esc(p.name)}</a></h3>
      <div class="meta">${esc(p.weight)}</div>
      ${levelHtml(p)}
      <p>${esc(p.short)}</p>
      <div class="foot">${priceHtml(p)}${optHtml(p, 'card')}<button class="btn add" data-add="${esc(p.id)}">In winkelwagen</button></div>
    </div></article>`;

  const renderGrid = (el, list) => { el.innerHTML = list.map(cardHtml).join(''); };
  window.TS_RENDER = renderGrid;

  /* ---------- kop & voet ---------- */
  const icon = {
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20.5" r="1.4"/><circle cx="17" cy="20.5" r="1.4"/></svg>',
    out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
  };
  window.TS_ICON = icon;
  const page = document.body.dataset.page || '';
  const nav = [['index.html', 'Home', 'home'], ['winkel.html', 'Winkel', 'winkel'], ['truffelgids.html', 'Truffelgids', 'gids'], ['mellogrow.html', 'Mellogrow', 'mellogrow'], ['faq.html', 'FAQ', 'faq'], ['over.html', 'Over ons', 'over']];

  const head = $('[data-header]');
  if (head) head.outerHTML = `
    <a class="sr" href="#main">Naar de inhoud</a>
    <div class="topstrip"><span class="pill">Officiële partner van <a data-partner="/" data-campaign="topstrip">Mellogrow</a></span><span class="pill">Alleen voor 18+<span class="long"> in Nederland</span></span></div>
    <header class="site"><div class="in">
      <a class="brand" href="index.html" aria-label="Truffelstunter home"><img src="img/logo.webp" alt="Truffelstunter" width="240" height="100"></a>
      <button class="menubtn" aria-expanded="false" aria-controls="mainnav" aria-label="Menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      <nav class="main" id="mainnav" aria-label="Hoofdmenu">${nav.map(([h, t, k]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
      <button class="cartbtn" id="cartbtn" aria-controls="drawer">${icon.cart}<span class="lbl">Winkelwagen</span><span class="n" id="cartcount">0</span></button>
    </div></header>`;

  const foot = $('[data-footer]');
  if (foot) foot.outerHTML = `
    <footer class="site"><div class="in">
      <div><img class="logo" src="img/logo.webp" alt="Truffelstunter" width="240" height="100">
        <p>Truffelstunter is de kleurrijke gids voor magic truffels in Nederland. Je kiest hier, je rekent veilig af bij onze partner Mellogrow.</p>
        <div class="pills"><span>18+</span><span>Alleen Nederland</span><span>Partner van Mellogrow</span></div></div>
      <div><h4>Ontdek</h4><ul><li><a href="winkel.html">Alle truffels</a></li><li><a href="winkel.html#microdosing">Microdosing</a></li><li><a href="winkel.html#growkits">Truffel growkits</a></li><li><a href="truffelgids.html">Truffelgids</a></li><li><a href="faq.html">Veelgestelde vragen</a></li></ul></div>
      <div><h4>Mellogrow</h4><ul><li><a data-partner="/" data-campaign="footer">Shop bij Mellogrow</a></li><li><a data-partner="@cart" data-campaign="footer">Winkelwagen Mellogrow</a></li><li><a data-partner="@page:kennisbank" data-campaign="footer">Kennisbank Mellogrow</a></li><li><a data-partner="@page:dosering" data-campaign="footer">Doseringscalculator</a></li><li><a href="mellogrow.html">Over onze partner</a></li><li><a data-partner="@contact" data-campaign="footer">Klantenservice bestellingen</a></li></ul></div>
      <div><h4>Info</h4><ul><li><a href="over.html">Over ons &amp; contact</a></li><li><a href="truffelgids.html#veilig">Veilig gebruik</a></li><li><a href="voorwaarden.html">Disclaimer &amp; privacy</a></li><li><a href="https://www.drugsinfo.nl" target="_blank" rel="noopener">Drugs Infolijn</a></li></ul></div>
    </div>
    <div class="legal"><p>© ${new Date().getFullYear()} Truffelstunter.nl · Bestellingen worden verwerkt, betaald en verzonden door Mellogrow.</p><p>Bij nood: bel 112 · Vragen over drugs: Drugs Infolijn 085-074 7006</p></div>
    </footer>`;

  // vaste lade, dialogen en melding
  document.body.insertAdjacentHTML('beforeend', `
    <div class="scrim" id="scrim"></div>
    <aside class="drawer" id="drawer" aria-label="Winkelwagen" aria-hidden="true">
      <div class="hd"><h2>Winkelwagen</h2><button class="x" data-close-drawer aria-label="Sluiten">×</button></div>
      <div class="items" id="cartitems"></div>
      <div class="ft" id="cartfoot"></div>
    </aside>
    <dialog id="pdialog" aria-label="Product"></dialog>
    <dialog id="hdialog" aria-label="Afrekenen bij Mellogrow"></dialog>
    <dialog id="gate" aria-labelledby="gate-t"><div class="gate">
      <img src="img/logo-icoon.webp" alt="" width="150" height="150">
      <h2 id="gate-t">Ben je 18 jaar of ouder?</h2>
      <p>Truffelstunter gaat over magic truffels. Deze site is alleen bedoeld voor volwassenen in Nederland.</p>
      <div class="row"><button class="btn" id="gate-yes">Ja, ik ben 18+</button><button class="btn white" id="gate-no">Nee</button></div>
      <p class="no" id="gate-msg">Dan is deze site niet voor jou. Vragen over drugs? Kijk op <a href="https://www.drugsinfo.nl" rel="noopener">drugsinfo.nl</a>.</p>
    </div></dialog>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`);

  decoratePartnerLinks();

  const menubtn = $('.menubtn');
  menubtn?.addEventListener('click', () => {
    const open = $('#mainnav').classList.toggle('open');
    menubtn.setAttribute('aria-expanded', open);
  });

  /* ---------- leeftijdscheck ---------- */
  const gate = $('#gate');
  if (!store.get('ts_age', false) && gate.showModal) {
    gate.showModal();
    gate.addEventListener('cancel', e => e.preventDefault());
  }
  $('#gate-yes').addEventListener('click', () => { store.set('ts_age', true); gate.close(); });
  $('#gate-no').addEventListener('click', () => { $('#gate-msg').style.display = 'block'; });

  /* ---------- winkelwagen ---------- */
  const keyOf = l => l.id + '|' + (l.v ?? '');
  const clean = list => list.filter(l => byId[l.id] && l.q > 0).map(l => ({ id: l.id, v: byId[l.id].options?.length ? (optOf(byId[l.id], l.v) ? +l.v : 0) : null, q: l.q }));
  let cart = clean(store.get('ts_cart', []));
  const save = () => { store.set('ts_cart', cart); draw(); };
  const count = () => cart.reduce((a, l) => a + l.q, 0);
  const total = () => cart.reduce((a, l) => a + l.q * (unitPrice(byId[l.id], l.v) || 0), 0);
  const add = (id, v = null, q = 1) => {
    const p = byId[id];
    v = p.options?.length ? (optOf(p, v) ? +v : 0) : null;
    const l = cart.find(x => x.id === id && x.v === v);
    if (l) l.q = Math.min(99, l.q + q); else cart.push({ id, v, q });
    save();
    const b = $('#cartbtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    toast(`${p.name}${v != null ? ' (' + optOf(p, v).label + ')' : ''} zit in je winkelwagen`);
  };
  const setQ = (key, q) => { cart = q > 0 ? cart.map(l => keyOf(l) === key ? { ...l, q: Math.min(99, q) } : l) : cart.filter(l => keyOf(l) !== key); save(); };

  const draw = () => {
    $('#cartcount').textContent = count();
    const items = $('#cartitems'), ft = $('#cartfoot');
    if (!cart.length) {
      items.innerHTML = `<div class="empty">${art({ id: 'leeg', cat: 'truffels', color: '#ffd23f' }).replace('<svg', '<svg style="background:#ffd23f;border-radius:24px;border:3px solid #241332"')}<p>Je winkelwagen is nog leeg.</p><a class="btn small lemon" href="winkel.html">Ontdek de truffels</a></div>`;
      ft.innerHTML = `<p class="handoff-note">Liever direct shoppen? <a data-partner="/" data-campaign="lege-winkelwagen">Bekijk het hele aanbod bij Mellogrow</a>.</p>`;
      decoratePartnerLinks(ft);
      return;
    }
    items.innerHTML = cart.map(l => {
      const p = byId[l.id], k = esc(keyOf(l)), up = unitPrice(p, l.v);
      return `<div class="line"><div class="th" style="background:${p.img ? '#fffaf2' : esc(p.color)}">${picHtml(p)}</div>
        <div><b>${esc(p.name)}</b><span class="sub">${esc(lineLabel(p, l.v))}${up != null ? ' · ' + eur(up) : ''}</span>
          <div class="qty"><button data-q="${k}" data-d="-1" aria-label="Eén minder">−</button><span>${l.q}</span><button data-q="${k}" data-d="1" aria-label="Eén meer">+</button>
          <button class="rm" data-rm="${k}">Verwijder</button></div></div>
        <div class="lp">${up != null ? eur(up * l.q) : ''}</div></div>`;
    }).join('');
    const known = cart.every(l => unitPrice(byId[l.id], l.v) != null);
    const pick = cart.some(l => byId[l.id].pickAtPartner);
    ft.innerHTML = `<div class="tot"><span>${known ? 'Subtotaal' : 'In je winkelwagen'} (${count()} ${count() === 1 ? 'artikel' : 'artikelen'})</span><strong>${known ? eur(total()) : ''}</strong></div>
      <p class="handoff-note" style="margin:0">Exclusief verzending: €5,95, gratis vanaf €40 bij ${esc(P.name)}.${pick ? ' Bij de growkit 3-pack kies je de soorten bij ' + esc(P.name) + '.' : ''}</p>
      <button class="btn" id="checkout">${icon.out} Afrekenen bij ${esc(P.name)}</button>
      <p class="handoff-note">Je rekent veilig af bij onze partner ${esc(P.name)}. Daar zie je ook de verzendkosten en betaalmethodes. Prijzen op Truffelstunter zijn indicatief; de prijs bij ${esc(P.name)} is leidend.</p>`;
  };

  const drawer = $('#drawer'), scrim = $('#scrim');
  let lastFocus = null;
  const openDrawer = () => { lastFocus = document.activeElement; drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); $('.x', drawer).focus(); };
  const closeDrawer = () => { drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); lastFocus?.focus?.(); };
  $('#cartbtn').addEventListener('click', openDrawer);
  scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('on')) closeDrawer(); });

  /* ---------- overdracht naar Mellogrow ---------- */
  const pidOf = l => optOf(byId[l.id], l.v)?.partnerId || byId[l.id].partnerId;
  const directUrl = () => {
    if (!cart.every(l => pidOf(l) && !byId[l.id].pickAtPartner)) return null;
    const pairs = cart.map(l => `${encodeURIComponent(pidOf(l))}:${l.q}`).join(',');
    if (P.mode === 'shopify') return withParams(`/cart/${pairs}`, 'winkelwagen');
    if (P.mode === 'woocommerce') { const u = new URL(withParams('/', 'winkelwagen')); u.searchParams.set('ts_cart', pairs); return u.toString(); }
    return null;
  };
  // WooCommerce-standaard: ?add-to-cart=<product- of variatie-ID>&quantity=<aantal> zet een product in de winkelwagen
  const addUrl = l => { const u = new URL(withParams(P.cartPath, 'winkelwagen')); u.searchParams.set('add-to-cart', pidOf(l)); u.searchParams.set('quantity', l.q); return u.toString(); };
  const STEP = 4500; // Mellogrow heeft ±2 s per toevoeging nodig; ruime marge zodat de sessie-cookie er staat
  const busy = msg => {
    let el = $('#handoff-busy');
    if (!el) { document.body.insertAdjacentHTML('beforeend', '<div class="busy" id="handoff-busy" role="status" aria-live="polite"><div><span class="spin"></span><b></b><small>Je wordt zo doorgestuurd naar Mellogrow.</small></div></div>'); el = $('#handoff-busy'); }
    $('b', el).textContent = msg; el.classList.add('on');
  };
  const checkout = () => {
    closeDrawer();
    const url = directUrl();
    if (url) { location.assign(url); return; }
    const adds = cart.filter(l => pidOf(l) && !byId[l.id].pickAtPartner).map(addUrl);
    const pick = cart.find(l => !pidOf(l) || byId[l.id].pickAtPartner);
    const final = pick ? productLink(byId[pick.id]) : null;
    if (!adds.length) { location.assign(final || partnerLink(P.cartPath, 'winkelwagen')); return; }
    if (adds.length === 1) {
      if (!final) { location.assign(adds[0]); return; }
      const w = window.open(adds[0], 'ts_mellogrow');
      if (!w) return manualHandoff();
      busy('Je producten gaan mee naar Mellogrow…');
      setTimeout(() => { try { w.close(); } catch { /* al dicht */ } location.assign(final); }, STEP);
      return;
    }
    // meerdere producten: hulptabblad zet ze één voor één klaar, daarna gaat dit tabblad naar Mellogrow
    const w = window.open(adds[0], 'ts_mellogrow');
    if (!w) return manualHandoff();
    const rest = adds.slice(1), last = final ? null : rest.pop();
    let i = 1;
    busy(`Product 1 van ${adds.length} gaat mee naar Mellogrow…`);
    const next = () => {
      if (rest.length) { i++; busy(`Product ${i} van ${adds.length} gaat mee naar Mellogrow…`); try { w.location.href = rest.shift(); } catch { /* tabblad dicht */ } setTimeout(next, STEP); return; }
      try { w.close(); } catch { /* al dicht */ }
      busy('Klaar! Je gaat nu naar je winkelwagen bij Mellogrow.');
      location.assign(last || final);
    };
    setTimeout(next, STEP);
  };
  // reserve als de browser het hulptabblad blokkeert: per product een knop
  const manualHandoff = () => {
    const d = $('#hdialog');
    const list = cart.map(l => { const p = byId[l.id], ok = pidOf(l) && !p.pickAtPartner;
      return `<li><span>${l.q} × ${esc(p.name)} <span class="small">(${esc(lineLabel(p, l.v))})</span></span><a class="btn small white" href="${esc(ok ? addUrl(l) : productLink(p))}" target="ts_mellogrow" rel="sponsored">${ok ? 'In winkelwagen bij ' : 'Kies bij '}${esc(P.name)}</a></li>` }).join('');
    d.innerHTML = `<div class="handoff"><div class="inner"><button class="x" data-close-dialog aria-label="Sluiten">×</button>
      <h2>Afrekenen bij ${esc(P.name)}</h2>
      <p>Je browser blokkeerde het automatisch doorsturen. Klik hieronder per product op de knop: het product komt dan in je winkelwagen bij ${esc(P.name)}.</p>
      <ul>${list}</ul>
      <div class="row"><a class="btn" href="${esc(partnerLink(P.cartPath, 'winkelwagen'))}" target="ts_mellogrow" rel="sponsored">${icon.out} Naar winkelwagen ${esc(P.name)}</a>
      <button class="btn ghost" data-close-dialog>Verder winkelen</button></div>
    </div></div>`;
    d.showModal();
  };

  /* ---------- productvenster ---------- */
  const openProduct = id => {
    const p = byId[id]; if (!p) return;
    const d = $('#pdialog');
    d.innerHTML = `<div class="pmodal"><div class="pic${p.img ? ' has-photo' : ''}" style="background:${p.img ? '#fffaf2' : esc(p.color)}">${picHtml(p)}${p.img ? `<span class="credit">Foto: ${esc(P.name)}</span>` : ''}</div>
      <div class="txt"><button class="x" data-close-dialog aria-label="Sluiten">×</button>
        <h2>${esc(p.name)}</h2><div class="meta">${esc((window.TS_CATS || {})[p.cat])} · ${esc(p.weight)}</div>
        ${levelHtml(p)}
        <p>${esc(p.text)}</p>
        <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <div class="row" style="margin-top:8px">${priceHtml(p)}${optHtml(p, 'modal')}<button class="btn add" data-add="${esc(p.id)}">In winkelwagen</button></div>
        <a href="${esc(p.page)}" style="font-weight:800">Alles over ${esc(p.name)}</a>
        <a href="${esc(productLink(p))}" target="_blank" rel="noopener sponsored" style="font-weight:800">Bekijk dit product bij ${esc(P.name)}</a>
        ${p.level >= 4 ? '<p class="small" style="margin:0">Sterke truffel: alleen voor ervaren gebruikers, nooit alleen en nooit in combinatie met alcohol of medicijnen.</p>' : ''}
      </div></div>`;
    d.showModal();
  };

  /* ---------- klikken ---------- */
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-add],[data-open],[data-q],[data-rm],[data-close-drawer],[data-close-dialog],#checkout');
    if (!t) return;
    if (t.dataset.add) {
      const sel = t.parentElement.querySelector('select[data-opt]');
      add(t.dataset.add, sel ? +sel.value : null);
      t.classList.add('done'); const txt = t.textContent; t.textContent = 'Toegevoegd';
      setTimeout(() => { t.classList.remove('done'); t.textContent = txt; }, 1200);
    } else if (t.dataset.open) openProduct(t.dataset.open);
    else if (t.dataset.q) { const l = cart.find(x => keyOf(x) === t.dataset.q); setQ(t.dataset.q, (l?.q || 0) + +t.dataset.d); }
    else if (t.dataset.rm) setQ(t.dataset.rm, 0);
    else if ('closeDrawer' in t.dataset) closeDrawer();
    else if ('closeDialog' in t.dataset) t.closest('dialog').close();
    else if (t.id === 'checkout') checkout();
  });
  $$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d && d.id !== 'gate') d.close(); }));

  let tt;
  const toast = msg => { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2200); };

  // andere tabbladen synchroon houden
  addEventListener('storage', e => { if (e.key === 'ts_cart') { cart = clean(store.get('ts_cart', [])); draw(); } });

  draw();
  $$('[data-pic]').forEach(el => { const p = byId[el.dataset.pic]; if (p) el.innerHTML = picHtml(p); });
  $$('[data-grid]').forEach(el => {
    const ids = el.dataset.grid.split(',').filter(Boolean);
    renderGrid(el, ids.length ? ids.map(i => byId[i]).filter(Boolean) : PRODUCTS);
  });

  window.TS = { add, openProduct, partnerLink, productLink, esc, eur, byId };
}
