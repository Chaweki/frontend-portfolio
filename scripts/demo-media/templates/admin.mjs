// Stand-ins for the store back office (Store Manager): dashboard, homepage
// builder, gold rates, prices, product editor and the review step, with
// invented demonstration figures.
import { avatar, bars, btn, chart, chip, doc, donut, esc, icon, jewel, sk, stage, statusBar } from "../kit.mjs";
import { field, panel, shell, stat, table, toggle } from "./shell.mjs";

const THEMES = {
  dark: { bg: "#0f1115", panel: "#161920", side: "#12141a", input: "#1b1f27", line: "rgba(255,255,255,.08)", text: "#e9ebf0", muted: "rgba(233,235,240,.55)", accent: "#8b93ff", activeBg: "rgba(139,147,255,.14)", good: "#3ecf8e", warn: "#f5b544", tone: "dark", radius: 14 },
  light: { bg: "#f5f6f8", panel: "#ffffff", side: "#ffffff", input: "#f8f9fb", line: "rgba(16,24,40,.09)", text: "#161a22", muted: "rgba(22,26,34,.55)", accent: "#5b5bd6", activeBg: "rgba(91,91,214,.1)", good: "#18a058", warn: "#d48806", tone: "light", radius: 14 },
};

const NAV = [
  ["chart", "Dashboard"],
  ["box", "Products"],
  ["tag", "Prices"],
  ["layers", "Homepage"],
  ["bag", "Orders"],
  ["users", "Customers"],
  ["settings", "Settings"],
];

function frame(theme, { active, title, subtitle, actions, content }) {
  const t = THEMES[theme];
  return doc({
    w: 1440,
    h: 830,
    bg: t.bg,
    fg: t.text,
    tone: t.tone,
    body: shell(t, { brand: "Store Demo", nav: NAV, active, title, subtitle, actions, content }),
  });
}

function dashboard(theme) {
  const t = THEMES[theme];
  const stats = [
    ["Orders this week", "128", t.accent, 3],
    ["Revenue (test data)", "€ 18.4k", t.good, 5],
    ["Products live", "64", t.warn, 7],
    ["Drafts to review", "3", t.accent, 9],
  ];
  const rows = [
    ["Demo ring A-01", "Published", t.good, "€ 1,250"],
    ["Demo earrings B-02", "Draft", t.warn, "€ 640"],
    ["Demo cuff C-03", "Published", t.good, "€ 2,180"],
    ["Demo pendant D-04", "Scheduled", t.accent, "€ 890"],
  ].map(([name, status, color, price], i) => [
    `<span style="width:34px;height:34px;border-radius:8px;display:grid;place-items:center;flex:none;${stage({ top: "#2a2621", bottom: "#141210", glow: "rgba(225,189,122,.2)" })}">${jewel(["ring", "earrings", "cuff", "pendant"][i], { size: 30, shadow: false })}</span>${esc(name)}`,
    chip(status, { bg: `${color}22`, fg: color, size: 12 }),
    sk(90, { h: 7 }),
    `<span style="font-weight:600">${price}</span>`,
  ]);
  return frame(theme, {
    active: 0,
    title: "Dashboard",
    subtitle: "Demonstration data",
    actions: `${btn("Export", { bg: "transparent", fg: t.text, border: `1px solid ${t.line}`, size: 13, pad: "9px 14px", radius: 10 })}${btn("New product", { bg: t.accent, fg: "#fff", size: 13, pad: "9px 14px", radius: 10 })}`,
    content: `<div class="row" style="gap:16px;align-items:stretch">${stats.map(([label, value, color, seed]) => stat(t, { label, value, extra: chart(240, 34, { color, seed, area: false, stroke: 2, grid: "transparent", fluid: true }) })).join("")}</div>
<div class="row grow" style="gap:16px;align-items:stretch;min-height:0">
${panel(t, { title: "Sales over 12 weeks", action: chip("Test data", { size: 11 }), body: `<div class="grow" style="display:grid;align-items:end">${chart(700, 330, { color: t.accent, seed: 11, fluid: true })}</div>`, style: "flex:1.6" })}
${panel(t, { title: "Catalogue", body: `<div class="row" style="gap:22px">${donut(130, { color: t.accent, share: 0.72 })}<div class="col" style="gap:12px">${[t.accent, t.good, t.warn].map((c) => `<div class="row" style="gap:10px"><i style="width:10px;height:10px;border-radius:3px;background:${c};display:block"></i>${sk(90, { h: 7 })}</div>`).join("")}</div></div>${table(t, { head: ["Product", "Status", "Updated", "Price"], rows: rows.slice(0, 2), widths: [2.2, 1.2, 1, 0.9], rowHeight: 48 })}`, style: "flex:1.3" })}
</div>`,
  });
}

