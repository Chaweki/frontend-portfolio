// Stand-ins for the author website (Valerio Venturi): home, bibliography,
// a book page, the author page and the contact form, on desktop and phones.
// An invented author; covers are typographic and no person is depicted.
import { SERIF, btn, doc, esc, icon, sk, statusBar } from "../kit.mjs";

const t = { bg: "#f4efe6", panel: "#fbf8f2", text: "#241d18", muted: "rgba(36,29,24,.6)", line: "rgba(36,29,24,.14)", accent: "#7d2a36" };
const NAV = ["Home", "Bibliografia", "Chi sono", "Contatti"];
const BOOKS = [
  { title: "Romanzo demo", top: "#7d2a36", bottom: "#3f1219", ink: "#f4e3c9" },
  { title: "Poesie demo", top: "#2f4a5c", bottom: "#152530", ink: "#efe6d4" },
];

const serif = (size, extra = "") => `font-family:${SERIF};font-weight:400;font-size:${size}px;${extra}`;

function header({ compact = false } = {}) {
  if (compact) return `<div class="row" style="padding:8px 20px 14px;justify-content:space-between"><span style="${serif(20, "letter-spacing:.04em")}">Autore Demo</span>${icon("menu")}</div>`;
  return `<header class="row" style="height:84px;padding:0 80px;gap:40px;border-bottom:1px solid ${t.line}"><span style="${serif(24, "letter-spacing:.04em")}">Autore Demo</span><span class="grow"></span><nav class="row" style="gap:34px;font-size:14px;letter-spacing:.08em;text-transform:uppercase">${NAV.map((n, i) => `<span style="${i === 0 ? `color:${t.accent}` : `color:${t.muted}`}">${n}</span>`).join("")}</nav></header>`;
}

/** A typographic book cover. */
function cover(book, { w = 260 } = {}) {
  const h = w * 1.5;
  return `<div class="col" style="width:${w}px;height:${h}px;flex:none;border-radius:4px 10px 10px 4px;background:linear-gradient(160deg,${book.top},${book.bottom});color:${book.ink};padding:${w * 0.1}px;justify-content:space-between;box-shadow:0 30px 50px rgba(36,29,24,.3), inset 6px 0 0 rgba(0,0,0,.18)">
<span style="font-size:${w * 0.045}px;letter-spacing:.2em;text-transform:uppercase;opacity:.8">Autore Demo</span>
<div class="col" style="gap:${w * 0.05}px"><span style="display:block;width:${w * 0.18}px;height:2px;background:${book.ink};opacity:.7"></span><span style="${serif(w * 0.13, "line-height:1.05")}">${esc(book.title)}</span></div>
<span style="font-size:${w * 0.04}px;opacity:.7;letter-spacing:.15em">EDIZIONE DEMO</span></div>`;
}

/** A framed abstract panel in place of the author's photograph. */
function frame({ w, h }) {
  return `<div style="position:relative;width:${w}px;height:${h}px;flex:none;border-radius:6px;overflow:hidden;background:linear-gradient(170deg,#d9cdbb,#a99579);box-shadow:0 30px 60px rgba(36,29,24,.22)">
<div style="position:absolute;inset:${w * 0.08}px;border:1px solid rgba(255,255,255,.55)"></div>
<span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-55%);${serif(w * 0.55, "color:rgba(255,255,255,.6);line-height:1")}">A</span>
<span style="position:absolute;left:0;right:0;bottom:${w * 0.14}px;text-align:center;font-size:${Math.max(11, w * 0.035)}px;letter-spacing:.2em;color:rgba(255,255,255,.85)">ILLUSTRAZIONE</span></div>`;
}

const para = (n, o = 0.14) => `<div class="col" style="gap:11px">${Array.from({ length: n }, (_, i) => sk(`${[96, 92, 98, 88, 94, 70][i % 6]}%`, { h: 8, o })).join("")}</div>`;

function home() {
  return doc({
    w: 1440,
    h: 1180,
    bg: t.bg,
    fg: t.text,
    tone: "light",
    body: `${header()}
<section class="row" style="padding:80px 80px 60px;gap:90px;align-items:center">
<div class="col grow" style="gap:26px"><span style="font-size:14px;letter-spacing:.2em;text-transform:uppercase;color:${t.accent}">Autore · Scrittore · Poeta</span>
<h1 style="${serif(104, "line-height:.95;letter-spacing:-.02em")}">Autore<br>Demo</h1>${para(3)}<div class="row" style="gap:14px;margin-top:6px">${btn("Bibliografia", { bg: t.accent, fg: "#fff", radius: 2, pad: "15px 26px", size: 13 })}${btn("Chi sono", { bg: "transparent", fg: t.text, border: `1px solid ${t.text}`, radius: 2, pad: "14px 26px", size: 13 })}</div></div>
${frame({ w: 440, h: 540 })}</section>
<section class="row" style="padding:30px 80px;gap:70px;border-top:1px solid ${t.line};align-items:flex-start"><span style="${serif(36)};width:300px">Biografia</span><div class="grow" style="display:grid;grid-template-columns:1fr 1fr;gap:40px">${para(6)}${para(5)}</div></section>`,
  });
}

