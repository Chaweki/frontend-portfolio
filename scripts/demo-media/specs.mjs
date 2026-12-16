// Every image the site serves: its id, its size in device pixels, and the
// template that draws it. Ids and sizes match the layouts' expectations
// (scene compositions, phone frames, crops), so the stand-ins take exactly
// the place a project screen would.
import { admin } from "./templates/admin.mjs";
import { author } from "./templates/author.mjs";
import { boutique } from "./templates/boutique.mjs";
import { clinic } from "./templates/clinic.mjs";
import { erp } from "./templates/erp.mjs";
import { landing } from "./templates/landing.mjs";
import { marketplace } from "./templates/marketplace.mjs";
import { mobileApp } from "./templates/mobile-app.mjs";
import { portrait } from "./templates/portrait.mjs";

const templates = { ...boutique, ...admin, ...marketplace, ...erp, ...mobileApp, ...landing, ...author, ...clinic, ...portrait };

/** [id, width, height, scale?, quality?] in the order the manifest lists them. */
const sizes = [
  // Boutique storefront (Maison Ondaine)
  ["jw-home-dark", 1440, 900],
  ["jw-home-light", 1440, 900],
  ["jw-home-ar-dark", 1440, 900],
  ["jw-home-ar-light", 1440, 900],
  ["jw-loupe", 1600, 1077],
  ["jw-loupe-ar", 1600, 1005],
  ["jw-loupe-detail", 1100, 1100, 1, 82],
  ["jw-selection-dark", 1440, 560],
  ["jw-turntable-dark", 1140, 610, 1, 82],
  ["jw-photo-celeste", 1408, 768, 1, 82],
  ["jw-mobile-dark", 390, 844],
  ["jw-mobile-light", 390, 844],
  ["jw-mobile-product", 780, 1688, 2],
  // Back office (Store Manager)
  ["cms-builder-dark", 1440, 830],
  ["cms-dashboard-dark", 1440, 830],
  ["cms-dashboard-light", 1440, 830],
  ["cms-gold-rates", 1440, 830],
  ["cms-mobile-dashboard", 390, 844],
  ["cms-pricing", 1440, 830],
  ["cms-product-light", 1440, 830],
  ["cms-review-light", 1440, 830],
  // Tutoring marketplace (Beenajah)
  ["bn-home", 1440, 1100],
  ["bn-cours", 1440, 1100],
  ["bn-tile", 1200, 750],
  ["bn-m-home", 469, 1015],
  ["bn-m-cours", 469, 1015],
  ["bn-xd-annonces", 1440, 807],
  ["bn-xd-form", 1440, 844],
  // Studio ERP (India Mahdavi ERP)
  ["im-home", 1080, 825],
  ["im-filters", 1172, 762],
  ["im-products", 1092, 738],
  ["im-projects", 1090, 746],
  // Mobile security app (Altrnativ Secure)
  ["alt-login", 372, 712],
  ["alt-home", 398, 765],
  ["alt-settings", 720, 1450, 2],
  ["alt-tile", 1200, 750],
  // Landing pages (SantéDom)
  ["sd-lp1-fr", 1440, 900],
  ["sd-lp1-ar", 1440, 900],
  ["sd-lp2-fr", 1440, 900],
  ["sd-lp2-ar", 1440, 900],
  ["sd-lp1-fr-mobile", 780, 1688, 2],
  ["sd-lp1-ar-mobile", 780, 1688, 2],
  ["sd-lp2-fr-mobile", 780, 1688, 2],
  ["sd-lp2-ar-mobile", 780, 1688, 2],
  ["sd-lp2-fr-sticky", 780, 1688, 2],
  // Author website (Valerio Venturi)
  ["vv-home", 1440, 1180],
  ["vv-shelf", 1440, 888],
  ["vv-book", 1440, 1260],
  ["vv-author", 1440, 740],
  ["vv-contact", 1440, 690],
  ["vv-m-home", 780, 1688, 2],
  ["vv-m-shelf", 780, 1688, 2],
  ["vv-m-book", 780, 1688, 2],
  // Clinic ERP design boards (VetERP)
  ["vet-today-fr", 1440, 900],
  ["vet-today-ar", 1440, 900],
  ["vet-consultation", 1280, 900],
  ["vet-login", 1440, 900],
  ["vet-today-mobile", 780, 1688, 2],
  ["vet-agenda-ar-mobile", 780, 1688, 2],
  // About: an abstract illustration in place of a portrait
  ["portrait", 900, 1500, 1, 82],
];

export const specs = sizes.map(([id, width, height, scale = 1, quality = 86]) => {
  const render = templates[id];
  if (!render) throw new Error(`No template draws ${id}`);
  return { id, width, height, scale, quality, render };
});

const extra = Object.keys(templates).filter((id) => !sizes.some(([known]) => known === id));
if (extra.length) throw new Error(`Templates without a size: ${extra.join(", ")}`);
