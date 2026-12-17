// Settings for Parabolic Arts.
// This site is "ejected": its pages are hand-built HTML (index.html, about/index.html, …),
// styled by assets/site.css. Only store.js and CNAME are updated by `npm run sync`.

window.SITE_CONFIG = {
  name: "Parabolic Arts",
  description: "Sculptural artwork and bespoke installations — wedding décor and interior installations.",

  // Shopify products with this tag appear on the /shop/ page.
  tag: "parabolicarts",

  // The "Shop" menu link appears automatically once a product has the tag above.
  // Set to true to always show it, or false to always hide it.
  showShop: "auto",

  // Contact form and "Studio Updates" sign-ups are emailed here (via formsubmit.co).
  // The first time someone submits, FormSubmit emails this address an activation link — click it once.
  contactEmail: "hello@parabolicarts.uk",

  // Each contact form inquiry also becomes a card in the To do app + a Telegram ping (Plan sync, action 'enquiry').
  // It can only add enquiry cards, so it's fine to be public. Leave "" to turn it off. (Not used for sign-ups.)
  enquiryUrl: "https://script.google.com/macros/s/AKfycbwSk7qD1vqN3v5B93T3t7A3KAvbtX7aVWiafB6Gr_9iZci6diwaUpyzXEv3_bysRVkoNQ/exec",

  // Your own domain for GitHub Pages, e.g. "parabolicarts.uk" (then run npm run sync).
  customDomain: "parabolicarts.uk",

  ejected: true,
};
