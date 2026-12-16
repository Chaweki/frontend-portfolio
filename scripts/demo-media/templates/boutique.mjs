// Stand-ins for the boutique storefront (Maison Ondaine): a fictional jewellery
// shop drawn with SVG pieces on soft stages. No product photograph is used.
import { ARABIC, SERIF, btn, chip, doc, esc, icon, jewel, logo, sk, stage, statusBar } from "../kit.mjs";

const THEMES = {
  dark: { bg: "#0e0d0c", fg: "#f2ede4", muted: "rgba(242,237,228,.6)", line: "rgba(242,237,228,.12)", raised: "#1a1816", accent: "#e1bd7a", stageTop: "#2b2621", stageBottom: "#0e0d0c", tone: "dark" },
  light: { bg: "#f4efe7", fg: "#211d19", muted: "rgba(33,29,25,.6)", line: "rgba(33,29,25,.12)", raised: "#ebe4d8", accent: "#9a7434", stageTop: "#fbf7f0", stageBottom: "#e6dccb", tone: "light" },
};

const COPY = {
  fr: { brand: "Atelier Démo", nav: ["Nouveautés", "Bagues", "Boucles", "Maison"], eyebrow: "Scène · Aube", title: "Nouvelles pièces, en lumière", cta: "Découvrir la scène", list: "Voir en liste", product: "Bague démo", price: "1 250 €", add: "Ajouter au panier", loupe: "Loupe" },
  ar: { brand: "متجر تجريبي", nav: ["جديد", "خواتم", "أقراط", "عن المتجر"], eyebrow: "مجموعة جديدة", title: "قطع جديدة في الضوء", cta: "اكتشف", list: "عرض كقائمة", product: "خاتم تجريبي", price: "1 250 €", add: "أضف إلى السلة", loupe: "مكبّر" },
};

const ORBIT = [
  { kind: "earrings", gem: "emerald", metal: "gold" },
  { kind: "cuff", gem: "diamond", metal: "silver" },
  { kind: "pendant", gem: "ruby", metal: "rose" },
  { kind: "band", gem: "diamond", metal: "gold" },
];

/** Pieces on an elliptical turning display, the front piece largest. */
function turntable({ w, h, theme, front = 260 }) {
  const t = THEMES[theme];
  const cx = w / 2;
  const floorY = h * 0.76;
  const slots = [
    { x: cx - w * 0.33, y: floorY - h * 0.2, s: 0.42 },
    { x: cx - w * 0.17, y: floorY - h * 0.33, s: 0.34 },
    { x: cx + w * 0.17, y: floorY - h * 0.33, s: 0.34 },
    { x: cx + w * 0.33, y: floorY - h * 0.2, s: 0.42 },
  ];
  const items = ORBIT.map((piece, i) => {
    const slot = slots[i];
    const size = front * slot.s * 1.4;
    return `<div style="position:absolute;left:${slot.x - size / 2}px;top:${slot.y - size / 2}px;opacity:${0.55 + slot.s}">${jewel(piece.kind, { size, metal: piece.metal, gem: piece.gem })}</div>`;
  }).join("");
  return `<div style="position:absolute;inset:0;${stage({ top: t.stageTop, bottom: t.stageBottom, glow: theme === "dark" ? "rgba(225,189,122,.22)" : "rgba(154,116,52,.16)" })}">
<div style="position:absolute;left:${cx - w * 0.42}px;top:${floorY - h * 0.1}px;width:${w * 0.84}px;height:${h * 0.2}px;border-radius:50%;border:1px solid ${t.line};background:radial-gradient(closest-side, ${theme === "dark" ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.05)"}, transparent)"></div>
${items}
<div style="position:absolute;left:${cx - front / 2}px;top:${floorY - front * 0.92}px">${jewel("ring", { size: front, metal: "gold", gem: "sapphire" })}</div>
</div>`;
}

function header({ copy, t, rtl }) {
  return `<header class="row" style="height:76px;padding:0 56px;gap:40px;border-bottom:1px solid ${t.line};position:relative;z-index:2">
${logo(copy.brand, { mark: t.accent, size: 17, serif: !rtl })}
<nav class="row" style="gap:28px;font-size:14px;color:${t.muted}">${copy.nav.map((n) => `<span>${esc(n)}</span>`).join("")}</nav>
<span class="grow"></span>
<span class="row" style="gap:18px;color:${t.fg}">${icon("search")}${icon("heart")}${icon("bag")}</span>
</header>`;
}

