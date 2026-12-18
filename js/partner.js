/*
 * Partnerkoppeling Truffelstunter -> Mellogrow
 * ------------------------------------------------------------
 * Dit is het ENIGE bestand dat je hoeft aan te passen om de winkelwagen
 * goed door te sturen naar de afrekenpagina van Mellogrow.
 *
 * mode:
 *   'woocommerce'  Mellogrow draait op WordPress/WooCommerce en heeft het
 *                  bestand partner-koppeling/mellogrow-woocommerce.php
 *                  geïnstalleerd. Alle producten gaan in één klik naar de
 *                  winkelwagen van Mellogrow en de klant komt direct bij afrekenen.
 *   'shopify'      Mellogrow draait op Shopify. Gebruik bij elk product in
 *                  products.js de variant-ID als partnerId. Werkt zonder plug-in.
 *   'links'        (standaard, werkt altijd) De klant ziet een overzicht met
 *                  directe links naar elk product bij Mellogrow en een knop naar
 *                  de winkelwagen van Mellogrow.
 *
 * Producten zonder partnerId vallen automatisch terug op 'links'.
 */
window.TS_PARTNER = {
  name: 'Mellogrow',
  base: 'https://mellogrow.shop',        // webshop van Mellogrow (mellogrow.nl verwijst hierheen)
  mode: 'links',                         // Mellogrow draait op WooCommerce: zet op 'woocommerce' zodra de koppeling geïnstalleerd is
  cartPath: '/cart/',                    // winkelwagen bij Mellogrow
  checkoutPath: '/checkout/',            // afrekenpagina bij Mellogrow
  searchPath: '/?s={q}&post_type=product', // zoekpagina; gebruikt als een product nog geen eigen link heeft
  contactPath: '/contact/',              // klantenservice / contactpagina bij Mellogrow
  utm: 'utm_source=truffelstunter&utm_medium=referral&utm_campaign=winkelwagen',
  pages: {                               // extra pagina's bij Mellogrow waar de site naar linkt
    truffels: '/magic-truffels/',
    microdosing: '/microdosing/',
    kweekset: '/truffel-kweekset/',
    kennisbank: '/kennisbank/',
    dosering: '/dosering-calculator/',
    sale: '/sale/',
    over: '/about-us/'
  },
  ref: 'truffelstunter'                  // optionele partnercode, wordt als ?ref= meegegeven
};
