#!/usr/bin/env node
/*
 * Truffelstunter: SEO-bouwscript
 * Draai na elke wijziging in js/products.js:   node tools/build-seo.js
 *
 * - maakt per product een eigen, vindbare pagina (bijv. magic-truffels-mexicana.html)
 * - zet een vaste lijst met productlinks in winkel.html
 * - vult ontbrekende Open Graph/Twitter-tags aan op alle pagina's
 * - schrijft sitemap.xml opnieuw (met productfoto's)
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://truffelstunter.nl/';
const TODAY = new Date().toISOString().slice(0, 10);
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);

const win = {};
vm.runInNewContext(read('js/products.js'), { window: win });
const PRODUCTS = win.TS_PRODUCTS, LEVELS = win.TS_LEVELS, CATS = win.TS_CATS;

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const eur = n => '€ ' + n.toFixed(2).replace('.', ',');
const eurShort = n => '€' + n.toFixed(2).replace('.', ',');
const clip = (s, n) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)) + '…';

const CAT = {
  truffels: { band: 'b-lemon', hash: 'truffels', label: CATS.truffels },
  micro: { band: 'b-teal', hash: 'microdosing', label: CATS.micro },
  kit: { band: 'b-pink', hash: 'growkits', label: CATS.kit }
};

const single = p => p.cat === 'truffels' && !p.id.includes('-');
const h1Of = p => single(p) ? `${p.name} magic truffels` : p.name;
const titleOf = p => {
  const base = single(p) ? `${p.name} magic truffels kopen`
    : p.cat === 'truffels' ? `${p.name} magic truffels`
    : `${p.name} kopen`;
  return `${base} · Truffelstunter`;
};
const priceFrom = p => (p.options?.length > 1 ? 'vanaf ' : '') + eurShort(p.price);
const descOf = p => {
  const parts = [p.short, `${p.weight}, ${priceFrom(p)}.`];
  if (p.level) parts.push(`Sterkte: ${LEVELS[p.level].toLowerCase()} (${p.level}/5).`);
  parts.push('Afrekenen bij partner Mellogrow.', 'Alleen 18+.');
  let out = '';
  for (const s of parts) if ((out + ' ' + s).trim().length <= 160) out = (out + ' ' + s).trim();
  return out;
};
const latinOf = p => (p.text.match(/Psilocybe [a-z]+/) || [])[0];

/* ---------- vaste blokken ---------- */
const HEAD_ICONS = `<meta name="theme-color" content="#ffd23f">
<link rel="icon" href="img/favicon-64.png" type="image/png" sizes="64x64">
<link rel="icon" href="img/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<link rel="preload" href="fonts/lilita-one-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/style.css">`;

const knowHow = {
  truffels: p => `
        <h2>Goed om te weten</h2>
        <p><strong>Legaal in Nederland.</strong> Magic truffels (sclerotia) vallen niet onder de Opiumwet, anders dan paddo's. Ze zijn legaal te koop voor volwassenen. Lees meer in <a href="truffelgids.html#wet">de truffelgids</a>.</p>
        <p><strong>Rustig beginnen.</strong> Begin met een deel van de portie, zorg voor een fijne omgeving en iemand die nuchter blijft. ${p.level >= 4 ? 'Dit is een sterke soort: alleen voor ervaren gebruikers.' : 'Nieuw met truffels? Kies een milde soort zoals <a href="magic-truffels-mexicana.html">Mexicana</a>.'}</p>
        <p><strong>Nooit combineren</strong> met alcohol, cannabis, medicijnen (zoals antidepressiva) of andere middelen. Bij twijfel: <a href="truffelgids.html#veilig">lees wie beter geen truffels neemt</a> of bel de Drugs Infolijn (0900-1995).</p>`,
  micro: () => `
        <h2>Goed om te weten</h2>
        <p><strong>Wat is microdoseren?</strong> Een hoeveelheid die zo klein is dat je geen trip ervaart. Er zijn geen bewezen gezondheidseffecten; Mellogrow en Truffelstunter doen daarover geen uitspraken. Lees eerst <a href="truffelgids.html#micro">het hoofdstuk microdosing</a> in onze gids.</p>
        <p><strong>Nooit combineren</strong> met alcohol, medicijnen (zoals antidepressiva) of andere middelen. Twijfel je? Overleg met je huisarts of bel de Drugs Infolijn (0900-1995).</p>
        <p><strong>Bewaren:</strong> gekoeld en vacuümverpakt. Mellogrow verzendt gekoeld.</p>`,
  kit: () => `
        <h2>Zo werkt een truffel growkit</h2>
        <p>Het bakje zit vol volledig gekoloniseerd substraat. Je voegt niets toe en laat het deksel dicht. Zet het bakje op kamertemperatuur weg; na 8 tot 20 weken oogst je de truffels in één keer.</p>
        <p>Je kweekt voor eigen gebruik. Kijk bij Mellogrow voor de volledige kweekinstructies en de actuele voorraad.</p>
        <p>Liever meteen verse truffels? Bekijk <a href="winkel.html#truffels">alle magic truffels</a>.</p>`
};

