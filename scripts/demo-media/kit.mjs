// Drawing kit for the demonstration images: small functions that return
// HTML and SVG strings. Every image in public/media is drawn from these
// primitives; none is a screenshot or a photograph.

// Single quotes inside: these stacks also go into style="" attributes.
export const SANS = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
export const SERIF = "Georgia, 'Times New Roman', serif";
export const ARABIC = "'Segoe UI', Tahoma, Arial, sans-serif";

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{overflow:hidden}
body{position:relative;-webkit-font-smoothing:antialiased;line-height:1.35}
.row{display:flex;align-items:center}
.col{display:flex;flex-direction:column}
.grow{flex:1;min-width:0}
.sk{display:block;flex:none;border-radius:999px;background:currentColor;opacity:.14;height:8px}
.card{border-radius:14px}
.demo-badge{position:absolute;bottom:1.3em;right:1.3em;z-index:99;display:flex;align-items:center;gap:.55em;
  padding:.5em .95em;border-radius:999px;font-family:"Segoe UI",Arial,sans-serif;font-weight:600;line-height:1;
  letter-spacing:.06em;text-transform:uppercase;direction:ltr;backdrop-filter:blur(6px)}
.demo-badge i{width:.6em;height:.6em;border-radius:99px;background:#e7b46a;display:block}
`;

/** Escapes text for HTML. */
export function esc(value) {
  return String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

/**
 * A complete document of `w` × `h` device pixels. `scale` is the device
 * pixel ratio: phone screens are drawn at 2x, so their CSS size is half.
 */
export function doc({ w, h, scale = 1, bg, fg, dir = "ltr", lang = "en", font = SANS, css = "", body, tone = "dark" }) {
  const badge =
    tone === "dark"
      ? "background:rgba(12,12,14,.55);color:#f4f4f2;border:1px solid rgba(255,255,255,.14)"
      : "background:rgba(255,255,255,.75);color:#1b1b1f;border:1px solid rgba(0,0,0,.1)";
  // The badge grows with the image so it stays legible when a wide screen
  // is shown at half width on the page.
  const badgeSize = Math.min(20, Math.max(10.5, (w / scale) * 0.0115)).toFixed(1);
  return `<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><style>
${BASE_CSS}
html,body{width:${w / scale}px;height:${h / scale}px}
body{background:${bg};color:${fg};font-family:${font}}
${css}
</style></head><body>${body}<div class="demo-badge" style="font-size:${badgeSize}px;${badge}"><i></i>Demo · stand-in</div></body></html>`;
}

/** A skeleton text line. */
export function sk(width, { h = 8, o, color, r } = {}) {
  const w = typeof width === "number" ? `${width}px` : width;
  const style = [`width:${w}`, `height:${h}px`];
  if (o !== undefined) style.push(`opacity:${o}`);
  if (color) style.push(`background:${color}`);
  if (r !== undefined) style.push(`border-radius:${r}px`);
  return `<span class="sk" style="${style.join(";")}"></span>`;
}

/** Several skeleton lines, as a paragraph. */
export function lines(widths, { h = 8, gap = 10, o, color } = {}) {
  return `<div class="col" style="gap:${gap}px;align-items:flex-start">${widths
    .map((w) => sk(typeof w === "number" ? `${w}%` : w, { h, o, color }))
    .join("")}</div>`;
}

export function chip(text, { bg = "rgba(127,127,127,.14)", fg = "inherit", size = 12, pad = "5px 10px", weight = 600 } = {}) {
  return `<span style="display:inline-flex;width:max-content;align-items:center;gap:6px;padding:${pad};border-radius:999px;background:${bg};color:${fg};font-size:${size}px;font-weight:${weight};white-space:nowrap">${esc(text)}</span>`;
}

export function btn(text, { bg, fg, size = 14, pad = "12px 20px", radius = 999, border = "none", weight = 600 } = {}) {
  return `<span style="display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:${pad};border-radius:${radius}px;background:${bg};color:${fg};font-size:${size}px;font-weight:${weight};border:${border};white-space:nowrap">${esc(text)}</span>`;
}

/** A deterministic pseudo-random sequence, so every run draws the same image. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

let uid = 0;
const nextId = (prefix) => `${prefix}${(uid += 1)}`;

/** A line or area chart in an SVG of w × h. */
export function chart(w, h, { color, seed = 1, points = 14, area = true, stroke = 2.5, grid = "rgba(127,127,127,.16)", fluid = false } = {}) {
  const r = rng(seed);
  let v = 0.45;
  const ys = Array.from({ length: points }, () => {
    v = Math.min(0.9, Math.max(0.12, v + (r() - 0.42) * 0.22));
    return v;
  });
  const step = w / (points - 1);
  const pts = ys.map((y, i) => [i * step, h - y * h]);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const id = nextId("ch");
  const gridLines = [0.25, 0.5, 0.75]
    .map((f) => `<line x1="0" x2="${w}" y1="${h * f}" y2="${h * f}" stroke="${grid}" stroke-width="1" vector-effect="non-scaling-stroke"/>`)
    .join("");
  // A fluid chart stretches to its container's width; strokes keep their width.
  const size = fluid ? `width="100%" height="${h}" preserveAspectRatio="none"` : `width="${w}" height="${h}"`;
  return `<svg ${size} viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible">
<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".32"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
${gridLines}
${area ? `<path d="${d} L${w} ${h} L0 ${h} Z" fill="url(#${id})"/>` : ""}
<path d="${d}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
</svg>`;
}

/** Vertical bars in an SVG of w × h. */
export function bars(w, h, { color, seed = 2, count = 12, gap = 8, muted = "rgba(127,127,127,.22)", highlight = -1 } = {}) {
  const r = rng(seed);
  const bw = (w - gap * (count - 1)) / count;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block">${Array.from({ length: count }, (_, i) => {
    const bh = h * (0.25 + r() * 0.7);
    const fill = highlight === -1 || highlight === i ? color : muted;
    return `<rect x="${(i * (bw + gap)).toFixed(1)}" y="${(h - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="${Math.min(6, bw / 3).toFixed(1)}" fill="${fill}"/>`;
  }).join("")}</svg>`;
}

/** A donut showing `share` (0–1). */
export function donut(size, { color, track = "rgba(127,127,127,.2)", share = 0.68, width = 14 } = {}) {
  const r = (size - width) / 2;
  const c = 2 * Math.PI * r;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="display:block;transform:rotate(-90deg)">
<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${track}" stroke-width="${width}"/>
<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${(c * share).toFixed(1)} ${c.toFixed(1)}" stroke-linecap="round"/>
</svg>`;
}

