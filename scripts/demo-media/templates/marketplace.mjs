// Stand-ins for the tutoring marketplace (Beenajah): home with search, ad
// listings with filters, phone views and two design-file artboards. Tutors
// are invented initials; no photograph of a person is drawn.
import { avatar, btn, chip, designCanvas, doc, esc, icon, logo, sk, statusBar } from "../kit.mjs";

const t = { bg: "#ffffff", soft: "#f6f4fd", text: "#1d1a2b", muted: "rgba(29,26,43,.58)", line: "rgba(29,26,43,.1)", accent: "#6c4bd8", warm: "#ffb547" };
const SUBJECTS = ["Maths", "Physique", "Français", "Anglais", "SVT", "Arabe", "Chimie", "Philo"];
const TUTORS = ["AB", "KL", "SM", "NR", "YD", "FH", "MZ", "LB"];

function nav() {
  return `<header class="row" style="height:72px;padding:0 64px;gap:36px;border-bottom:1px solid ${t.line}">
${logo("Cours Démo", { mark: t.accent, size: 18 })}
<nav class="row" style="gap:26px;font-size:14px;color:${t.muted}"><span>Trouver un cours</span><span>Donner des cours</span><span>Comment ça marche</span></nav>
<span class="grow"></span>${btn("Se connecter", { bg: "transparent", fg: t.text, border: `1px solid ${t.line}`, size: 13, pad: "9px 16px" })}${btn("Publier une annonce", { bg: t.accent, fg: "#fff", size: 13, pad: "10px 16px" })}
</header>`;
}

function search({ compact = false } = {}) {
  const fields = [["book", "Matière"], ["chart", "Niveau"], ["pin", "Région"]];
  return `<div class="row" style="gap:${compact ? 8 : 0}px;${compact ? "flex-direction:column;align-items:stretch" : ""};background:#fff;border-radius:${compact ? 16 : 999}px;padding:${compact ? 12 : 8}px;box-shadow:0 18px 50px rgba(60,40,140,.14);border:1px solid ${t.line}">
${fields.map(([name, label], i) => `<div class="row" style="flex:1;gap:10px;padding:${compact ? "12px" : "10px 20px"};${!compact && i ? `border-left:1px solid ${t.line};` : ""}${compact ? `border:1px solid ${t.line};border-radius:12px;` : ""}">${icon(name, { size: 18, color: t.accent })}<div class="col" style="gap:4px"><span style="font-size:12px;color:${t.muted}">${label}</span>${sk(compact ? 120 : 90, { h: 7, o: 0.25 })}</div></div>`).join("")}
${btn("Rechercher", { bg: t.accent, fg: "#fff", size: 14, pad: compact ? "13px" : "14px 26px" })}</div>`;
}

function adCard(i, { w } = {}) {
  return `<div class="col" style="${w ? `width:${w}px;` : ""}background:#fff;border:1px solid ${t.line};border-radius:16px;padding:16px;gap:12px">
<div class="row" style="gap:12px">${avatar(TUTORS[i % 8], { size: 46, hue: 250 + i * 23, sat: 40 })}<div class="col grow" style="gap:7px">${sk("70%", { h: 8, o: 0.35 })}<span class="row" style="gap:4px;color:${t.warm}">${[0, 1, 2, 3, 4].map(() => icon("star", { size: 12, color: t.warm })).join("")}</span></div></div>
<div class="row" style="gap:6px;flex-wrap:wrap">${chip(SUBJECTS[i % 8], { bg: `${t.accent}14`, fg: t.accent, size: 12 })}${chip(["Lycée", "Collège", "Primaire"][i % 3], { size: 12 })}</div>
<div class="col" style="gap:7px">${sk("94%", { h: 7 })}${sk("72%", { h: 7 })}</div>
<div class="row" style="justify-content:space-between;border-top:1px solid ${t.line};padding-top:12px"><span class="row" style="gap:6px;font-size:13px;color:${t.muted}">${icon("pin", { size: 14 })}${sk(60, { h: 6 })}</span><span style="font-weight:700;font-size:14px">${1200 + (i % 4) * 300} DA/h</span></div>
</div>`;
}