function builder() {
  const t = THEMES.dark;
  const blocks = ["Header", "Scene · Dawn", "Featured pieces", "Story", "Newsletter", "Footer"];
  return frame("dark", {
    active: 3,
    title: "Homepage builder",
    subtitle: "Draft · not published",
    actions: `${chip("Draft", { bg: `${t.warn}22`, fg: t.warn })}${btn("Preview", { bg: "transparent", fg: t.text, border: `1px solid ${t.line}`, size: 13, pad: "9px 14px", radius: 10 })}${btn("Send to review", { bg: t.accent, fg: "#fff", size: 13, pad: "9px 14px", radius: 10 })}`,
    content: `<div class="row grow" style="gap:16px;align-items:stretch;min-height:0">
${panel(t, { title: "Sections", body: blocks.map((b, i) => `<div class="row" style="gap:10px;padding:10px 12px;border-radius:10px;border:1px solid ${i === 1 ? t.accent : t.line};background:${i === 1 ? t.activeBg : "transparent"};font-size:13.5px">${icon("menu", { size: 14, color: t.muted })}${esc(b)}</div>`).join(""), style: "width:240px;flex:none;gap:10px" })}
<div class="grow" style="position:relative;border-radius:14px;overflow:hidden;border:1px solid ${t.line};${stage({ top: "#2b2621", bottom: "#0e0d0c", glow: "rgba(225,189,122,.2)" })}">
<div class="row" style="position:absolute;top:0;left:0;right:0;height:44px;padding:0 20px;gap:22px;border-bottom:1px solid rgba(255,255,255,.08);color:rgba(242,237,228,.7);font-size:12px">${sk(80, { h: 8, o: 0.4 })}${sk(50, { h: 6 })}${sk(50, { h: 6 })}${sk(50, { h: 6 })}</div>
<div class="col" style="position:absolute;left:28px;top:80px;gap:12px;color:#f2ede4"><span style="font-family:Georgia,serif;font-size:30px">Scene · Dawn</span>${sk(220, { h: 7 })}${sk(160, { h: 7 })}</div>
<div style="position:absolute;left:50%;top:52%;transform:translate(-50%,-50%)">${jewel("ring", { size: 190, gem: "sapphire" })}</div>
<div style="position:absolute;left:18%;top:58%">${jewel("earrings", { size: 90, gem: "emerald" })}</div>
<div style="position:absolute;right:16%;top:56%">${jewel("pendant", { size: 96, gem: "ruby", metal: "rose" })}</div>
<div style="position:absolute;inset:66px 18px 18px;border:2px dashed ${t.accent};border-radius:12px"></div>
<span style="position:absolute;left:30px;top:56px">${chip("Selected: Scene · Dawn", { bg: t.accent, fg: "#fff", size: 11 })}</span>
</div>
${panel(t, { title: "Inspector", body: `${field(t, { label: "Scene title", value: "Scene · Dawn", wide: false })}${field(t, { label: "Pieces on the display", value: "5 pieces", wide: false })}${field(t, { label: "Background", value: `<span class="row" style="gap:8px"><i style="width:16px;height:16px;border-radius:4px;background:#2b2621;display:block"></i>Warm dark</span>`, wide: false })}<div class="row" style="justify-content:space-between;font-size:13.5px">Show list view ${toggle(t, true)}</div><div class="row" style="justify-content:space-between;font-size:13.5px">Autoplay ${toggle(t, false)}</div>`, style: "width:280px;flex:none" })}
</div>`,
  });
}

function goldRates() {
  const t = THEMES.dark;
  const karats = [["24K", 99.9], ["22K", 91.6], ["18K", 75], ["14K", 58.5], ["9K", 37.5]];
  const base = 71.2;
  const rows = karats.map(([k, purity]) => {
    const eur = (base * purity) / 100;
    return [`<span style="font-weight:600">${k}</span>`, `${purity.toFixed(1)} %`, `€ ${eur.toFixed(2)}`, `$ ${(eur * 1.08).toFixed(2)}`, `£ ${(eur * 0.85).toFixed(2)}`, chip("Test rate", { size: 11 })];
  });
  return frame("dark", {
    active: 2,
    title: "Gold rates",
    subtitle: "Per gram, per karat and currency · demonstration values",
    actions: `${btn("Update rates", { bg: t.accent, fg: "#fff", size: 13, pad: "9px 14px", radius: 10 })}`,
    content: `<div class="row grow" style="gap:16px;align-items:stretch;min-height:0">
${panel(t, { title: "Rates per gram", body: table(t, { head: ["Karat", "Purity", "EUR", "USD", "GBP", "Source"], rows, widths: [0.8, 1, 1, 1, 1, 1], rowHeight: 56 }), style: "flex:1.5" })}
<div class="col" style="flex:1;gap:16px">
${panel(t, { title: "24K, last 30 days", action: chip("EUR", { size: 11 }), body: chart(420, 170, { color: "#e1bd7a", seed: 21, fluid: true }) })}
${panel(t, { title: "Prices affected", body: `<div class="row" style="gap:14px">${bars(220, 70, { color: t.accent, seed: 4, count: 10 })}<div class="col" style="gap:8px"><span style="font-size:26px;font-weight:650">42</span>${sk(110, { h: 7 })}</div></div>` })}
</div></div>`,
  });
}

