// Stand-ins for the studio ERP (India Mahdavi ERP): module home, product
// lists with filters, collections and projects. Codes, prices and names are
// drawn as masked bars, as they were masked in the original screens.
import { chip, doc, esc, icon, sk } from "../kit.mjs";
import { panel, shell, table } from "./shell.mjs";

const t = { bg: "#f7f4ef", panel: "#ffffff", side: "#fbf9f6", input: "#faf8f4", line: "rgba(35,32,28,.1)", text: "#23201c", muted: "rgba(35,32,28,.55)", accent: "#b5523b", activeBg: "rgba(181,82,59,.1)", good: "#3f8f5a", warn: "#c98a1b", radius: 12 };

const NAV = [
  ["home", "Home"],
  ["box", "Products"],
  ["tag", "Prices"],
  ["layers", "Stock"],
  ["file", "Quotes"],
  ["bag", "Orders"],
  ["chart", "Invoices"],
  ["grid", "Projects"],
];

const masked = (w) => `<span style="display:inline-block;width:${w}px;height:14px;border-radius:4px;background:repeating-linear-gradient(90deg,rgba(35,32,28,.22) 0 6px,rgba(35,32,28,.12) 6px 12px)"></span>`;
const swatch = (c) => `<span style="width:34px;height:34px;border-radius:8px;flex:none;background:${c};box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)"></span>`;
const COLORS = ["#e9b8a7", "#9fbfa8", "#e6cf8f", "#a9b7d8", "#d7a3b8", "#c9b79c", "#8fb3b0"];

function frame({ w, h, active, title, subtitle, actions = "", content }) {
  return doc({ w, h, bg: t.bg, fg: t.text, tone: "light", body: shell(t, { brand: "Studio ERP", nav: NAV, active, title, subtitle, actions, content, sidebar: 200 }) });
}

function home() {
  const modules = [
    ["box", "Products"], ["tag", "Prices"], ["layers", "Stock"], ["file", "Quotes"],
    ["bag", "Orders"], ["chart", "Invoices"], ["grid", "Projects"], ["users", "Clients"],
  ];
  const cx = 420;
  const cy = 300;
  const r = 230;
  const tiles = modules
    .map(([name, label], i) => {
      const a = (i / modules.length) * Math.PI * 2 - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      return `<div class="col" style="position:absolute;left:${x - 62}px;top:${y - 48}px;width:124px;height:96px;align-items:center;justify-content:center;gap:10px;background:${t.panel};border:1px solid ${t.line};border-radius:16px;box-shadow:0 8px 24px rgba(35,32,28,.06);font-size:13.5px;font-weight:600"><span style="width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:${COLORS[i % COLORS.length]}55;color:${t.accent}">${icon(name, { size: 20 })}</span>${esc(label)}</div>`;
    })
    .join("");
  return frame({
    w: 1080,
    h: 825,
    active: 0,
    title: "Home",
    subtitle: "One entry per module",
    content: `<div class="grow" style="position:relative">
<div style="position:absolute;left:${cx - r}px;top:${cy - r}px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;border:1.5px dashed ${t.line}"></div>
<div class="col" style="position:absolute;left:${cx - 80}px;top:${cy - 80}px;width:160px;height:160px;border-radius:50%;background:${t.accent};color:#fff;align-items:center;justify-content:center;gap:6px;box-shadow:0 18px 40px rgba(181,82,59,.3)"><span style="font-size:18px;font-weight:700">Studio</span><span style="font-size:12px;opacity:.8">ERP · demo</span></div>
${tiles}</div>`,
  });
}

function productRows(count, seed = 0) {
  const families = ["Armchair", "Side table", "Rug", "Lamp", "Sofa", "Mirror", "Stool", "Vase"];
  const finishes = ["Velvet", "Lacquer", "Ceramic", "Brass", "Wool", "Glass"];
  return Array.from({ length: count }, (_, i) => {
    const k = i + seed;
    return [
      `${swatch(COLORS[k % COLORS.length])}<span class="col" style="gap:6px">${masked(70)}${sk(90, { h: 6, o: 0.12 })}</span>`,
      esc(families[k % families.length]),
      esc(finishes[(k * 3) % finishes.length]),
      `${40 + ((k * 17) % 60)} × ${30 + ((k * 11) % 50)} cm`,
      masked(56),
    ];
  });
}