function home() {
  return doc({
    w: 1440,
    h: 1100,
    bg: t.bg,
    fg: t.text,
    tone: "light",
    body: `${nav()}
<section class="col" style="align-items:center;gap:26px;padding:76px 64px 60px;background:radial-gradient(60% 80% at 50% 0%, #efe9ff, #fff)">
${chip("Cours particuliers · démo", { bg: `${t.accent}14`, fg: t.accent })}
<h1 style="font-size:56px;font-weight:700;letter-spacing:-.025em;text-align:center;line-height:1.05;max-width:820px">Trouvez le professeur qu’il vous faut, près de chez vous</h1>
<div class="col" style="gap:9px;align-items:center">${sk(520, { h: 9 })}${sk(380, { h: 9 })}</div>
<div style="width:980px;margin-top:12px">${search()}</div>
<div class="row" style="gap:10px;margin-top:4px">${SUBJECTS.slice(0, 6).map((s) => chip(s, { bg: "#fff", size: 13, pad: "7px 14px" }).replace("background:#fff", `background:#fff;border:1px solid ${t.line}`)).join("")}</div>
</section>
<section class="col" style="padding:24px 64px;gap:18px"><div class="row" style="justify-content:space-between"><span style="font-size:24px;font-weight:700">Annonces récentes</span><span style="color:${t.accent};font-size:14px;font-weight:600">Tout voir</span></div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:18px">${[0, 1, 2, 3].map((i) => adCard(i)).join("")}</div></section>`,
  });
}

function listing() {
  const groups = [["Matière", SUBJECTS.slice(0, 5)], ["Niveau", ["Primaire", "Collège", "Lycée", "Université"]], ["Format", ["À domicile", "En ligne", "En groupe"]]];
  return doc({
    w: 1440,
    h: 1100,
    bg: "#faf9fe",
    fg: t.text,
    tone: "light",
    body: `${nav()}
<div class="row" style="padding:22px 64px 0;gap:12px"><span style="font-size:26px;font-weight:700">Toutes les annonces</span>${chip("128 résultats (démo)", { size: 12 })}<span class="grow"></span>${btn("Trier : pertinence", { bg: "#fff", fg: t.text, border: `1px solid ${t.line}`, size: 13, pad: "9px 14px", radius: 10 })}</div>
<div class="row" style="padding:20px 64px;gap:22px;align-items:flex-start">
<aside class="col" style="width:260px;flex:none;background:#fff;border:1px solid ${t.line};border-radius:16px;padding:20px;gap:22px"><span class="row" style="gap:8px;font-weight:700">${icon("filter", { size: 16 })}Filtres</span>
${groups.map(([title, items]) => `<div class="col" style="gap:10px"><span style="font-size:12px;color:${t.muted};text-transform:uppercase;letter-spacing:.05em">${title}</span>${items.map((item, i) => `<div class="row" style="gap:10px;font-size:14px"><span style="width:17px;height:17px;border-radius:5px;border:1.5px solid ${i === 0 ? t.accent : t.line};background:${i === 0 ? t.accent : "#fff"};display:grid;place-items:center">${i === 0 ? icon("check", { size: 11, color: "#fff", stroke: 3 }) : ""}</span>${esc(item)}</div>`).join("")}</div>`).join("")}
<div class="col" style="gap:10px"><span style="font-size:12px;color:${t.muted};text-transform:uppercase;letter-spacing:.05em">Prix par heure</span><div style="height:4px;border-radius:9px;background:${t.line};position:relative"><i style="position:absolute;left:15%;right:30%;top:0;bottom:0;background:${t.accent};border-radius:9px;display:block"></i></div></div>
</aside>
<div class="grow" style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => adCard(i + 2)).join("")}</div>
</div>`,
  });
}