function pricing() {
  const t = THEMES.dark;
  const rows = [
    ["Demo ring A-01", "Calculated", t.accent, "18K · 4.2 g", "€ 1,250"],
    ["Demo cuff C-03", "Calculated", t.accent, "14K · 11 g", "€ 2,180"],
    ["Test piece X-90", "Fixed", t.warn, "—", "€ 300"],
    ["Test piece X-91", "Fixed", t.warn, "—", "€ 450"],
    ["Demo band E-05", "Calculated", t.accent, "22K · 3.1 g", "€ 980"],
  ].map(([name, mode, color, metal, price]) => [esc(name), chip(mode, { bg: `${color}22`, fg: color, size: 12 }), esc(metal), `<span style="font-weight:600">${price}</span>`]);
  return frame("dark", {
    active: 2,
    title: "Prices",
    subtitle: "Calculated from the gold rate, or fixed per piece",
    actions: `${btn("Recalculate", { bg: t.accent, fg: "#fff", size: 13, pad: "9px 14px", radius: 10 })}`,
    content: `<div class="row grow" style="gap:16px;align-items:stretch;min-height:0">
${panel(t, { title: "Calculation", body: `<div class="col" style="gap:14px">${field(t, { label: "Gold rate", value: "Daily 24K rate, EUR", wide: false })}${field(t, { label: "Labour per gram", value: "€ 18.00", wide: false })}${field(t, { label: "Margin", value: "35 %", wide: false })}${field(t, { label: "Rounding", value: "To the nearest € 10", wide: false })}</div><div class="row" style="justify-content:space-between;font-size:13.5px;margin-top:4px">Apply to new pieces ${toggle(t, true)}</div>`, style: "width:340px;flex:none" })}
${panel(t, { title: "Pieces", action: chip("Test data", { size: 11 }), body: table(t, { head: ["Piece", "Price mode", "Metal", "Price"], rows, widths: [1.6, 1.1, 1, 0.8], rowHeight: 58 }), style: "flex:1" })}
</div>`,
  });
}