function home({ theme, lang }) {
  const t = THEMES[theme];
  const copy = COPY[lang];
  const rtl = lang === "ar";
  return doc({
    w: 1440,
    h: 900,
    bg: t.bg,
    fg: t.fg,
    tone: t.tone,
    dir: rtl ? "rtl" : "ltr",
    lang,
    font: rtl ? ARABIC : undefined,
    body: `${header({ copy, t, rtl })}
<section style="position:relative;height:824px">
<div style="position:absolute;inset:0">${turntable({ w: 1440, h: 824, theme, front: 300 })}</div>
<div class="col" style="position:absolute;inset-inline-start:56px;top:90px;gap:22px;max-width:440px">
${chip(copy.eyebrow, { bg: t.raised, fg: t.accent })}
<h1 style="font-family:${rtl ? ARABIC : SERIF};font-weight:400;font-size:58px;line-height:1.05;letter-spacing:${rtl ? 0 : "-.02em"}">${esc(copy.title)}</h1>
<div class="col" style="gap:9px">${sk("92%", { h: 9 })}${sk("74%", { h: 9 })}</div>
<div class="row" style="gap:12px;margin-top:8px">${btn(copy.cta, { bg: t.fg, fg: t.bg })}${btn(copy.list, { bg: "transparent", fg: t.fg, border: `1px solid ${t.line}` })}</div>
</div>
<div class="row" style="position:absolute;bottom:40px;inset-inline-start:56px;gap:10px">${[1, 0, 0, 0, 0].map((on) => `<i style="display:block;width:${on ? 28 : 8}px;height:8px;border-radius:99px;background:${on ? t.accent : t.line}"></i>`).join("")}</div>
</section>`,
  });
}

/** A loupe: a circle showing the stone at a larger scale. */
function loupe({ x, y, r, t }) {
  return `<div style="position:absolute;left:${x - r}px;top:${y - r}px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;overflow:hidden;border:2px solid ${t.accent};box-shadow:0 24px 60px rgba(0,0,0,.45);${stage({ top: "#3a332b", bottom: "#121110", glow: "rgba(255,255,255,.12)" })}">
<div style="position:absolute;left:${r - 330}px;top:${r - 160}px">${jewel("ring", { size: 660, gem: "sapphire", shadow: false })}</div></div>`;
}

function productPage({ lang, w, h }) {
  const t = THEMES.dark;
  const copy = COPY[lang];
  const rtl = lang === "ar";
  return doc({
    w,
    h,
    bg: t.bg,
    fg: t.fg,
    tone: "dark",
    dir: rtl ? "rtl" : "ltr",
    lang,
    font: rtl ? ARABIC : undefined,
    body: `<div class="row" style="height:100%;align-items:stretch">
<div style="position:relative;width:58%;${stage({ top: "#2a2520", bottom: "#0f0e0d" })}">
<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-56%)">${jewel("ring", { size: 460, gem: "sapphire" })}</div>
${loupe({ x: rtl ? 620 : 300, y: h * 0.34, r: 150, t })}
<span style="position:absolute;bottom:28px;inset-inline-start:28px">${chip(copy.loupe, { bg: "rgba(255,255,255,.1)", fg: t.fg })}</span>
</div>
<div class="col grow" style="padding:72px 64px;gap:26px">
<div class="row" style="gap:8px;color:${t.muted}">${sk(70, { h: 7 })}<span>/</span>${sk(90, { h: 7 })}</div>
<h1 style="font-family:${rtl ? ARABIC : SERIF};font-weight:400;font-size:52px;line-height:1.05">${esc(copy.product)}</h1>
<span style="font-size:22px;color:${t.accent}">${copy.price}</span>
<div class="col" style="gap:10px;margin-top:6px">${sk("90%", { h: 9 })}${sk("84%", { h: 9 })}${sk("62%", { h: 9 })}</div>
<div class="row" style="gap:10px;margin-top:8px">${["#3956d4", "#2e9e6b", "#c7304a", "#dfe8f5"].map((c, i) => `<i style="display:block;width:30px;height:30px;border-radius:99px;background:${c};outline:${i === 0 ? `2px solid ${t.accent}` : "none"};outline-offset:3px"></i>`).join("")}</div>
<div class="row" style="gap:10px;flex-wrap:wrap">${["48", "50", "52", "54", "56"].map((s, i) => `<span style="display:grid;place-items:center;width:52px;height:40px;border-radius:10px;border:1px solid ${i === 2 ? t.fg : t.line};font-size:14px">${s}</span>`).join("")}</div>
<div style="margin-top:10px">${btn(copy.add, { bg: t.fg, fg: t.bg, pad: "16px 28px", size: 15 })}</div>
<div class="col" style="gap:14px;margin-top:auto;border-top:1px solid ${t.line};padding-top:22px">${[0, 1, 2].map(() => `<div class="row" style="justify-content:space-between">${sk(160, { h: 8 })}${icon("plus", { size: 16 })}</div>`).join("")}</div>
</div></div>`,
  });
}