function tile() {
  return doc({
    w: 1200,
    h: 750,
    bg: "#efe9ff",
    fg: t.text,
    tone: "light",
    body: `<div style="position:absolute;inset:0;background:radial-gradient(70% 90% at 50% 0%, #e7defd, #f8f6ff)"></div>
<div class="col" style="position:absolute;left:70px;top:70px;width:520px;gap:22px">${logo("Cours Démo", { mark: t.accent, size: 18 })}
<h1 style="font-size:46px;font-weight:700;letter-spacing:-.025em;line-height:1.05">Le bon professeur, près de chez vous</h1>
<div class="col" style="gap:9px">${sk("90%", { h: 9 })}${sk("70%", { h: 9 })}</div>
<div style="width:500px">${search({ compact: true })}</div></div>
<div class="col" style="position:absolute;right:70px;top:90px;width:430px;gap:16px">${[0, 1, 2].map((i) => adCard(i, { w: 430 })).join("")}</div>`,
  });
}

function phone(kind) {
  const body =
    kind === "home"
      ? `<div class="col" style="gap:16px;padding:14px 18px;background:radial-gradient(90% 60% at 50% 0%, #efe9ff, #fff)">${chip("Cours particuliers · démo", { bg: `${t.accent}14`, fg: t.accent, size: 11 })}<h1 style="font-size:30px;font-weight:700;line-height:1.08;letter-spacing:-.02em">Trouvez le professeur qu’il vous faut</h1>${search({ compact: true })}</div><div class="col" style="gap:12px;padding:16px 18px"><span style="font-weight:700;font-size:17px">Annonces récentes</span>${adCard(0)}</div>`
      : `<div class="row" style="gap:8px;padding:12px 18px;overflow:hidden">${["Matière", "Niveau", "Région", "Prix"].map((f, i) => chip(f, { bg: i === 0 ? t.accent : "#fff", fg: i === 0 ? "#fff" : t.text, size: 12, pad: "8px 12px" }).replace("background:#fff", `background:#fff;border:1px solid ${t.line}`)).join("")}</div>
<div class="col" style="margin:4px 18px;padding:16px;border-radius:16px;border:1px solid ${t.line};gap:14px;background:#fff;box-shadow:0 12px 30px rgba(60,40,140,.1)"><span class="row" style="gap:8px;font-weight:700">${icon("filter", { size: 16 })}Filtres</span>${["Maths", "Physique", "Chimie"].map((s, i) => `<div class="row" style="gap:10px;font-size:14px"><span style="width:17px;height:17px;border-radius:5px;border:1.5px solid ${i === 0 ? t.accent : t.line};background:${i === 0 ? t.accent : "#fff"};display:grid;place-items:center">${i === 0 ? icon("check", { size: 11, color: "#fff", stroke: 3 }) : ""}</span>${s}</div>`).join("")}${btn("Voir 32 annonces", { bg: t.accent, fg: "#fff", size: 14, pad: "12px", radius: 12 })}</div>
<div class="col" style="gap:12px;padding:14px 18px">${adCard(3)}</div>`;
  return doc({
    w: 469,
    h: 1015,
    bg: t.bg,
    fg: t.text,
    tone: "light",
    body: `${statusBar()}<div class="row" style="padding:8px 18px 12px;justify-content:space-between">${logo("Cours Démo", { mark: t.accent, size: 16 })}${icon("menu")}</div>${body}`,
  });
}

function artboardAds() {
  const rows = [0, 1, 2, 3];
  return `<div class="row" style="height:100%;align-items:stretch;font-size:11px">
<div class="col" style="width:150px;background:#faf9fe;border-right:1px solid ${t.line};padding:14px 10px;gap:6px">${logo("Cours Démo", { mark: t.accent, size: 12 })}<span style="height:10px"></span>${["Mes annonces", "Messages", "Profil", "Paramètres"].map((l, i) => `<span style="padding:7px 9px;border-radius:7px;${i === 0 ? `background:${t.accent}14;color:${t.accent};font-weight:600` : `color:${t.muted}`}">${l}</span>`).join("")}</div>
<div class="col grow" style="padding:16px 18px;gap:12px"><div class="row" style="justify-content:space-between"><b style="font-size:16px">Mes annonces</b>${btn("Nouvelle annonce", { bg: t.accent, fg: "#fff", size: 10.5, pad: "7px 11px" })}</div>
${rows.map((i) => `<div class="row" style="gap:10px;padding:10px;border:1px solid ${t.line};border-radius:10px">${avatar(TUTORS[i], { size: 30, hue: 260 + i * 30, sat: 35 })}<div class="col grow" style="gap:5px">${sk("60%", { h: 6, o: 0.3 })}${sk("35%", { h: 5, o: 0.12 })}</div>${chip(SUBJECTS[i], { bg: `${t.accent}14`, fg: t.accent, size: 10 })}${chip(i === 2 ? "En pause" : "Active", { size: 10, bg: i === 2 ? "#fff3dc" : "#e6f7ee", fg: i === 2 ? "#b37400" : "#1c8a4a" })}</div>`).join("")}</div></div>`;
}

function artboardForm() {
  const fieldBox = (label, h = 30) => `<div class="col" style="gap:5px;flex:1"><span style="font-size:10.5px;color:${t.muted}">${label}</span><div style="height:${h}px;border:1px solid ${t.line};border-radius:8px;display:flex;align-items:${h > 40 ? "flex-start" : "center"};padding:${h > 40 ? 9 : 0}px 9px">${sk("55%", { h: 5 })}</div></div>`;
  return `<div class="col" style="height:100%;padding:18px 22px;gap:12px;font-size:11px">
<div class="row" style="justify-content:space-between">${logo("Cours Démo", { mark: t.accent, size: 12 })}${avatar("AB", { size: 26, hue: 260, sat: 30 })}</div>
<b style="font-size:17px">Créer une annonce</b>
<div class="row" style="gap:8px">${["Matière", "Niveau", "Tarif", "Publier"].map((s, i) => `<span class="row" style="gap:6px;color:${i === 0 ? t.accent : t.muted}"><i style="width:18px;height:18px;border-radius:99px;display:grid;place-items:center;font-style:normal;font-size:10px;font-weight:700;background:${i === 0 ? t.accent : t.line};color:${i === 0 ? "#fff" : t.muted}">${i + 1}</i>${s}</span>`).join(`<span style="width:24px;height:1px;background:${t.line}"></span>`)}</div>
<div class="row" style="gap:10px">${fieldBox("Matière")}${fieldBox("Niveau")}</div>
${fieldBox("Titre de l’annonce")}
${fieldBox("Description", 90)}
<div class="row" style="gap:10px">${fieldBox("Tarif par heure")}${fieldBox("Région")}${fieldBox("Format")}</div>
<div class="row" style="gap:8px;justify-content:flex-end;margin-top:auto">${btn("Brouillon", { bg: "#fff", fg: t.text, border: `1px solid ${t.line}`, size: 11, pad: "8px 14px" })}${btn("Continuer", { bg: t.accent, fg: "#fff", size: 11, pad: "8px 14px" })}</div></div>`;
}

export const marketplace = {
  "bn-home": home,
  "bn-cours": listing,
  "bn-tile": tile,
  "bn-m-home": () => phone("home"),
  "bn-m-cours": () => phone("cours"),
  "bn-xd-annonces": () => doc({ w: 1440, h: 807, bg: "#1e1f22", fg: "#d7d9de", body: designCanvas({ title: "Annonces · design file (demo)", artboard: artboardAds(), w: 700, h: 560 }) }),
  "bn-xd-form": () => doc({ w: 1440, h: 844, bg: "#1e1f22", fg: "#d7d9de", body: designCanvas({ title: "Créer une annonce · design file (demo)", artboard: artboardForm(), w: 640, h: 600 }) }),
};
