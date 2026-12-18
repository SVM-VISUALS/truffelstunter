# Truffelstunter.nl

Kleurrijke website over magic truffels, in samenwerking met partner **Mellogrow**.
De site is volledig statisch (HTML, CSS en JavaScript) en werkt bij elke hostingpartij zonder database.

## Inhoud

| Bestand | Wat |
|---|---|
| `index.html` | Homepage |
| `winkel.html` | Winkel met filters, zoeken en sorteren (`winkel.html#mexicana` opent direct een product) |
| `truffelgids.html` | Informatie: wet, soorten, voorbereiding, veilig gebruik, microdosing, hulp |
| `mellogrow.html` | Partnerpagina met snelkoppelingen naar Mellogrow |
| `faq.html` | Veelgestelde vragen (met FAQ-gegevens voor Google) |
| `over.html` | Over ons + contactformulier (opent het e-mailprogramma) |
| `voorwaarden.html` | Disclaimer, partnerschap, privacy, cookies, bedrijfsgegevens |
| `404.html` | Foutpagina |
| `js/partner.js` | **Instellingen van de koppeling met Mellogrow** |
| `js/products.js` | **Assortiment** (namen, prijzen, sterkte, kleuren, ID's bij Mellogrow) |
| `js/app.js` | Kop, voet, leeftijdscheck 18+, winkelwagen en doorsturen naar Mellogrow |
| `css/style.css` | Huisstijl |
| `img/` | Logo (`logo.webp`, `logo-icoon.webp`, origineel `logo-origineel.png`), favicons, illustratie, deelafbeelding, app-iconen |
| `img/producten/` | Productfoto's van Mellogrow in het Truffelstunter-kader (stijl B) |
| `fonts/` | Lettertypes Lilita One en Nunito (lokaal, geen Google-verbinding) |
| `partner-koppeling/` | Koppeling voor de webshop van Mellogrow + uitleg (niet publiek) |
| `.htaccess` | https, 404-pagina, beveiligingsheaders, caching (Apache) |

## Live zetten

1. Upload de **inhoud** van deze map naar de hoofdmap (`public_html` of `www`) van je hosting voor truffelstunter.nl.
2. Zet SSL (Let's Encrypt) aan bij je hostingpartij.
3. Meld `https://truffelstunter.nl/sitemap.xml` aan bij Google Search Console.

## Voor livegang invullen

- `js/partner.js`: staat al op mellogrow.shop (WooCommerce). Zet `mode` op `'woocommerce'` zodra Mellogrow de koppeling uit `partner-koppeling/` heeft geïnstalleerd.
- `js/products.js` bevat de 23 truffel-, microdosing- en growkitproducten van Mellogrow met prijzen per gewicht, product-ID's en variatie-ID's (stand 18-12-2026). Werk dit bij als Mellogrow prijzen of assortiment wijzigt.
- Microdosing 6-pack en Truffle Experience 3-pack tonen een illustratie in plaats van een foto: de foto van de 6-pack toont effectclaims op het doosje en de foto's van de 3-pack tonen kweekbakjes in plaats van vacuümzakjes. Zodra Mellogrow passende foto's heeft, kunnen die erin.
- `voorwaarden.html`: KvK-nummer en vestigingsadres.
- Maak het e-mailadres `info@truffelstunter.nl` aan.

## SEO

- Elk product heeft een eigen pagina (bijv. `magic-truffels-mexicana.html`), gemaakt uit `js/products.js`.
- Na elke wijziging in `js/products.js`: draai `node tools/build-seo.js`. Dat vernieuwt de productpagina's, de productlinks in `winkel.html`, de Open Graph-tags en `sitemap.xml`.