function filters() {
  const groups = [
    ["Collection", ["Collection A", "Collection B", "Collection C"]],
    ["Family", ["Seating", "Tables", "Lighting"]],
    ["Finish", ["Velvet", "Lacquer", "Brass"]],
  ];
  return frame({
    w: 1172,
    h: 762,
    active: 1,
    title: "Products",
    subtitle: "Advanced search · codes and prices masked",
    actions: chip("Filters · 3", { bg: t.activeBg, fg: t.accent }),
    content: `<div class="row grow" style="gap:16px;align-items:stretch;min-height:0">
${panel(t, { title: "Advanced search", body: groups.map(([title, items]) => `<div class="col" style="gap:9px"><span style="font-size:12px;color:${t.muted};text-transform:uppercase;letter-spacing:.05em">${title}</span>${items.map((item, i) => `<div class="row" style="gap:9px;font-size:13.5px"><span style="width:16px;height:16px;border-radius:4px;border:1.5px solid ${i === 0 ? t.accent : t.line};background:${i === 0 ? t.accent : "transparent"};display:grid;place-items:center">${i === 0 ? icon("check", { size: 11, color: "#fff", stroke: 3 }) : ""}</span>${item}</div>`).join("")}</div>`).join("") + `<div class="col" style="gap:9px"><span style="font-size:12px;color:${t.muted};text-transform:uppercase;letter-spacing:.05em">Width (cm)</span><div style="height:4px;border-radius:9px;background:${t.line};position:relative"><i style="position:absolute;left:20%;right:35%;top:0;bottom:0;background:${t.accent};border-radius:9px;display:block"></i></div></div>`, style: "width:230px;flex:none" })}
${panel(t, { body: table(t, { head: ["Product", "Family", "Finish", "Size", "Price"], rows: productRows(7), widths: [1.6, 1, 1, 1, 0.7], rowHeight: 58 }), style: "flex:1" })}
</div>`,
  });
}

function products() {
  const collections = ["Collection A", "Collection B", "Collection C", "Collection D", "Collection E"];
  return frame({
    w: 1092,
    h: 738,
    active: 1,
    title: "Products",
    subtitle: "By collection · codes and prices masked",
    content: `<div class="row grow" style="gap:16px;align-items:stretch;min-height:0">
${panel(t, { title: "Collections", body: collections.map((c, i) => `<div class="row" style="justify-content:space-between;padding:9px 10px;border-radius:9px;font-size:13.5px;${i === 1 ? `background:${t.activeBg};color:${t.accent};font-weight:600` : ""}">${c}<span style="font-size:12px;color:${t.muted}">${[48, 36, 22, 17, 9][i]}</span></div>`).join(""), style: "width:210px;flex:none;gap:6px" })}
${panel(t, { body: table(t, { head: ["Product", "Family", "Finish", "Size", "Price"], rows: productRows(8, 3), widths: [1.6, 1, 1, 1, 0.7], rowHeight: 56 }), style: "flex:1" })}
</div>`,
  });
}

function projects() {
  const types = ["Residential", "Hotel", "Restaurant", "Retail", "Office", "Residential", "Hotel"];
  const status = [["In progress", t.warn], ["Delivered", t.good], ["Quote sent", t.accent], ["In progress", t.warn], ["Delivered", t.good], ["On hold", "#8a8178"], ["Quote sent", t.accent]];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
  const rows = types.map((type, i) => [
    `${swatch(COLORS[(i + 2) % COLORS.length])}${masked(110)}`,
    esc(type),
    `${months[i]} – ${months[(i + 3) % 7]}`,
    chip(status[i][0], { bg: `${status[i][1]}1f`, fg: status[i][1], size: 12 }),
  ]);
  return frame({
    w: 1090,
    h: 746,
    active: 7,
    title: "Projects",
    subtitle: "By type, dates and status · names masked",
    content: panel(t, { body: table(t, { head: ["Project", "Type", "Dates", "Status"], rows, widths: [1.8, 1, 1, 0.9], rowHeight: 60 }), style: "flex:1" }),
  });
}

export const erp = {
  "im-home": home,
  "im-filters": filters,
  "im-products": products,
  "im-projects": projects,
};