/** A round avatar with initials; `hue` picks its colour. */
export function avatar(initials, { size = 40, hue = 210, sat = 45, light = 62, fg = "#fff" } = {}) {
  return `<span style="display:inline-grid;place-items:center;flex:none;width:${size}px;height:${size}px;border-radius:999px;background:linear-gradient(140deg,hsl(${hue} ${sat}% ${light + 8}%),hsl(${hue + 25} ${sat}% ${light - 12}%));color:${fg};font-size:${Math.round(size * 0.36)}px;font-weight:600;letter-spacing:.02em">${esc(initials)}</span>`;
}

/** A simple outline icon, drawn from a few shapes. */
export function icon(name, { size = 18, color = "currentColor", stroke = 1.8 } = {}) {
  const paths = {
    home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
    tag: '<path d="M4 4h8l8 8-8 8-8-8z"/><circle cx="9" cy="9" r="1.6"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17.5 14c2.2.4 3.6 2.1 4 4.5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    bell: '<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 004 0"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    phone: '<path d="M6 3h3l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v3a2 2 0 01-2 2A16 16 0 014 5a2 2 0 012-2z"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.2-7.5 9.5-4.4-1.3-7.5-4.9-7.5-9.5V6z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z"/><path d="M4 20.5A2.5 2.5 0 016.5 18H20v3H6.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
    pin: '<path d="M12 21s-6.5-6.2-6.5-11.5a6.5 6.5 0 0113 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.3"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 016 0V8"/>',
    paw: '<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6.5" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8 17c0-2.8 1.8-5 4-5s4 2.2 4 5c0 1.5-1.4 2.5-4 2.5S8 18.5 8 17z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    layers: '<path d="M12 4l9 5-9 5-9-5z"/><path d="M3 14l9 5 9-5"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    filter: '<path d="M4 5h16l-6 7.5V19l-4 1.5v-8z"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" style="display:block;flex:none">${paths[name] ?? paths.grid}</svg>`;
}

/** A phone status bar, at the top of a phone screen. */
export function statusBar({ color = "currentColor", pad = "12px 22px 6px" } = {}) {
  return `<div class="row" style="justify-content:space-between;padding:${pad};font-size:13px;font-weight:600;color:${color};direction:ltr">
<span>9:41</span><span class="row" style="gap:5px"><svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1" fill="${color}"/><rect x="4.5" y="5" width="3" height="6" rx="1" fill="${color}"/><rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="${color}"/><rect x="13.5" y="0" width="3" height="11" rx="1" fill="${color}"/></svg><svg width="24" height="11" viewBox="0 0 24 11"><rect x=".5" y=".5" width="20" height="10" rx="3" fill="none" stroke="${color}" opacity=".5"/><rect x="2" y="2" width="15" height="7" rx="1.8" fill="${color}"/><rect x="21.5" y="3.5" width="2" height="4" rx="1" fill="${color}" opacity=".5"/></svg></span></div>`;
}

const METALS = {
  gold: ["#f6e1a8", "#d4af62", "#8f6b2c"],
  silver: ["#f3f5f7", "#c4c9cf", "#7d848c"],
  rose: ["#f6d2c2", "#d79a83", "#8e5441"],
};
const GEMS = {
  sapphire: ["#9bb4ff", "#3956d4", "#162a7a"],
  emerald: ["#9fe3c0", "#2e9e6b", "#11583a"],
  ruby: ["#ffb3bf", "#c7304a", "#6d1022"],
  diamond: ["#ffffff", "#dfe8f5", "#9fb0c8"],
  pearl: ["#ffffff", "#ece6dc", "#b9aea0"],
};

function gradients(metal, gem) {
  const m = nextId("m");
  const g = nextId("g");
  const [m1, m2, m3] = METALS[metal] ?? METALS.gold;
  const [g1, g2, g3] = GEMS[gem] ?? GEMS.diamond;
  return {
    m,
    g,
    defs: `<linearGradient id="${m}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m1}"/><stop offset=".45" stop-color="${m2}"/><stop offset="1" stop-color="${m3}"/></linearGradient>
<radialGradient id="${g}" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${g1}"/><stop offset=".55" stop-color="${g2}"/><stop offset="1" stop-color="${g3}"/></radialGradient>`,
  };
}

/**
 * A piece of jewellery drawn in SVG: ring, band, earrings, cuff or pendant.
 * Shapes only, no photograph.
 */
export function jewel(kind, { size = 200, metal = "gold", gem = "diamond", shadow = true } = {}) {
  const { m, g, defs } = gradients(metal, gem);
  const facets = (cx, cy, s) =>
    `<path d="M${cx - s} ${cy - s * 0.15} L${cx} ${cy - s} L${cx + s} ${cy - s * 0.15} L${cx} ${cy + s * 0.9} Z" fill="url(#${g})"/>
<path d="M${cx - s} ${cy - s * 0.15} L${cx + s} ${cy - s * 0.15} M${cx - s * 0.45} ${cy - s * 0.15} L${cx} ${cy - s} L${cx + s * 0.45} ${cy - s * 0.15} M${cx - s * 0.45} ${cy - s * 0.15} L${cx} ${cy + s * 0.9} L${cx + s * 0.45} ${cy - s * 0.15}" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" fill="none"/>`;
  const shade = shadow ? `<ellipse cx="100" cy="186" rx="58" ry="7" fill="#000" opacity=".28"/>` : "";
  const shapes = {
    ring: `${shade}<ellipse cx="100" cy="122" rx="56" ry="52" fill="none" stroke="url(#${m})" stroke-width="11"/>
<ellipse cx="100" cy="122" rx="56" ry="52" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-dasharray="40 300"/>
<path d="M84 72 L92 60 L108 60 L116 72" fill="none" stroke="url(#${m})" stroke-width="6" stroke-linejoin="round"/>${facets(100, 52, 26)}`,
    band: `${shade}<ellipse cx="100" cy="112" rx="62" ry="56" fill="none" stroke="url(#${m})" stroke-width="16"/>
<ellipse cx="100" cy="112" rx="62" ry="56" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-dasharray="60 400"/>`,
    earrings: `${shade}${[64, 136]
      .map(
        (x) => `<circle cx="${x}" cy="44" r="9" fill="none" stroke="url(#${m})" stroke-width="5"/>
<line x1="${x}" y1="53" x2="${x}" y2="92" stroke="url(#${m})" stroke-width="4"/>${facets(x, 120, 24)}`,
      )
      .join("")}`,
    cuff: `${shade}<path d="M38 128 A62 54 0 1 1 162 128" fill="none" stroke="url(#${m})" stroke-width="26" stroke-linecap="round"/>
<path d="M48 112 A52 44 0 0 1 152 112" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>
<circle cx="100" cy="66" r="9" fill="url(#${g})"/><circle cx="74" cy="74" r="6" fill="url(#${g})"/><circle cx="126" cy="74" r="6" fill="url(#${g})"/>`,
    pendant: `${shade}<path d="M30 10 Q100 120 170 10" fill="none" stroke="url(#${m})" stroke-width="3"/>
<circle cx="100" cy="74" r="7" fill="none" stroke="url(#${m})" stroke-width="4"/>${facets(100, 118, 32)}`,
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 200 200" style="display:block;flex:none;overflow:visible"><defs>${defs}</defs>${shapes[kind] ?? shapes.ring}</svg>`;
}

/** A soft studio backdrop for a piece of jewellery. */
export function stage({ top = "#2a2622", bottom = "#0f0e0d", glow = "rgba(231,180,106,.28)" } = {}) {
  return `background:radial-gradient(60% 50% at 50% 38%, ${glow}, transparent 70%), linear-gradient(180deg, ${top}, ${bottom});`;
}

/** A small logo: a mark and a word. */
export function logo(word, { color = "currentColor", mark = "#e7b46a", size = 16, serif = false } = {}) {
  return `<span class="row" style="gap:9px;font-size:${size}px;font-weight:${serif ? 500 : 700};letter-spacing:${serif ? ".08em" : "-.01em"};color:${color};font-family:${serif ? SERIF : "inherit"}"><span style="width:${size * 0.9}px;height:${size * 0.9}px;border-radius:${serif ? "999px" : "6px"};background:${mark};display:block"></span>${esc(word)}</span>`;
}

/** A design-tool canvas around an artboard, for design-file stand-ins. */
export function designCanvas({ title, artboard, w, h, panel = true }) {
  const side = panel ? 250 : 0;
  return `<div class="col" style="width:100%;height:100%;background:#1e1f22;color:#d7d9de">
<div class="row" style="height:44px;padding:0 16px;gap:14px;background:#2b2d31;border-bottom:1px solid #3a3c41;font-size:13px">
<span class="row" style="gap:6px">${["#ff5f57", "#febc2e", "#28c840"].map((c) => `<i style="width:11px;height:11px;border-radius:99px;background:${c};display:block"></i>`).join("")}</span>
<span style="opacity:.8">${esc(title)}</span><span class="grow"></span>${sk(80, { h: 7, o: 0.3 })}${sk(50, { h: 7, o: 0.3 })}</div>
<div class="row grow" style="align-items:stretch">
<div class="col" style="width:200px;background:#2b2d31;border-right:1px solid #3a3c41;padding:16px;gap:12px">${Array.from({ length: 9 }, (_, i) => `<div class="row" style="gap:8px">${sk(12, { h: 12, o: 0.25, r: 3 })}${sk(60 + ((i * 37) % 70), { h: 7, o: 0.28 })}</div>`).join("")}</div>
<div class="grow" style="position:relative;background-image:radial-gradient(#3a3c41 1px,transparent 1px);background-size:18px 18px;display:grid;place-items:center">
<div style="width:${w}px;height:${h}px;background:#fff;color:#1b1b1f;box-shadow:0 20px 60px rgba(0,0,0,.45);overflow:hidden;position:relative">${artboard}</div></div>
${panel ? `<div class="col" style="width:${side}px;background:#2b2d31;border-left:1px solid #3a3c41;padding:16px;gap:14px">${["Layout", "Fill", "Stroke", "Effects", "Export"].map((t) => `<div class="col" style="gap:8px"><span style="font-size:12px;opacity:.75">${t}</span><div class="row" style="gap:8px">${sk(90, { h: 22, o: 0.18, r: 5 })}${sk(90, { h: 22, o: 0.18, r: 5 })}</div></div>`).join("")}</div>` : ""}
</div></div>`;
}