function product() {
  const t = THEMES.light;
  return frame("light", {
    active: 1,
    title: "Demo ring A-01",
    subtitle: "Product · demonstration content",
    actions: `${btn("Discard", { bg: "transparent", fg: t.text, border: `1px solid ${t.line}`, size: 13, pad: "9px 14px", radius: 10 })}${btn("Save draft", { bg: t.accent, fg: "#fff", size: 13, pad: "9px 14px", radius: 10 })}`,
    content: `<div class="row grow" style="gap:16px;align-items:stretch;min-height:0">
${panel(t, { title: "Details", body: `<div class="row" style="gap:14px">${field(t, { label: "Name (FR)", value: "Bague démo A-01" })}${field(t, { label: "Name (EN)", value: "Demo ring A-01" })}</div>${field(t, { label: "Description", h: 120, value: `<div class="col" style="gap:9px;width:100%">${sk("92%", { h: 7 })}${sk("86%", { h: 7 })}${sk("60%", { h: 7 })}</div>` })}<div class="row" style="gap:14px">${field(t, { label: "Metal", value: "18K yellow gold" })}${field(t, { label: "Weight", value: "4.2 g" })}${field(t, { label: "Stone", value: "Sapphire (demo)" })}</div><div class="row" style="gap:14px">${field(t, { label: "Price mode", value: "Calculated" })}${field(t, { label: "Stock", value: "3" })}</div>`, style: "flex:1.5" })}
<div class="col" style="flex:1;gap:16px">
${panel(t, { title: "Media", body: `<div style="height:230px;border-radius:12px;display:grid;place-items:center;${stage({ top: "#2a2621", bottom: "#121110", glow: "rgba(225,189,122,.25)" })}">${jewel("ring", { size: 190, gem: "sapphire" })}</div><div class="row" style="gap:10px">${["earrings", "band", "plus"].map((k) => `<div style="width:64px;height:64px;border-radius:10px;border:1px dashed ${t.line};display:grid;place-items:center;background:${t.input}">${k === "plus" ? icon("plus", { color: t.muted }) : jewel(k, { size: 52, shadow: false })}</div>`).join("")}</div>` })}
${panel(t, { title: "Visibility", body: `<div class="row" style="justify-content:space-between;font-size:13.5px">Shown in scenes ${toggle(t, true)}</div><div class="row" style="justify-content:space-between;font-size:13.5px">Loupe on photos ${toggle(t, true)}</div>` })}
</div></div>`,
  });
}

function review() {
  const t = THEMES.light;
  const changes = [
    ["+", "Scene · Dawn added as the first scene", t.good],
    ["~", "Featured pieces: 4 → 5 pieces", t.accent],
    ["~", "Story block: new text in FR, EN and AR", t.accent],
    ["−", "Seasonal banner removed", "#d4380d"],
  ];
  const checks = [
    ["Every piece has a photo in each scene", true],
    ["Texts exist in the three languages", true],
    ["Right-to-left preview checked", false],
    ["Prices recalculated after the last rate", false],
  ];
  return frame("light", {
    active: 3,
    title: "Review and publish",
    subtitle: "Homepage draft · demonstration content",
    actions: `${btn("Back to builder", { bg: "transparent", fg: t.text, border: `1px solid ${t.line}`, size: 13, pad: "9px 14px", radius: 10 })}<span style="opacity:.45">${btn("Publish", { bg: t.accent, fg: "#fff", size: 13, pad: "9px 14px", radius: 10 })}</span>`,
    content: `<div class="row grow" style="gap:16px;align-items:stretch;min-height:0">
${panel(t, { title: "What changes", body: changes.map(([sign, text, color]) => `<div class="row" style="gap:14px;padding:14px;border-radius:10px;background:${color}12;border:1px solid ${color}33;font-size:14px"><span style="width:24px;height:24px;border-radius:7px;display:grid;place-items:center;background:${color};color:#fff;font-weight:700;flex:none">${sign}</span>${esc(text)}</div>`).join(""), style: "flex:1.3" })}
${panel(t, { title: "Checks to clear first", action: chip("2 of 4", { bg: `${t.warn}22`, fg: t.warn, size: 12 }), body: checks.map(([text, ok]) => `<div class="row" style="gap:12px;font-size:14px"><span style="width:22px;height:22px;border-radius:99px;display:grid;place-items:center;flex:none;background:${ok ? t.good : "transparent"};border:1.5px solid ${ok ? t.good : t.line}">${ok ? icon("check", { size: 14, color: "#fff", stroke: 2.4 }) : ""}</span><span style="color:${ok ? t.text : t.muted}">${esc(text)}</span></div>`).join(""), style: "flex:1" })}
</div>`,
  });
}

function phoneDashboard() {
  const t = THEMES.dark;
  return doc({
    w: 390,
    h: 844,
    bg: t.bg,
    fg: t.text,
    body: `${statusBar()}
<div class="row" style="padding:10px 18px;justify-content:space-between">${icon("menu")}<span style="font-weight:650">Dashboard</span>${avatar("DM", { size: 28, hue: 240 })}</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px 16px">${[["Orders", "128"], ["Revenue", "€ 18.4k"], ["Live", "64"], ["Drafts", "3"]].map(([l, v]) => `<div class="col" style="background:${t.panel};border:1px solid ${t.line};border-radius:12px;padding:12px;gap:6px"><span style="font-size:12px;color:${t.muted}">${l}</span><span style="font-size:22px;font-weight:650">${v}</span></div>`).join("")}</div>
<div style="margin:6px 16px;background:${t.panel};border:1px solid ${t.line};border-radius:12px;padding:14px" class="col"><span style="font-size:13px;font-weight:600;margin-bottom:10px">Sales · test data</span>${chart(326, 120, { color: t.accent, seed: 11, fluid: true })}</div>
<div class="col" style="margin:10px 16px;gap:10px">${["ring", "earrings", "cuff", "pendant"].map((k, i) => `<div class="row" style="gap:12px;background:${t.panel};border:1px solid ${t.line};border-radius:12px;padding:10px"><span style="width:40px;height:40px;border-radius:8px;display:grid;place-items:center;${stage({ top: "#2a2621", bottom: "#141210" })}">${jewel(k, { size: 34, shadow: false })}</span><div class="col grow" style="gap:6px">${sk("70%", { h: 7 })}${sk("40%", { h: 6, o: 0.1 })}</div>${chip(i === 1 ? "Draft" : "Live", { bg: `${i === 1 ? t.warn : t.good}22`, fg: i === 1 ? t.warn : t.good, size: 11 })}</div>`).join("")}</div>`,
  });
}

export const admin = {
  "cms-builder-dark": builder,
  "cms-dashboard-dark": () => dashboard("dark"),
  "cms-dashboard-light": () => dashboard("light"),
  "cms-gold-rates": goldRates,
  "cms-mobile-dashboard": phoneDashboard,
  "cms-pricing": pricing,
  "cms-product-light": product,
  "cms-review-light": review,
};