const specRows = p => {
  const rows = [];
  rows.push(['Categorie', CAT[p.cat].label]);
  const lat = latinOf(p);
  if (lat) rows.push(['Soort', `<em>${esc(lat)}</em>`]);
  rows.push(['Sterkte', p.level ? `${esc(LEVELS[p.level])} (${p.level}/5, schaal van Mellogrow)` : 'Kweekset']);
  rows.push(['Inhoud', esc(p.weight)]);
  rows.push(['Prijs', p.options?.length
    ? p.options.map(o => `${esc(o.label)}: ${eur(o.price)}`).join('<br>')
    : `${p.was ? `<s>${eur(p.was)}</s> ` : ''}${eur(p.price)}`]);
  rows.push(['Verkoop en verzending', 'Mellogrow · verzending € 5,95, gratis vanaf € 40']);
  return `<table class="spec">${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</table>`;
};

const crumbsLd = p => JSON.stringify({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Winkel', item: SITE + 'winkel.html' },
    { '@type': 'ListItem', position: 3, name: p.name, item: SITE + p.page }
  ]
});

const productPage = p => {
  const c = CAT[p.cat];
  const url = SITE + p.page;
  const ogImg = p.img ? SITE + p.img : SITE + 'img/og.png';
  const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id)
    .sort((a, b) => Math.abs(a.level - p.level) - Math.abs(b.level - p.level)).slice(0, 4).map(x => x.id);
  const pic = p.img
    ? `<img class="photo" src="${esc(p.img)}" alt="${esc(p.name)}, productfoto van Mellogrow" width="600" height="600" fetchpriority="high"><span class="credit">Foto: Mellogrow</span>`
    : '';
  return `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titleOf(p))}</title>
<meta name="claude:search" content="Productpagina van ${esc(p.name)} (${esc(c.label.toLowerCase())}) op Truffelstunter: omschrijving, sterkte, inhoud en prijs, met een knop voor de winkelwagen en een link naar partner Mellogrow. Kleurrijke kaart met productfoto in een hoekig kader.">
<meta name="description" content="${esc(descOf(p))}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Truffelstunter">
<meta property="og:title" content="${esc(h1Of(p))} · Truffelstunter">
<meta property="og:description" content="${esc(descOf(p))}">
<meta property="og:image" content="${ogImg}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="nl_NL">
<meta name="twitter:card" content="summary_large_image">
${HEAD_ICONS}
<script type="application/ld+json">${crumbsLd(p)}</script>
</head>
<body data-page="winkel">
<div data-header></div>

<main id="main">
  <section class="band ${c.band}">
    <div class="wrap">
      <nav aria-label="Kruimelpad"><ol class="crumbs">
        <li><a href="index.html">Home</a></li><li><a href="winkel.html">Winkel</a></li><li><a href="winkel.html#${c.hash}">${esc(c.label)}</a></li><li aria-current="page">${esc(p.name)}</li>
      </ol></nav>
      <article class="pdp"><div class="pmodal">
        <div class="pic${p.img ? ' has-photo' : ''}" style="background:${p.img ? '#fffaf2' : esc(p.color)}"${p.img ? '' : ` data-pic="${esc(p.id)}"`}>${pic}</div>
        <div class="txt">
          <h1 style="font-size:clamp(34px,4.6vw,52px);margin:0">${esc(h1Of(p))}</h1>
          <div class="meta">${esc(c.label)} · ${esc(p.weight)}</div>
          ${p.level ? `<div class="level" title="Sterkte volgens Mellogrow: ${esc(LEVELS[p.level])} (${p.level}/5)"><span class="dots">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= p.level ? 'on' : ''}"></i>`).join('')}</span>${esc(LEVELS[p.level])}</div>` : '<div class="level">Kweekset</div>'}
          <p>${esc(p.text)}</p>
          <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join('')}</div>
          <div class="row" style="margin-top:6px"><span class="price">${p.was ? `<s>${eur(p.was)}</s>` : ''}${p.options?.length > 1 ? 'vanaf ' : ''}${eur(p.price)}</span>${p.options?.length ? `<label class="opt"><span class="sr">Kies gewicht voor ${esc(p.name)}</span><select data-opt="${esc(p.id)}">${p.options.map((o, i) => `<option value="${i}">${esc(o.label)} · ${eur(o.price)}</option>`).join('')}</select></label>` : ''}<button class="btn add" data-add="${esc(p.id)}">In winkelwagen</button></div>
          <a data-partner="${esc(p.partnerUrl)}" data-campaign="productpagina" style="font-weight:800">Bekijk ${esc(p.name)} bij Mellogrow</a>
          ${p.pickAtPartner ? '<p class="small" style="margin:0">De soorten kies je bij het afrekenen bij Mellogrow.</p>' : ''}
        </div>
      </div></article>
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      <div class="prose">${knowHow[p.cat](p)}
        <h2>In het kort</h2>
        ${specRows(p)}
        <p class="small">Prijzen en voorraad bij Mellogrow zijn leidend. Productfoto en sterkte-indeling: Mellogrow. Je bestelt en betaalt bij Mellogrow; Truffelstunter verkoopt zelf niets.</p>
      </div>
    </div>
  </section>

  <section class="band b-violet">
    <div class="wrap">
      <h2>Meer ${esc(c.label.toLowerCase())}</h2>
      <div class="grid" data-grid="${related.join(',')}"></div>
      <div class="row" style="margin-top:26px"><a class="btn lemon" href="winkel.html#${c.hash}">Alle ${esc(c.label.toLowerCase())}</a><a class="btn ghost" href="truffelgids.html">Naar de truffelgids</a></div>
    </div>
  </section>