function shelf() {
  return doc({
    w: 1440,
    h: 888,
    bg: t.bg,
    fg: t.text,
    tone: "light",
    body: `<section class="col" style="padding:70px 80px;gap:48px"><div class="row" style="justify-content:space-between;align-items:flex-end"><h2 style="${serif(56)}">Bibliografia</h2>${sk(260, { h: 8 })}</div>
<div class="row" style="gap:70px;align-items:flex-start">${BOOKS.map((b) => `<div class="row" style="gap:36px;flex:1;align-items:flex-start">${cover(b, { w: 260 })}<div class="col" style="gap:16px;padding-top:20px"><span style="${serif(30)}">${esc(b.title)}</span>${para(4)}<span style="font-size:13px;letter-spacing:.15em;color:${t.accent};text-transform:uppercase">Scopri di più</span></div></div>`).join("")}</div></section>`,
  });
}

function retailers(count = 5) {
  return `<div class="col" style="border-top:1px solid ${t.line}">${Array.from({ length: count }, (_, i) => `<div class="row" style="justify-content:space-between;padding:15px 0;border-bottom:1px solid ${t.line};font-size:15px"><span class="row" style="gap:12px">${icon("book", { size: 18, color: t.accent })}Libreria demo ${String.fromCharCode(65 + i)}</span>${icon("arrow", { size: 16, color: t.muted })}</div>`).join("")}</div>`;
}

function bookPage() {
  return doc({
    w: 1440,
    h: 1260,
    bg: t.bg,
    fg: t.text,
    tone: "light",
    body: `${header()}
<section class="row" style="padding:80px;gap:90px;align-items:flex-start">${cover(BOOKS[0], { w: 420 })}
<div class="col grow" style="gap:24px"><span style="font-size:13px;letter-spacing:.2em;text-transform:uppercase;color:${t.accent}">Romanzo</span><h1 style="${serif(64, "line-height:1")}">${BOOKS[0].title}</h1>${para(6)}
<span style="font-size:13px;letter-spacing:.15em;text-transform:uppercase;color:${t.muted};margin-top:10px">Disponibile presso</span>${retailers(5)}
<div style="margin-top:8px">${btn("Acquista online", { bg: t.accent, fg: "#fff", radius: 2, pad: "17px 34px", size: 14 })}</div></div></section>`,
  });
}

function authorPage() {
  return doc({
    w: 1440,
    h: 740,
    bg: t.panel,
    fg: t.text,
    tone: "light",
    body: `<section class="row" style="padding:70px 80px;gap:80px;align-items:flex-start">${frame({ w: 420, h: 560 })}
<div class="col grow" style="gap:26px"><h2 style="${serif(56)}">Chi sono</h2><blockquote style="${serif(28, "font-style:italic;line-height:1.3;color:" + t.accent)}">“Una citazione di prova, al posto delle parole dell’autore.”</blockquote>${para(5)}
<div class="col" style="gap:12px;margin-top:6px">${[0, 1, 2].map((i) => `<div class="row" style="gap:12px">${icon("star", { size: 16, color: t.accent })}${sk(220 + i * 40, { h: 8, o: 0.2 })}</div>`).join("")}</div></div></section>`,
  });
}

function contact() {
  const box = (label, h = 52) => `<div class="col" style="gap:8px;flex:1"><span style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:${t.muted}">${label}</span><div style="height:${h}px;border-bottom:1px solid ${t.text}"></div></div>`;
  return doc({
    w: 1440,
    h: 690,
    bg: t.bg,
    fg: t.text,
    tone: "light",
    body: `<section class="row" style="padding:70px 80px;gap:90px;align-items:flex-start"><div class="col" style="width:420px;gap:20px"><h2 style="${serif(56)}">Contatti</h2>${para(3)}</div>
<div class="col grow" style="gap:26px"><div class="row" style="gap:30px">${box("Nome")}${box("Email")}</div>${box("Oggetto")}${box("Messaggio", 120)}<div>${btn("Invia", { bg: t.accent, fg: "#fff", radius: 2, pad: "16px 40px", size: 14 })}</div></div></section>`,
  });
}

function phone(kind) {
  const bodies = {
    home: `<div class="col" style="padding:10px 22px;gap:18px"><span style="font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:${t.accent}">Autore · Scrittore · Poeta</span><h1 style="${serif(52, "line-height:.95")}">Autore<br>Demo</h1><div style="display:grid;place-items:center">${frame({ w: 300, h: 340 })}</div><span style="${serif(26)}">Biografia</span>${para(6)}</div>`,
    shelf: `<div class="col" style="padding:10px 22px;gap:22px;align-items:center"><h2 style="${serif(38)};align-self:flex-start">Bibliografia</h2>${cover(BOOKS[0], { w: 250 })}<span style="${serif(24)}">${BOOKS[0].title}</span>${para(3)}<span style="font-size:12px;letter-spacing:.15em;color:${t.accent};text-transform:uppercase">Scopri di più</span></div>`,
    book: `<div class="col" style="padding:10px 22px;gap:16px"><span style="${serif(34, "line-height:1")}">${BOOKS[0].title}</span><span style="font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:${t.muted}">Disponibile presso</span>${retailers(6)}${btn("Acquista online", { bg: t.accent, fg: "#fff", radius: 2, pad: "16px", size: 14 }).replace("display:inline-flex", "display:flex")}${para(4)}</div>`,
  };
  return doc({ w: 780, h: 1688, scale: 2, bg: t.bg, fg: t.text, tone: "light", body: `${statusBar()}${header({ compact: true })}${bodies[kind]}` });
}

export const author = {
  "vv-home": home,
  "vv-shelf": shelf,
  "vv-book": bookPage,
  "vv-author": authorPage,
  "vv-contact": contact,
  "vv-m-home": () => phone("home"),
  "vv-m-shelf": () => phone("shelf"),
  "vv-m-book": () => phone("book"),
};
