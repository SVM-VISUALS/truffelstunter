/*
 * Assortiment Truffelstunter = het truffel-aanbod van partner Mellogrow (mellogrow.shop)
 * Bron: WooCommerce-gegevens van mellogrow.shop, opgehaald op 18 december 2026.
 * ------------------------------------------------------------
 * Velden:
 *   id            unieke code (gelijk aan de productslug bij Mellogrow)
 *   name          productnaam
 *   cat           'truffels' | 'micro' | 'kit'
 *   level         sterkte 1 t/m 5 volgens de schaal van Mellogrow; 0 = kweekset
 *   weight        inhoud
 *   price         prijs in euro's (bij keuzes: de laagste prijs)
 *   was           doorgestreepte normale prijs als Mellogrow korting geeft
 *   options       keuzes (gewicht) met eigen prijs en variatie-ID bij Mellogrow
 *   color         accentkleur
 *   img           productfoto van Mellogrow in Truffelstunter-kader (null = illustratie)
 *   short/text    omschrijving (geen medische claims)
 *   partnerId     product-ID bij Mellogrow (WooCommerce)
 *   partnerUrl    productpagina bij Mellogrow
 *   pickAtPartner keuzes (zoals soorten) maak je pas bij Mellogrow
 *
 * Prijzen zijn indicatief: de prijs bij Mellogrow is leidend.
 */
{
  const weights = (a, b) => [
    { label: '15 gram', price: 10.99, partnerId: String(a) },
    { label: '25 gram', price: 17.99, partnerId: String(b) }
  ];
  const bulk = (a, b) => [
    { label: '250 gram', price: 180, partnerId: String(a) },
    { label: '500 gram', price: 280, partnerId: String(b) }
  ];
  const ph = n => `img/producten/${n}.webp`;
  const noClaims = 'Mellogrow doet geen uitspraken over effecten en wij ook niet.';

  window.TS_PRODUCTS = [
    /* ---------- magic truffels ---------- */
    {
      id: 'mexicana', name: 'Mexicana', cat: 'truffels', level: 2, weight: '15 of 25 gram', price: 10.99, options: weights(2909, 2910),
      color: '#ffd23f', img: ph('mexicana'),
      short: 'De mildste en oudst bekende soort. Hier beginnen de meeste mensen.',
      text: 'Mexicana (Psilocybe mexicana) is de mildste truffel die Mellogrow kweekt en de soort waarmee de meeste mensen beginnen. Gebruikers omschrijven de werking als licht en vrolijk. Verse, vacuümverpakte sclerotia uit eigen productie.',
      tags: ['Beginner', 'Mild'], partnerId: '861', partnerUrl: '/product/mexicana-truffel/'
    },
    {
      id: 'pajaritos', name: 'Pajaritos', cat: 'truffels', level: 2, weight: '15 of 25 gram', price: 10.99, options: weights(2921, 2922),
      color: '#00b8a9', img: ph('pajaritos'),
      short: '"Vogeltjes" in het Spaans. Een variant van Mexicana.',
      text: 'Pajaritos is een variant van Psilocybe mexicana; de naam is Spaans voor "vogeltjes". Een fijne afwisseling voor wie Mexicana al kent. Verse, vacuümverpakte sclerotia uit de eigen productie van Mellogrow.',
      tags: ['Mexicana-variant', 'Mild'], partnerId: '2920', partnerUrl: '/product/pajaritos-truffel/'
    },
    {
      id: 'tampanensis', name: 'Tampanensis', cat: 'truffels', level: 3, weight: '15 of 25 gram', price: 10.99, options: weights(2911, 2912),
      color: '#ff3d8b', img: ph('tampanensis'),
      short: 'De "Philosopher\'s Stones". Introspectief en rustig.',
      text: 'Tampanensis (Psilocybe tampanensis), ook bekend als Philosopher\'s Stones, is mild tot gemiddeld van sterkte. Gebruikers omschrijven de werking als introspectief en rustig: een kleine stap verder dan Mexicana.',
      tags: ['Mild tot gemiddeld', 'Introspectief'], partnerId: '988', partnerUrl: '/product/tampanensis-truffel/'
    },
    {
      id: 'galindoi', name: 'Galindoi', cat: 'truffels', level: 4, weight: '15 of 25 gram', price: 10.99, options: weights(2906, 2907),
      color: '#a58bff', img: ph('galindoi'),
      short: 'Al decennia gekweekt in Nederland. Gemiddeld tot stevig.',
      text: 'Galindoi (Psilocybe galindoi) is een van de truffelsoorten die in Nederland al decennia worden gekweekt. Gemiddeld tot stevig van sterkte, dus het beste voor wie al wat ervaring heeft.',
      tags: ['Gemiddeld tot stevig', 'Klassieker'], partnerId: '2904', partnerUrl: '/product/galindoi-truffel/'
    },
    {
      id: 'atlantis', name: 'Atlantis', cat: 'truffels', level: 4, weight: '15 of 25 gram', price: 10.99, options: weights(2915, 2916),
      color: '#6b3cff', img: ph('atlantis'),
      short: 'Bestseller. Gebruikers omschrijven hem als stevig en visueel.',
      text: 'Atlantis (Psilocybe atlantis) hoort bij de sterkere truffels van Mellogrow; gebruikers omschrijven de werking als stevig en visueel. Voor ervaren gebruikers die lager doseren dan bij Mexicana.',
      tags: ['Stevig', 'Bestseller'], partnerId: '869', partnerUrl: '/product/atlantis-truffel-25-gram/'
    },
    {
      id: 'utopia', name: 'Utopia', cat: 'truffels', level: 4, weight: '15 of 25 gram', price: 10.99, options: weights(2932, 2933),
      color: '#ff7a1a', img: ph('utopia'),
      short: 'Staat bekend als een van de sterkere soorten.',
      text: 'Utopia staat bekend als een van de sterkere truffelsoorten. Neem de tijd, begin met een deel van de portie en zorg voor een fijne omgeving. Verse, vacuümverpakte sclerotia uit eigen productie.',
      tags: ['Stevig'], partnerId: '2931', partnerUrl: '/product/utopia-truffel/'
    },
    {
      id: 'hollandia', name: 'Hollandia', cat: 'truffels', level: 5, weight: '15 of 25 gram', price: 10.99, options: weights(2913, 2914),
      color: '#00b8a9', img: ph('hollandia'),
      short: 'De sterkste soort van Mellogrow. Alleen voor gevorderden.',
      text: 'Hollandia (Psilocybe hollandia) is volgens Mellogrow de sterkste magic truffel op de Nederlandse markt en de krachtigste soort die zij kweken. Uitsluitend voor ervaren gebruikers die laag doseren: een kleine hoeveelheid is al veel.',
      tags: ['Zeer sterk', 'Bestseller'], partnerId: '990', partnerUrl: '/product/hollandia-truffel/'
    },
    {
      id: 'truffle-experience-3-pack', name: 'Truffle Experience 3-pack', cat: 'truffels', level: 2, weight: '3 × 15 gram', price: 29.99,
      color: '#ffd23f', img: null,
      short: 'Mexicana, Tampanensis en Galindoi: van zacht naar stevig.',
      text: 'Drie soorten van zacht naar stevig: Mexicana (mild), Tampanensis (mild tot gemiddeld) en Galindoi (gemiddeld tot stevig). 3 × 15 gram, elk apart vacuümverpakt. Handig om soorten te vergelijken of te delen. Neem nooit meerdere soorten tegelijk.',
      tags: ['3 soorten', '45 gram'], partnerId: '2070', partnerUrl: '/product/truffle-experience-3-pack-mexicana-tampanensis-galindoi/'
    },
    {
      id: 'bulkzak-tampanensis', name: 'Bulkzak Tampanensis', cat: 'truffels', level: 3, weight: '250 of 500 gram', price: 180, options: bulk(2729, 2730),
      color: '#ff3d8b', img: ph('bulkzak-tampanensis'),
      short: 'Vacuümverpakte bulkzak verse Tampanensis uit eigen kweek.',
      text: 'Een vacuümverpakte bulkzak met verse Tampanensis magic truffels (Psilocybe tampanensis) uit de eigen kweek van Mellogrow. Kies 250 of 500 gram.',
      tags: ['Bulk', 'Mild tot gemiddeld'], partnerId: '2728', partnerUrl: '/product/bulkzak-magic-truffels-tampanensis/'
    },
    {
      id: 'bulkzak-galindoi', name: 'Bulkzak Galindoi', cat: 'truffels', level: 4, weight: '250 of 500 gram', price: 180, options: bulk(2732, 2733),
      color: '#a58bff', img: ph('bulkzak-galindoi'),
      short: 'Vacuümverpakte bulkzak verse Galindoi uit eigen kweek.',
      text: 'Een vacuümverpakte bulkzak met verse Galindoi magic truffels (Psilocybe galindoi) uit de eigen kweek van Mellogrow. Kies 250 of 500 gram.',
      tags: ['Bulk', 'Gemiddeld tot stevig'], partnerId: '2731', partnerUrl: '/product/bulkzak-magic-truffels-galindoi/'
    },

    /* ---------- microdosing ---------- */
    {
      id: 'microdosing-6-pack', name: 'Microdosing 6-pack', cat: 'micro', level: 2, weight: '6 × 1 gram', price: 9.99,
      color: '#a58bff', img: null,
      short: 'Zes afgewogen porties van 1 gram Mexicana. Geen weegschaal nodig.',
      text: 'Zes exact afgewogen porties van 1 gram verse Psilocybe mexicana, elk apart vacuümverpakt zodat iedere portie vers blijft. Microdoseren betekent een hoeveelheid die zo klein is dat je geen trip ervaart. Er zijn geen bewezen gezondheidseffecten: lees eerst onze truffelgids.',
      tags: ['Microdosing', 'Mexicana'], partnerId: '985', partnerUrl: '/product/microdosing-6-pack/'
    },
    {
      id: 'microdosing-lucidity', name: 'Microdosing Lucidity', cat: 'micro', level: 2, weight: '2 × 10 gram', price: 14.99, was: 19.95,
      color: '#6b3cff', img: ph('microdosing-lucidity'),
      short: 'Microdosing met Mexicana, de mildste soort.',
      text: `Lucidity: twee apart vacuümverpakte porties van 10 gram verse Psilocybe mexicana (mild, 2/5), samen 20 gram, gekoeld verzonden. ${noClaims}`,
      tags: ['Microdosing', 'Mexicana'], partnerId: '2719', partnerUrl: '/product/microdosing-lucidity/'
    },
    {
      id: 'microdosing-mind-fruit', name: 'Microdosing Mind Fruit', cat: 'micro', level: 3, weight: '2 × 10 gram', price: 14.99, was: 19.95,
      color: '#ff3d8b', img: ph('microdosing-mind-fruit'),
      short: 'Microdosing met Tampanensis.',
      text: `Mind Fruit: twee apart vacuümverpakte porties van 10 gram verse Psilocybe tampanensis (mild tot gemiddeld, 3/5), samen 20 gram, gekoeld verzonden. ${noClaims}`,
      tags: ['Microdosing', 'Tampanensis'], partnerId: '2720', partnerUrl: '/product/microdosing-mind-fruit/'
    },
    {
      id: 'microdosing-fungi-flow', name: 'Microdosing Fungi Flow', cat: 'micro', level: 4, weight: '2 × 10 gram', price: 14.99, was: 19.95,
      color: '#00b8a9', img: ph('microdosing-fungi-flow'),
      short: 'Microdosing met Galindoi.',
      text: `Fungi Flow: twee apart vacuümverpakte porties van 10 gram verse Psilocybe galindoi (gemiddeld tot stevig, 4/5), samen 20 gram, gekoeld verzonden. ${noClaims}`,
      tags: ['Microdosing', 'Galindoi'], partnerId: '2721', partnerUrl: '/product/microdosing-fungi-flow/'
    },
    {
      id: 'microdosing-paradigm', name: 'Microdosing Paradigm', cat: 'micro', level: 4, weight: '2 × 10 gram', price: 14.99, was: 19.95,
      color: '#ff7a1a', img: ph('microdosing-paradigm'),
      short: 'Microdosing met Atlantis.',
      text: `Paradigm: twee apart vacuümverpakte porties van 10 gram verse Psilocybe atlantis (stevig, 4/5), samen 20 gram, gekoeld verzonden. ${noClaims}`,
      tags: ['Microdosing', 'Atlantis'], partnerId: '2722', partnerUrl: '/product/microdosing-paradigm/'
    },
    {
      id: 'microdosing-limitless-xp', name: 'Microdosing Limitless XP', cat: 'micro', level: 5, weight: '2 × 10 gram', price: 14.99, was: 19.95,
      color: '#ffd23f', img: ph('microdosing-limitless-xp'),
      short: 'Microdosing met Hollandia, de sterkste soort.',
      text: `Limitless XP: twee apart vacuümverpakte porties van 10 gram verse Psilocybe hollandia (zeer sterk, 5/5), samen 20 gram, gekoeld verzonden. Weeg microdoses extra zorgvuldig af. ${noClaims}`,
      tags: ['Microdosing', 'Hollandia'], partnerId: '2723', partnerUrl: '/product/microdosing-limitless-xp/'
    },

    /* ---------- truffel growkits ---------- */
    ...[
      ['mexicana', 'Mexicana', '#ffd23f', 3153],
      ['tampanensis', 'Tampanensis', '#ff3d8b', 3152],
      ['atlantis', 'Atlantis', '#6b3cff', 3151],
      ['eldorado', 'Eldorado', '#ff7a1a', 3154],
      ['pandora', 'Pandora', '#00b8a9', 3155],
      ['fantasia', 'Fantasia', '#a58bff', 3156]
    ].map(([slug, name, color, pid]) => ({
      id: 'truffel-growkit-' + slug, name: 'Truffel growkit ' + name, cat: 'kit', level: 0, weight: '1 kweekbakje', price: 14.99,
      color, img: ph('truffel-growkit-' + slug),
      short: `Kweek zelf ${name}-truffels. Niets toevoegen, deksel dicht.`,
      text: `Een bakje volledig gekoloniseerd substraat waarin ${name}-truffels (sclerotiën) groeien. Niets toevoegen en niet openen: op kamertemperatuur wegzetten en na 8 tot 20 weken in één keer oogsten. Uit de eigen productie van Mellogrow in Beerta.`,
      tags: ['Zelf kweken', '8–20 weken'], partnerId: String(pid), partnerUrl: `/product/truffel-growkit-${slug}/`
    })),
    {
      id: 'truffel-growkit-3-pack', name: 'Truffel growkit 3-pack', cat: 'kit', level: 0, weight: '3 kweekbakjes naar keuze', price: 39.99, was: 44.97,
      color: '#ff3d8b', img: ph('truffel-growkit-3-pack'),
      short: 'Kies zelf drie bakjes uit zes soorten, ook dubbel.',
      text: 'Stel zelf drie bakjes samen uit Mexicana, Tampanensis, Atlantis, Fantasia, Pandora en Eldorado; elke combinatie mag. De soorten kies je bij Mellogrow. Volledig gekoloniseerd substraat, niets toevoegen, deksel dicht, na 8 tot 20 weken oogsten.',
      tags: ['Zelf kweken', 'Voordeelpak'], partnerId: '3157', partnerUrl: '/product/truffel-growkit-3-pack/', pickAtPartner: true
    }
  ];

  // eigen, vindbare productpagina per product (gemaakt door tools/build-seo.js)
  window.TS_PRODUCTS.forEach(p => { p.page = (p.cat === 'truffels' && !p.id.includes('-') ? 'magic-truffels-' + p.id : p.id) + '.html'; });

  window.TS_CATS = {
    truffels: 'Magic truffels',
    micro: 'Microdosing',
    kit: 'Truffel growkits'
  };

  // sterkteschaal van Mellogrow (1 t/m 5); 0 = kweekset
  window.TS_LEVELS = ['Kweekset', 'Zeer mild', 'Mild', 'Mild tot gemiddeld', 'Stevig', 'Zeer sterk'];
}