</main>

<div data-footer></div>
<script src="js/partner.js"></script>
<script src="js/products.js"></script>
<script src="js/app.js"></script>
</body>
</html>
`;
};

/* ---------- 1. productpagina's ---------- */
const seen = new Set();
for (const p of PRODUCTS) {
  if (seen.has(p.page)) throw new Error('Dubbele pagina: ' + p.page);
  seen.add(p.page);
  write(p.page, productPage(p));
}
// oude productpagina's opruimen (alleen bestanden die dit script ooit maakte)
const MARK = 'Productpagina van ';
for (const f of fs.readdirSync(ROOT)) {
  if (f.endsWith('.html') && !seen.has(f) && read(f).includes(`content="${MARK}`)) fs.unlinkSync(path.join(ROOT, f));
}

/* ---------- 2. vaste productlinks in de winkel ---------- */
{
  const groups = Object.keys(CAT).map(k => `<p class="small" style="margin:6px 0"><strong>${esc(CAT[k].label)}:</strong> ${PRODUCTS.filter(p => p.cat === k).map(p => `<a href="${p.page}">${esc(p.name)}</a>`).join(' · ')}</p>`).join('\n        ');
  const block = `<!-- seo:links:start -->
      <nav aria-label="Alle productpagina's" style="margin-top:28px">
        ${groups}
      </nav>
      <!-- seo:links:end -->`;
  let w = read('winkel.html');
  if (w.includes('<!-- seo:links:start -->')) w = w.replace(/<!-- seo:links:start -->[\s\S]*?<!-- seo:links:end -->/, block);
  else w = w.replace('<p class="small" style="margin-top:28px">Productfoto', block + '\n      <p class="small" style="margin-top:28px">Productfoto');
  write('winkel.html', w);
}

/* ---------- 3. Open Graph / Twitter aanvullen op vaste pagina's ---------- */
const STATIC = ['index.html', 'winkel.html', 'truffelgids.html', 'mellogrow.html', 'faq.html', 'over.html', 'voorwaarden.html'];
for (const f of STATIC) {
  let s = read(f);
  const canon = (s.match(/<link rel="canonical" href="([^"]+)">/) || [])[1];
  const title = (s.match(/<title>([^<]+)<\/title>/) || [])[1];
  const desc = (s.match(/<meta name="description" content="([^"]+)">/) || [])[1];
  const need = [
    ['og:type', 'website'], ['og:site_name', 'Truffelstunter'], ['og:title', title], ['og:description', desc],
    ['og:image', SITE + 'img/og.png'], ['og:url', canon], ['og:locale', 'nl_NL']
  ].filter(([k, v]) => v && !s.includes(`property="${k}"`)).map(([k, v]) => `<meta property="${k}" content="${v}">`);
  if (!s.includes('name="twitter:card"')) need.push('<meta name="twitter:card" content="summary_large_image">');
  if (need.length) s = s.replace(/(<link rel="canonical"[^>]*>)/, `$1\n${need.join('\n')}`);
  write(f, s);
}

/* ---------- 4. sitemap ---------- */
{
  const prio = { 'index.html': '1.0', 'winkel.html': '0.9', 'truffelgids.html': '0.8', 'mellogrow.html': '0.7', 'faq.html': '0.7', 'over.html': '0.5', 'voorwaarden.html': '0.3' };
  const urls = STATIC.map(f => `  <url><loc>${SITE}${f === 'index.html' ? '' : f}</loc><lastmod>${TODAY}</lastmod><priority>${prio[f]}</priority></url>`)
    .concat(PRODUCTS.map(p => `  <url><loc>${SITE}${p.page}</loc><lastmod>${TODAY}</lastmod><priority>${p.cat === 'truffels' ? '0.8' : '0.7'}</priority>${p.img ? `<image:image><image:loc>${SITE}${p.img}</image:loc></image:image>` : ''}</url>`));
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`);
}

console.log(`Klaar: ${PRODUCTS.length} productpagina's, winkel-links, meta-tags en sitemap (${STATIC.length + PRODUCTS.length} URL's).`);