function loupeDetail() {
  const t = THEMES.dark;
  return doc({
    w: 1100,
    h: 1100,
    bg: "#0b0a09",
    fg: t.fg,
    body: `<div style="position:absolute;inset:60px;border-radius:50%;overflow:hidden;border:3px solid ${t.accent};${stage({ top: "#3b342b", bottom: "#0d0c0b", glow: "rgba(255,255,255,.14)" })}">
<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-34%)">${jewel("ring", { size: 1500, gem: "sapphire", shadow: false })}</div></div>
${[0, 90, 180, 270].map((a) => `<i style="position:absolute;left:546px;top:20px;width:8px;height:40px;border-radius:4px;background:${t.accent};transform-origin:4px 530px;transform:rotate(${a}deg);display:block"></i>`).join("")}`,
  });
}

function selection() {
  const t = THEMES.dark;
  const pieces = [
    { kind: "ring", gem: "sapphire", metal: "gold" },
    { kind: "earrings", gem: "emerald", metal: "gold" },
    { kind: "cuff", gem: "diamond", metal: "silver" },
    { kind: "pendant", gem: "ruby", metal: "rose" },
    { kind: "band", gem: "diamond", metal: "gold" },
    { kind: "ring", gem: "emerald", metal: "silver" },
  ];
  return doc({
    w: 1440,
    h: 560,
    bg: t.bg,
    fg: t.fg,
    body: `<div class="col" style="padding:40px 56px;gap:26px;height:100%">
<div class="row" style="justify-content:space-between"><span style="font-family:${SERIF};font-size:28px">Sélection · 6 pièces</span><span class="row" style="gap:10px">${chip("Scène", { bg: "transparent", fg: t.muted })}${chip("Liste", { bg: t.raised, fg: t.fg })}</span></div>
<div class="row grow" style="gap:18px;align-items:stretch">${pieces
      .map(
        (p, i) => `<div class="col card grow" style="background:${t.raised};padding:18px;gap:14px;border:1px solid ${t.line}">
<div style="flex:1;border-radius:10px;display:grid;place-items:center;${stage({ top: "#25211d", bottom: "#141210", glow: "rgba(225,189,122,.16)" })}">${jewel(p.kind, { size: 150, gem: p.gem, metal: p.metal })}</div>
<div class="row" style="justify-content:space-between">${sk(90 + (i % 3) * 20, { h: 8, o: 0.3 })}<span style="font-size:13px;color:${t.accent}">${880 + i * 140} €</span></div></div>`,
      )
      .join("")}</div></div>`,
  });
}

function turntableBoard() {
  const t = THEMES.dark;
  return doc({ w: 1140, h: 610, bg: t.bg, fg: t.fg, body: turntable({ w: 1140, h: 610, theme: "dark", front: 250 }) });
}

function studioRender() {
  return doc({
    w: 1408,
    h: 768,
    bg: "#d9cbb5",
    fg: "#2b2620",
    tone: "light",
    body: `<div style="position:absolute;inset:0;background:radial-gradient(70% 80% at 62% 30%, #f6efe3, #cdbb9f 70%, #a8916f)"></div>
<div style="position:absolute;left:620px;top:470px;width:520px;height:180px;border-radius:50%;background:radial-gradient(closest-side, rgba(60,45,25,.35), transparent)"></div>
<div style="position:absolute;left:560px;top:520px;width:640px;height:250px;border-radius:24px 24px 0 0;background:linear-gradient(180deg,#efe6d8,#d6c6ad)"></div>
<div style="position:absolute;left:700px;top:120px">${jewel("ring", { size: 420, gem: "diamond", metal: "gold" })}</div>
<div class="col" style="position:absolute;left:96px;top:290px;gap:12px;color:#4a3f33">${sk(220, { h: 9, o: 0.25 })}${sk(160, { h: 9, o: 0.2 })}</div>`,
  });
}

function phoneHome({ theme }) {
  const t = THEMES[theme];
  const copy = COPY.fr;
  return doc({
    w: 390,
    h: 844,
    bg: t.bg,
    fg: t.fg,
    tone: t.tone,
    body: `${statusBar()}
<div class="row" style="padding:10px 20px;justify-content:space-between">${logo(copy.brand, { mark: t.accent, size: 15, serif: true })}<span class="row" style="gap:14px">${icon("bag")}${icon("menu")}</span></div>
<div class="col" style="padding:18px 20px 0;gap:12px">${chip(copy.eyebrow, { bg: t.raised, fg: t.accent, size: 11 })}
<h1 style="font-family:${SERIF};font-weight:400;font-size:34px;line-height:1.08">${esc(copy.title)}</h1></div>
<div style="position:relative;height:430px;margin-top:10px">${turntable({ w: 390, h: 430, theme, front: 190 })}</div>
<div class="col" style="padding:0 20px;gap:10px">${btn(copy.cta, { bg: t.fg, fg: t.bg, pad: "14px 20px" })}${btn(copy.list, { bg: "transparent", fg: t.fg, border: `1px solid ${t.line}`, pad: "13px 20px" })}</div>`,
  });
}

function phoneProduct() {
  const t = THEMES.dark;
  const copy = COPY.fr;
  return doc({
    w: 780,
    h: 1688,
    scale: 2,
    bg: t.bg,
    fg: t.fg,
    body: `${statusBar()}
<div class="row" style="padding:10px 20px;justify-content:space-between">${icon("arrow", { size: 20 })}${logo(copy.brand, { mark: t.accent, size: 14, serif: true })}${icon("bag")}</div>
<div style="position:relative;height:390px;margin:8px 16px 0;border-radius:18px;overflow:hidden;${stage({ top: "#2a2520", bottom: "#0f0e0d" })}">
<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-55%)">${jewel("ring", { size: 270, gem: "sapphire" })}</div>
<span class="row" style="position:absolute;right:14px;bottom:14px;gap:6px;padding:8px 12px;border-radius:99px;background:rgba(255,255,255,.12);font-size:12px;font-weight:600">${icon("search", { size: 14 })}${copy.loupe}</span></div>
<div class="row" style="justify-content:center;gap:6px;margin-top:12px">${[1, 0, 0, 0].map((on) => `<i style="display:block;width:${on ? 18 : 6}px;height:6px;border-radius:9px;background:${on ? t.accent : t.line}"></i>`).join("")}</div>
<div class="col" style="padding:18px 20px;gap:12px">
<h1 style="font-family:${SERIF};font-weight:400;font-size:30px">${esc(copy.product)}</h1>
<span style="font-size:17px;color:${t.accent}">${copy.price}</span>
<div class="col" style="gap:8px">${sk("94%", { h: 8 })}${sk("80%", { h: 8 })}${sk("56%", { h: 8 })}</div>
<div class="row" style="gap:8px;margin-top:6px">${["48", "50", "52", "54"].map((s, i) => `<span style="display:grid;place-items:center;width:52px;height:38px;border-radius:10px;border:1px solid ${i === 1 ? t.fg : t.line};font-size:13px">${s}</span>`).join("")}</div>
<div style="margin-top:10px">${btn(copy.add, { bg: t.fg, fg: t.bg, pad: "15px 24px" })}</div></div>`,
  });
}

export const boutique = {
  "jw-home-dark": () => home({ theme: "dark", lang: "fr" }),
  "jw-home-light": () => home({ theme: "light", lang: "fr" }),
  "jw-home-ar-dark": () => home({ theme: "dark", lang: "ar" }),
  "jw-home-ar-light": () => home({ theme: "light", lang: "ar" }),
  "jw-loupe": () => productPage({ lang: "fr", w: 1600, h: 1077 }),
  "jw-loupe-ar": () => productPage({ lang: "ar", w: 1600, h: 1005 }),
  "jw-loupe-detail": loupeDetail,
  "jw-selection-dark": selection,
  "jw-turntable-dark": turntableBoard,
  "jw-photo-celeste": studioRender,
  "jw-mobile-dark": () => phoneHome({ theme: "dark" }),
  "jw-mobile-light": () => phoneHome({ theme: "light" }),
  "jw-mobile-product": phoneProduct,
};
